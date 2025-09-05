export function compactNumber(n: number): string {
  if (!Number.isFinite(n)) throw new Error('Invalid number input');
  return Intl.NumberFormat('en-US', { notation: 'compact' }).format(n);
}

export function titleCase(s: string): string {
  if (typeof s !== 'string') throw new Error('Invalid string input');
  return s.replace(/\w\S*/g, (txt) => txt.charAt(0).toUpperCase() + txt.slice(1).toLowerCase());
}
