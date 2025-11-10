const request = require('supertest');

const getApp = () => require('../src/index');

describe('POST /api/electricity', () => {
  let app;

  beforeEach(() => {
    jest.resetModules();
    app = getApp();
  });

  afterEach(() => {
    jest.restoreAllMocks();
    jest.resetModules();
  });

  it('returns total price for valid readings', async () => {
    const payload = { startRead: 100.5, endRead: 150.2 };
    const response = await request(app).post('/api/electricity').send(payload);

    expect(response.status).toBe(200);
    expect(response.body).toMatchObject({
      startRead: 100.5,
      endRead: 150.2,
      usage: 49.7,
      price: 103.7
    });
  });

  it('handles usage spanning multiple tiers', async () => {
    const payload = { startRead: 0, endRead: 720.5 };
    const response = await request(app).post('/api/electricity').send(payload);

    expect(response.status).toBe(200);
    expect(response.body.usage).toBe(720.5);
    expect(response.body.price).toBe(2369.8);
  });

  it('returns 400 when readings are missing', async () => {
    const response = await request(app).post('/api/electricity').send({ endRead: 50 });

    expect(response.status).toBe(400);
    expect(response.body).toMatchObject({
      message: expect.stringContaining('startRead')
    });
  });

  it('returns 400 for identical readings', async () => {
    const payload = { startRead: 120, endRead: 120 };
    const response = await request(app).post('/api/electricity').send(payload);

    expect(response.status).toBe(400);
  });

  it('returns 400 for negative readings', async () => {
    const payload = { startRead: -10, endRead: 50 };
    const response = await request(app).post('/api/electricity').send(payload);

    expect(response.status).toBe(400);
  });

  it('returns 400 for non-numeric inputs', async () => {
    const payload = { startRead: 'abc', endRead: 50 };
    const response = await request(app).post('/api/electricity').send(payload);

    expect(response.status).toBe(400);
    expect(response.body).toHaveProperty('message');
  });

  it('returns 400 when service throws', async () => {
    jest.resetModules();
    jest.doMock('../src/services/electricityCalculator', () => ({
      calculateElectricityCharge: jest.fn(() => {
        throw new Error('Service failure');
      })
    }));
    const appWithMock = require('../src/index');

    const payload = { startRead: 10, endRead: 20 };
    const response = await request(appWithMock).post('/api/electricity').send(payload);

    expect(response.status).toBe(400);
    expect(response.body).toMatchObject({ message: 'Service failure' });
  });
});
