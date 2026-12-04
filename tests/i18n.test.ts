import assert from 'node:assert/strict';
import { test } from 'node:test';
import { en } from '../src/i18n/en.ts';
import { es } from '../src/i18n/es.ts';

type Tree = { [key: string]: unknown };

/** Every path to a text, with the kind of thing found there. */
function paths(tree: Tree, prefix = ''): Map<string, string> {
  const found = new Map<string, string>();
  for (const [key, value] of Object.entries(tree)) {
    const path = prefix + key;
    if (typeof value === 'object' && value !== null && !Array.isArray(value)) paths(value as Tree, `${path}.`).forEach((kind, inner) => found.set(inner, kind));
    else found.set(path, Array.isArray(value) ? `list${value.length}` : typeof value);
  }
  return found;
}

test('both languages have exactly the same texts', () => {
  assert.deepEqual([...paths(en)].sort(), [...paths(es)].sort());
});

test('no text is empty and every function returns text', () => {
  for (const messages of [es, en]) {
    const walk = (tree: Tree, where: string) => {
      for (const [key, value] of Object.entries(tree)) {
        const at = `${where}${key}`;
        if (typeof value === 'string') assert.ok(value.trim().length > 0, `${at} is empty`);
        else if (typeof value === 'function') assert.equal(typeof (value as (...args: unknown[]) => unknown)('Aa', 2), 'string', at);
        else if (Array.isArray(value)) assert.ok(value.every((item) => typeof item === 'string' && item.length > 0), at);
        else walk(value as Tree, `${at}.`);
      }
    };
    walk(messages as unknown as Tree, `${messages.locale}:`);
  }
});

test('the week has seven short and seven long day names in each language', () => {
  for (const { stats } of [es, en]) {
    assert.equal(stats.shortDays.length, 7);
    assert.equal(stats.longDays.length, 7);
  }
});

test('plurals follow each language', () => {
  assert.equal(es.stats.sessionsTotal(1), '1 sesión en total');
  assert.equal(es.stats.sessionsTotal(3), '3 sesiones en total');
  assert.equal(en.stats.sessionsTotal(1), '1 session in total');
  assert.equal(en.stats.sessionsTotal(3), '3 sessions in total');
  assert.equal(es.stats.cupsLeft(1), 'Te falta 1 taza para tu meta. ¡Tú puedes!');
  assert.equal(en.stats.cupsLeft(2), 'You are 2 cups away from your goal. You can do it!');
  assert.equal(en.stats.streak(1), '1-day streak');
});
