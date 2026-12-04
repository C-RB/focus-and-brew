import assert from 'node:assert/strict';
import { test } from 'node:test';
import { noiseSamples, type NoiseKind } from '../src/offscreen/ambient/noise.ts';

/** A repeatable stand-in for Math.random. */
function seeded(seed: number): () => number {
  let state = seed;
  return () => {
    state = (state * 1664525 + 1013904223) % 4294967296;
    return state / 4294967296;
  };
}

const rms = (samples: Float32Array) => Math.sqrt(samples.reduce((sum, value) => sum + value * value, 0) / samples.length);

for (const kind of ['white', 'pink', 'brown'] as NoiseKind[]) {
  test(`${kind} noise is audible, finite and does not clip`, () => {
    const samples = noiseSamples(kind, 8000, 4, seeded(7));
    assert.equal(samples.length, 32000);
    assert.ok(samples.every(Number.isFinite));
    assert.ok(rms(samples) > 0.02, 'not silent');
    assert.ok(Math.max(...samples.map(Math.abs)) < 1.6, 'peaks stay close to full scale');
  });

  test(`${kind} noise loops without a jump`, () => {
    const samples = noiseSamples(kind, 8000, 4, seeded(11));
    const jump = Math.abs(samples[0]! - samples.at(-1)!);
    const typical = rms(samples);
    assert.ok(jump < typical * 4, `jump ${jump} against level ${typical}`);
  });
}

test('brown noise has more low than high energy', () => {
  const energy = (kind: NoiseKind) => {
    const samples = noiseSamples(kind, 8000, 4, seeded(3));
    const steps = Array.from(samples.slice(1), (value, i) => value - samples[i]!);
    return rms(Float32Array.from(steps)) / rms(samples);
  };
  assert.ok(energy('brown') < energy('white') / 3);
});
