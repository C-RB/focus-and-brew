const pad = (value: number) => String(value).padStart(2, '0');

const toSeconds = (ms: number) => Math.ceil(ms / 1000);

/** 450000 -> "07:30" */
export function clock(ms: number): string {
  const total = toSeconds(ms);
  return `${pad(Math.floor(total / 60))}:${pad(total % 60)}`;
}

/** The toolbar badge fits about four characters. */
export function badgeText(ms: number): string {
  const total = toSeconds(ms);
  if (total >= 600) return `${Math.ceil(total / 60)}m`;
  return `${Math.floor(total / 60)}:${pad(total % 60)}`;
}

/** Big figure and its unit: 45 -> "45" min, 726 -> "12,1" h (the separator follows the locale) */
export function amount(minutes: number, locale: string): { value: string; unit: string } {
  if (minutes < 60) return { value: String(minutes), unit: 'min' };
  return { value: (minutes / 60).toLocaleString(locale, { maximumFractionDigits: 1 }), unit: 'h' };
}

/** 130 -> "2 h 10", 45 -> "45 min" */
export function span(minutes: number): string {
  if (minutes < 60) return `${minutes} min`;
  const rest = minutes % 60;
  return rest ? `${Math.floor(minutes / 60)} h ${rest}` : `${Math.floor(minutes / 60)} h`;
}

/** 400 -> "6h 40m" */
export function hours(minutes: number): string {
  const wholeHours = Math.floor(minutes / 60);
  return wholeHours ? `${wholeHours}h ${minutes % 60}m` : `${minutes}m`;
}
