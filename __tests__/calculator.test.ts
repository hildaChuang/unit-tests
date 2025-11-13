import { Calculator } from "../src/calculator";

describe('Calculator', () => {
  const calc = new Calculator();

  test('multiply 2 * 3 = 6', () => {
    expect(calc.multiply(2, 3)).toEqual(6);
  });

  test('divide 6 / 2 = 3', () => {
    expect(calc.divide(6, 2)).toEqual(3);
  });

  test('divide by 0 throws error', () => {
    expect(() => calc.divide(4, 0)).toThrow('Divide by zero');
  });

  test('multiply negative numbers', () => {
    expect(calc.multiply(-5, 2)).toBe(-10);
  });

  test('divide result is decimal', () => {
    expect(calc.divide(5, 2)).toBe(2.5);
  });
});
