import { describe, it, expect } from '@jest/globals';
import { formatISO, parseISO, formatInTimeZone } from './date';

describe('formatISO', () => {
  it('formats date to UTC ISO string', () => {
    expect(formatISO('2025-09-04T14:30:00Z')).toBe('2025-09-04T14:30:00.000Z');
  });
});

describe('parseISO', () => {
  it('parses ISO string to Date', () => {
    const d = parseISO('2025-09-04T14:30:00Z');
    expect(d).toBeInstanceOf(Date);
    expect(d.getUTCFullYear()).toBe(2025);
  });
});

describe('formatInTimeZone', () => {
  it('formats date in UTC', () => {
    expect(formatInTimeZone('2025-09-04T14:30:00Z', 'UTC')).toMatch(/2:30 PM/);
  });
});
