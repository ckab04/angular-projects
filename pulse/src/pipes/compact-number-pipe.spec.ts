import { CompactNumberPipe } from './compact-number-pipe';

describe('CompactNumberPipe', () => {
  const pipe = new CompactNumberPipe();

  it('leaves numbers below 1000 unchanged', () => {
    expect(pipe.transform(0)).toBe('0');
    expect(pipe.transform(999)).toBe('999');
    expect(pipe.transform(12.5)).toBe('12.5');
  });

  it('uses K, M and B from their thresholds', () => {
    expect(pipe.transform(1_000)).toBe('1.0K');
    expect(pipe.transform(1_500)).toBe('1.5K');
    expect(pipe.transform(54_320_000)).toBe('54.3M');
    expect(pipe.transform(2_000_000_000)).toBe('2.0B');
  });

  it('moves to the next unit when rounding reaches 1000', () => {
    expect(pipe.transform(999_949)).toBe('999.9K');
    expect(pipe.transform(999_950)).toBe('1.0M');
    expect(pipe.transform(999_999_999)).toBe('1.0B');
  });

  it('keeps the minus sign for negative numbers', () => {
    expect(pipe.transform(-1_500)).toBe('-1.5K');
    expect(pipe.transform(-5_000_000)).toBe('-5.0M');
  });

  it('accepts a number of decimals', () => {
    expect(pipe.transform(54_320_000, 0)).toBe('54M');
    expect(pipe.transform(1_532_000, 2)).toBe('1.53M');
  });

  it('returns a dash for values that are not finite', () => {
    expect(pipe.transform(NaN)).toBe('—');
    expect(pipe.transform(Infinity)).toBe('—');
  });
});
