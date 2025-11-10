const { calculateElectricityCharge, roundToSingleDecimal } = require('../src/services/electricityCalculator');

describe('calculateElectricityCharge', () => {
  it('calculates charges within a single tier boundary', () => {
    const result = calculateElectricityCharge(0, 100);

    expect(result).toMatchObject({
      usage: 100.0,
      price: 163.0
    });
  });

  it('calculates charges extending into higher tiers', () => {
    const result = calculateElectricityCharge(500, 650.4);

    expect(result.usage).toBe(150.4);
    expect(result.price).toBe(721.9);
  });

  it('rounds all numeric fields to a single decimal place', () => {
    const result = calculateElectricityCharge(10.04, 10.09);

    expect(result).toMatchObject({
      startRead: 10.0,
      endRead: 10.1,
      usage: 0.1
    });
  });

  it('throws when readings are not numbers', () => {
    expect(() => calculateElectricityCharge('10', 20)).toThrow(TypeError);
  });

  it('throws when endRead is not greater than startRead', () => {
    expect(() => calculateElectricityCharge(50, 50)).toThrow(RangeError);
  });
});

describe('roundToSingleDecimal', () => {
  it('rounds values using standard rounding rules', () => {
    expect(roundToSingleDecimal(1.04)).toBe(1.0);
    expect(roundToSingleDecimal(1.05)).toBe(1.1);
  });
});


