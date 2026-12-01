import type { Data, Preset } from './types.ts';

export const DEFAULT_PRESET: Preset = {
  id: 'classic', name: 'Clásico', focus: 25, shortBreak: 5, longBreak: 15, rounds: 4, custom: false, coffee: 'filter',
};

export const BUILT_IN_PRESETS: Preset[] = [
  DEFAULT_PRESET,
  { id: 'deep', name: 'Trabajo profundo', focus: 50, shortBreak: 10, longBreak: 20, rounds: 2, custom: false, coffee: 'mug' },
  { id: 'sprint', name: 'Sprint rápido', focus: 15, shortBreak: 3, longBreak: 10, rounds: 4, custom: false, coffee: 'espresso' },
];

export function allPresets(data: Data): Preset[] {
  return [...BUILT_IN_PRESETS, ...data.customPresets];
}

export function activePreset(data: Data): Preset {
  return allPresets(data).find((preset) => preset.id === data.presetId) ?? DEFAULT_PRESET;
}

/** Replaces the preset with the same id, or appends it. */
export function upsertPreset(presets: Preset[], saved: Preset): Preset[] {
  return presets.some((preset) => preset.id === saved.id)
    ? presets.map((preset) => (preset.id === saved.id ? saved : preset))
    : [...presets, saved];
}

export function removePreset(presets: Preset[], id: string): Preset[] {
  return presets.filter((preset) => preset.id !== id);
}
