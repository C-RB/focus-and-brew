import assert from 'node:assert/strict';
import { test } from 'node:test';
import { stats } from '../src/domain/stats.ts';

test('week stats and streak', () => {
  const at = (day: number) => new Date(2026, 10, day, 12).getTime();
  const sessions = [22, 25, 26, 27].map((day) => ({ at: at(day), minutes: 25 }));
  const week = stats(sessions, 'week', at(27)); // Friday
  assert.equal(week.sessions, 3); // the 22nd is last week's Sunday
  assert.equal(week.streak, 3);
  assert.equal(week.days[4]!.today, true);
  assert.equal(stats(sessions, 'month', at(27)).sessions, 4);
  assert.equal(stats(sessions, 'today', at(27)).minutes, 25);
});
