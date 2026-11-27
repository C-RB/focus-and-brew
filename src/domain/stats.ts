import type { Session } from './types.ts';

export type Range = 'today' | 'week' | 'month';

export interface Day {
  label: string;
  minutes: number;
  today: boolean;
}

export interface Stats {
  minutes: number;
  sessions: number;
  streak: number;
  days: Day[];
}

interface Period {
  first: number;
  length: number;
}

const startOfDay = (time: number) => new Date(time).setHours(0, 0, 0, 0);

/** Calendar arithmetic, so DST changes do not shift days. */
function addDays(day: number, amount: number): number {
  const date = new Date(day);
  date.setDate(date.getDate() + amount);
  return date.getTime();
}

function minutesPerDay(sessions: Session[]): Map<number, number> {
  const totals = new Map<number, number>();
  for (const session of sessions) {
    const day = startOfDay(session.at);
    totals.set(day, (totals.get(day) ?? 0) + session.minutes);
  }
  return totals;
}

/** Weeks start on Monday. "Today" keeps the week chart for context. */
function chartPeriod(range: Range, today: number): Period {
  const date = new Date(today);
  if (range !== 'month') return { first: addDays(today, -((date.getDay() + 6) % 7)), length: 7 };
  return {
    first: new Date(date.getFullYear(), date.getMonth(), 1).getTime(),
    length: new Date(date.getFullYear(), date.getMonth() + 1, 0).getDate(),
  };
}

function dayLabel(range: Range, day: number, index: number): string {
  return range === 'month' ? String(index + 1) : 'DLMXJVS'.charAt(new Date(day).getDay());
}

function chartDays(range: Range, today: number, totals: Map<number, number>): Day[] {
  const { first, length } = chartPeriod(range, today);
  return Array.from({ length }, (_, index) => {
    const day = addDays(first, index);
    return { label: dayLabel(range, day, index), minutes: totals.get(day) ?? 0, today: day === today };
  });
}

function sessionsInRange(sessions: Session[], range: Range, today: number): Session[] {
  const from = range === 'today' ? today : chartPeriod(range, today).first;
  const until = addDays(today, 1);
  return sessions.filter((session) => session.at >= from && session.at < until);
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

export function stats(sessions: Session[], range: Range, now: number): Stats {
  const today = startOfDay(now);
  const totals = minutesPerDay(sessions);
  const inRange = sessionsInRange(sessions, range, today);

  return {
    minutes: inRange.reduce((sum, session) => sum + session.minutes, 0),
    sessions: inRange.length,
    streak: streakLength(totals, today),
    days: chartDays(range, today, totals),
  };
}
