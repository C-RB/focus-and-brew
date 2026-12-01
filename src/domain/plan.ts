import { durationMs } from './timer.ts';
import type { Phase, Preset } from './types.ts';

export interface Plan {
  focusMinutes: number;
  breakMinutes: number;
}

/** Minutes spent in one phase over a whole cycle: every round and its break. */
function total(preset: Preset, phase: Phase): number {
  const rounds = Array.from({ length: preset.rounds }, (_, index) => index + 1);
  return rounds.reduce((sum, round) => sum + durationMs(preset, phase, round) / 60_000, 0);
}

export function plan(preset: Preset): Plan {
  return { focusMinutes: total(preset, 'focus'), breakMinutes: total(preset, 'break') };
}
