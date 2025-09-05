import { formatEventTime } from '../formatEventTime';

describe('formatEventTime', () => {
  it('formats 2025-09-04T14:30:00Z as 2:30 PM', () => {
    expect(formatEventTime('2025-09-04T14:30:00Z')).toBe('2:30 PM');
  });

  it('formats 2025-09-04T09:05:00Z as 9:05 AM', () => {
    expect(formatEventTime('2025-09-04T09:05:00Z')).toBe('9:05 AM');
  });

  it('matches snapshot for 2025-09-04T14:30:00Z', () => {
    expect(formatEventTime('2025-09-04T14:30:00Z')).toMatchSnapshot();
  });
});
