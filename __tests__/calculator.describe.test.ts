import { Calculator } from "../src/calculator";

describe('Calculator (with beforeEach)', () => {
  let calc: Calculator;

  beforeEach(() => {
    calc = new Calculator();
  });

  test('multiply works correctly', () => {
    expect(calc.multiply(10, 3)).toEqual(30);
  });

  test('divide works correctly', () => {
    expect(calc.divide(10, 2)).toEqual(5);
  });

  test('divide by 0 throws error', () => {
    expect(() => calc.divide(40, 0)).toThrow('Divide by zero');
  });
});
