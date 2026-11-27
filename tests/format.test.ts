import assert from 'node:assert/strict';
import { test } from 'node:test';
import { badgeText, clock, hours } from '../src/domain/format.ts';

const MIN = 60_000;

test('formatting', () => {
  assert.equal(clock(450_000), '07:30');
  assert.equal(badgeText(450_000), '7:30');
  assert.equal(badgeText(25 * MIN), '25m');
  assert.equal(hours(400), '6h 40m');
});
