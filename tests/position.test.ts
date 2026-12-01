import assert from 'node:assert/strict';
import { test } from 'node:test';
import { toPixels, toPosition } from '../src/domain/position.ts';

const box = { width: 200, height: 50 };

test('a player at the top centre stays there in a smaller window', () => {
  const position = toPosition(540, 8, box, { width: 1280, height: 800 });
  assert.deepEqual(position, { x: 0.5, y: 0 });
  assert.deepEqual(toPixels(position, box, { width: 800, height: 600 }), { left: 300, top: 8 });
});

test('dragging past an edge keeps the player inside the window', () => {
  assert.deepEqual(toPosition(-50, 5000, box, { width: 1280, height: 800 }), { x: 0, y: 1 });
});
