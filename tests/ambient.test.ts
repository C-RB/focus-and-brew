import assert from 'node:assert/strict';
import { test } from 'node:test';
import { ambientPlan } from '../src/domain/ambient.ts';
import { withDefaults } from '../src/domain/defaults.ts';
import type { Data, TimerState } from '../src/domain/types.ts';

const timer = (patch: Partial<TimerState>): TimerState => ({ phase: 'focus', status: 'running', round: 1, remainingMs: 0, endsAt: 1, ...patch });
const data = (patch: Partial<TimerState>, ambient: Data['settings']['ambient'] = 'cafe'): Data => {
  const base = withDefaults({});
  return { ...base, settings: { ...base.settings, ambient, ambientVolume: 40 }, timer: timer(patch) };
};

test('the sound is off by default', () => {
  assert.equal(withDefaults({}).settings.ambient, 'none');
});

test('it plays only while a focus session runs', () => {
  assert.deepEqual(ambientPlan(data({})), { sound: 'cafe', volume: 40 });
  assert.equal(ambientPlan(data({ status: 'paused' })).sound, 'none');
  assert.equal(ambientPlan(data({ status: 'idle' })).sound, 'none');
  assert.equal(ambientPlan(data({ status: 'done' })).sound, 'none');
  assert.equal(ambientPlan(data({ phase: 'break' })).sound, 'none');
});

test('a chosen "none" stays silent while studying', () => {
  assert.equal(ambientPlan(data({}, 'none')).sound, 'none');
});
