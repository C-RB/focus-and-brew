import assert from 'node:assert/strict';
import { test } from 'node:test';
import { bestDay, chartTop, stats } from '../src/domain/stats.ts';

const at = (day: number) => new Date(2026, 10, day, 12).getTime();
const sessions = [22, 25, 26, 27].map((day) => ({ at: at(day), minutes: 25 }));
const breaks = [22, 27].map((day) => ({ at: at(day), minutes: 5 }));
const friday = at(27);

test('totals add everything recorded, while cups, streak and week follow the calendar', () => {
  const result = stats(sessions, breaks, friday);
  assert.equal(result.focusSessions, 4);
  assert.equal(result.focusMinutes, 100);
  assert.equal(result.breakMinutes, 10);
  assert.equal(result.cupsToday, 1);
  assert.equal(result.streak, 3);
  assert.deepEqual(result.week.map((day) => day.minutes), [0, 0, 25, 25, 25, 0, 0]);
  assert.equal(result.week[4]!.today, true);
});

test('history ends in the current week and shades days by minutes', () => {
  const some = [10, 30, 60].map((minutes, i) => ({ at: at(23 + i), minutes }));
  const { history } = stats(some, [], friday);
  const current = history.at(-1)!;
  assert.equal(history.length, 17);
  assert.deepEqual(current.map((day) => day.level), [1, 2, 3, 0, 0, 0, 0]);
  assert.equal(stats([{ at: friday, minutes: 120 }], [], friday).history.at(-1)![4]!.level, 4);
  assert.deepEqual(current.map((day) => day.future), [false, false, false, false, false, true, true]);
  assert.equal(current[4]!.today, true);
});

test('weekly chart picks the best day and a round top', () => {
  const { week } = stats(sessions, breaks, friday);
  assert.equal(bestDay(week), 2);
  assert.equal(chartTop(week), 40);
  assert.equal(bestDay(stats([], [], friday).week), null);
});
