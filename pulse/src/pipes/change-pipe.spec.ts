import { ChangePipe } from './change-pipe';

describe('ChangePipe', () => {
  const pipe = new ChangePipe();

  it('adds a + sign when the price went up', () => {
    expect(pipe.transform(110, 100)).toBe('+10.00%');
    expect(pipe.transform(189.52, 187.1)).toBe('+1.29%');
  });

  it('keeps a single - sign when the price went down', () => {
    expect(pipe.transform(50, 100)).toBe('-50.00%');
    expect(pipe.transform(378.91, 380.25)).toBe('-0.35%');
  });

  it('shows 0.00% without a sign when the price did not move', () => {
    expect(pipe.transform(100, 100)).toBe('0.00%');
  });

  it('does not show "-0.00%" for a tiny drop that rounds to zero', () => {
    expect(pipe.transform(99.9999, 100)).toBe('0.00%');
    expect(pipe.transform(100.0001, 100)).toBe('0.00%');
  });

  it('returns a dash when there is no valid previous close', () => {
    expect(pipe.transform(10, 0)).toBe('—');
    expect(pipe.transform(10, NaN)).toBe('—');
    expect(pipe.transform(NaN, 100)).toBe('—');
  });
});
