import { parseISO as _parseISO } from 'date-fns';

export function formatISO(date: Date | string): string {
  const d = typeof date === 'string' ? _parseISO(date) : date;
  // Always output UTC ISO string
  return d.toISOString();
}

export function parseISO(dateString: string): Date {
  return _parseISO(dateString);
}

const formatterCache = new Map<string, Intl.DateTimeFormat>();
export function formatInTimeZone(
  date: string | Date,
  timeZone: string,
  format: Intl.DateTimeFormatOptions = {
    year: 'numeric',
    month: 'short',
    day: '2-digit',
    hour: '2-digit',
    minute: '2-digit',
    hour12: true,
  }
): string {
  if (!date || !timeZone) throw new Error('Invalid date or timezone');
  const cacheKey = JSON.stringify(format) + timeZone;
  let formatter = formatterCache.get(cacheKey);
  if (!formatter) {
    formatter = new Intl.DateTimeFormat('en-US', { ...format, timeZone });
    formatterCache.set(cacheKey, formatter);
  }
  const d = typeof date === 'string' ? _parseISO(date) : date;
  if (isNaN(d.getTime())) throw new Error('Invalid date input');
  return formatter.format(d);
}
