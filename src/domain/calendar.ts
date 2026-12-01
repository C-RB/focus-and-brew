/** Date arithmetic shared by the statistics. */
export const startOfDay = (time: number) => new Date(time).setHours(0, 0, 0, 0);

/** Calendar arithmetic, so DST changes do not shift days. */
export function addDays(day: number, amount: number): number {
  const date = new Date(day);
  date.setDate(date.getDate() + amount);
  return date.getTime();
}

/** Weeks start on Monday. */
export function startOfWeek(day: number): number {
  return addDays(day, -((new Date(day).getDay() + 6) % 7));
}
