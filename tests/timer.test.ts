import assert from 'node:assert/strict';
import { test } from 'node:test';
import { removePreset } from '../src/domain/presets.ts';
import * as t from '../src/domain/timer.ts';
import type { Preset } from '../src/domain/types.ts';

const preset: Preset = { id: 'x', name: 'X', focus: 25, shortBreak: 5, longBreak: 15, rounds: 2, custom: true };
const off = { autoStartBreaks: false, autoStartFocus: false };
const on = { autoStartBreaks: true, autoStartFocus: true };
const MIN = 60_000;

test('pause and resume keep the remaining time', () => {
  const paused = t.pause(t.start(t.idle(preset), 0), 10 * MIN);
  assert.equal(paused.remainingMs, 15 * MIN);
  assert.equal(t.start(paused, 100 * MIN).endsAt, 115 * MIN);
});

test('a finished focus records a session and waits when auto-start is off', () => {
  const running = t.start(t.idle(preset), 0);
  assert.equal(t.complete(running, preset, off, 25 * MIN - 1), null);
  const result = t.complete(running, preset, off, 25 * MIN)!;
  assert.equal(result.timer.status, 'done');
  assert.deepEqual(result.session, { at: 25 * MIN, minutes: 25 });
  assert.equal(t.complete(result.timer, preset, off, 99 * MIN), null);
});

test('the long break follows the last round, then the cycle restarts', () => {
  const lastBreak = t.skip(t.idle(preset, 'focus', 2), preset, 0);
  assert.equal(lastBreak.remainingMs, 15 * MIN);
  const result = t.complete(lastBreak, preset, on, 15 * MIN)!;
  assert.equal(result.timer.round, 1);
  assert.equal(result.timer.status, 'running');
  assert.deepEqual(result.session, { at: 15 * MIN, minutes: 15 });
});

test('removing a preset leaves the others', () => {
  const other = { ...preset, id: 'y' };
  assert.deepEqual(removePreset([preset, other], 'x'), [other]);
});

test('restarting the cycle goes back to the first session, stopped', () => {
  const late = t.start(t.idle(preset, 'break', 2), 0);
  assert.deepEqual(t.restartCycle(preset), t.idle(preset));
  assert.equal(t.restartCycle(preset).round, 1);
  assert.equal(late.status, 'running');
});
