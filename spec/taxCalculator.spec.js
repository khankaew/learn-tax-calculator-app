const { calculateTax } = require('../taxCalculator');

describe('calculateTax', () => {
  it('returns 0 for income in the tax-free bracket', () => {
    expect(calculateTax(0)).toBe(0);
    expect(calculateTax(10000)).toBe(0);
  });

  it('taxes second bracket at 10%', () => {
    expect(calculateTax(30000)).toBe(2000);
  });

  it('taxes third bracket at 20%', () => {
    expect(calculateTax(70000)).toBe(10000);
  });

  it('taxes top bracket at 30%', () => {
    expect(calculateTax(100000)).toBe(19000);
  });

  it('accepts numeric strings', () => {
    expect(calculateTax('30000')).toBe(2000);
  });

  it('applies mixed brackets for income between thresholds', () => {
    expect(calculateTax(50000)).toBe(6000);
  });

  it('throws on negative or invalid input', () => {
    expect(() => calculateTax(-1)).toThrow();
    expect(() => calculateTax('abc')).toThrow();
  });
});
