// Formats an ISO date string as "h:mm AM/PM" in UTC
export function formatEventTime(iso: string): string {
  const date = new Date(iso);
  if (isNaN(date.getTime())) throw new Error('Invalid date');
  return date.toLocaleTimeString('en-US', {
    hour: 'numeric',
    minute: '2-digit',
    hour12: true,
    timeZone: 'UTC',
  });
}
