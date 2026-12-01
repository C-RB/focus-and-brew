import assert from 'node:assert/strict';
import { test } from 'node:test';
import { plan } from '../src/domain/plan.ts';

test('a cycle adds every round and its break, the last one being the long one', () => {
  const result = plan({ id: 'x', name: 'X', focus: 40, shortBreak: 8, longBreak: 15, rounds: 3, custom: true });
  assert.equal(result.focusMinutes, 120);
  assert.equal(result.breakMinutes, 31);
});
