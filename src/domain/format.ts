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

/** 400 -> "6h 40m" */
export function hours(minutes: number): string {
  const wholeHours = Math.floor(minutes / 60);
  return wholeHours ? `${wholeHours}h ${minutes % 60}m` : `${minutes}m`;
}
