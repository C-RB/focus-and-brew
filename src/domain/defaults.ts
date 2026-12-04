import { DEFAULT_PRESET } from './presets.ts';
import { idle } from './timer.ts';
import type { Data, Settings } from './types.ts';

const DEFAULT_SETTINGS: Settings = {
  autoStartBreaks: true,
  autoStartFocus: false,
  notifications: true,
  sound: true,
  badge: true,
  openMinimized: false,
  dailyGoal: 8,
  theme: 'wine',
  language: null,
  ambient: 'none',
  ambientVolume: 40,
};

/** Fills whatever has not been saved yet. */
export function withDefaults(saved: Partial<Data>): Data {
  return {
    customPresets: [],
    presetId: DEFAULT_PRESET.id,
    timer: idle(DEFAULT_PRESET),
    sessions: [],
    breaks: [],
    minimized: false,
    playerPosition: null,
    ...saved,
    settings: { ...DEFAULT_SETTINGS, ...saved.settings },
  };
}
