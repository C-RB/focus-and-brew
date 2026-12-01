import { historyWeeks, type HistoryDay } from './activity.ts';
import { addDays, startOfDay, startOfWeek } from './calendar.ts';
import type { Session } from './types.ts';

/** More cups would not fit in one row. */
export const MAX_DAILY_GOAL = 12;

export interface Day {
  label: string;
  minutes: number;
  today: boolean;
}

export interface Stats {
  /** Totals of everything recorded. */
  focusMinutes: number;
  focusSessions: number;
  breakMinutes: number;
  breakCount: number;
  cupsToday: number;
  streak: number;
  /** Current week, Monday first. */
  week: Day[];
  history: HistoryDay[][];
}

const totalMinutes = (sessions: Session[]) => sessions.reduce((sum, session) => sum + session.minutes, 0);

function minutesPerDay(sessions: Session[]): Map<number, number> {
  const totals = new Map<number, number>();
  for (const session of sessions) {
    const day = startOfDay(session.at);
    totals.set(day, (totals.get(day) ?? 0) + session.minutes);
  }
  return totals;
}

function weekDays(today: number, totals: Map<number, number>): Day[] {
  const monday = startOfWeek(today);
  return Array.from('LMXJVSD', (label, index) => {
    const day = addDays(monday, index);
    return { label, minutes: totals.get(day) ?? 0, today: day === today };
  });
}

/** Index of the day with most focus, or null if the week is empty. */
export function bestDay(week: Day[]): number | null {
  const max = Math.max(...week.map((day) => day.minutes));
  return max > 0 ? week.findIndex((day) => day.minutes === max) : null;
}

/** A round figure at or above the tallest bar, in four equal steps. */
export function chartTop(week: Day[]): number {
  const max = Math.max(...week.map((day) => day.minutes));
  return Math.max(1, Math.ceil(max / 40)) * 40;
}

/** A day without sessions yet does not break the streak until it is over. */
function streakLength(totals: Map<number, number>, today: number): number {
  let cursor = totals.has(today) ? today : addDays(today, -1);
  let streak = 0;
  while (totals.has(cursor)) {
    streak++;
    cursor = addDays(cursor, -1);
  }
  return streak;
}

/** One cup per focus session finished today. */
export function cupsToday(sessions: Session[], now: number): number {
  const today = startOfDay(now);
  return sessions.filter((session) => startOfDay(session.at) === today).length;
}

export function stats(sessions: Session[], breaks: Session[], now: number): Stats {
  const today = startOfDay(now);
  const totals = minutesPerDay(sessions);

  return {
    focusMinutes: totalMinutes(sessions),
    focusSessions: sessions.length,
    breakMinutes: totalMinutes(breaks),
    breakCount: breaks.length,
    cupsToday: cupsToday(sessions, now),
    streak: streakLength(totals, today),
    week: weekDays(today, totals),
    history: historyWeeks(today, totals),
  };
}
