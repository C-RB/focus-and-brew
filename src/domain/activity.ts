import { addDays, startOfWeek } from './calendar.ts';

/** Focus minutes of a good day, used to shade the activity map. */
const GOOD_DAY = 60;
export const HISTORY_WEEKS = 17;

/** How dark a day is painted in the activity map, from nothing to twice a good day. */
export type Level = 0 | 1 | 2 | 3 | 4;

export interface HistoryDay {
  date: number;
  minutes: number;
  level: Level;
  today: boolean;
  future: boolean;
}

function level(minutes: number): Level {
  if (minutes === 0) return 0;
  if (minutes < GOOD_DAY / 2) return 1;
  if (minutes < GOOD_DAY) return 2;
  return minutes < GOOD_DAY * 2 ? 3 : 4;
}

function historyDay(date: number, today: number, totals: Map<number, number>): HistoryDay {
  const minutes = totals.get(date) ?? 0;
  return { date, minutes, level: level(minutes), today: date === today, future: date > today };
}

/** Last weeks, oldest first, each one Monday first. */
export function historyWeeks(today: number, totals: Map<number, number>): HistoryDay[][] {
  const first = addDays(startOfWeek(today), -7 * (HISTORY_WEEKS - 1));
  return Array.from({ length: HISTORY_WEEKS }, (_, week) =>
    Array.from({ length: 7 }, (_, day) => historyDay(addDays(first, week * 7 + day), today, totals)),
  );
}
