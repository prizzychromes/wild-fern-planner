import { describe, it, expect } from '@jest/globals';
import { compactNumber, titleCase } from './format';

describe('compactNumber', () => {
  it('formats numbers compactly', () => {
    expect(compactNumber(1000)).toBe('1K');
    expect(compactNumber(1000000)).toBe('1M');
  });
  it('throws for invalid input', () => {
    expect(() => compactNumber(NaN)).toThrow();
  });
});

describe('titleCase', () => {
  it('converts to title case', () => {
    expect(titleCase('wild fern planner')).toBe('Wild Fern Planner');
  });
  it('throws for non-string input', () => {
    expect(() => titleCase(null as any)).toThrow();
  });
});
