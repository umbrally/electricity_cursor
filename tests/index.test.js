const app = require('../src/index');

describe('index entrypoint', () => {
  afterEach(() => {
    jest.restoreAllMocks();
  });

  it('exposes the express app and startServer helper', () => {
    expect(typeof app.use).toBe('function');
    expect(typeof app.startServer).toBe('function');
  });

  it('startServer listens on the provided port and invokes callback', () => {
    const serverMock = { close: jest.fn() };
    const listenSpy = jest.spyOn(app, 'listen').mockImplementation((port, handler) => {
      handler();
      return serverMock;
    });

    const callback = jest.fn();
    const result = app.startServer(4000, callback);

    expect(listenSpy).toHaveBeenCalledWith(4000, expect.any(Function));
    expect(callback).toHaveBeenCalledWith(4000);
    expect(result).toBe(serverMock);
  });

  it('startServer logs when no callback is provided', () => {
    const logSpy = jest.spyOn(console, 'log').mockImplementation(() => {});
    const listenSpy = jest.spyOn(app, 'listen').mockImplementation((port, handler) => {
      handler();
      return {};
    });

    app.startServer();

    expect(listenSpy).toHaveBeenCalledWith(3000, expect.any(Function));
    expect(logSpy).toHaveBeenCalledWith(
      expect.stringContaining('Electricity API server is running on port 3000')
    );
  });
});


