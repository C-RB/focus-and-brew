import type { Preset } from '../domain/types.ts';
import { text } from '../i18n/index.ts';

const BUILT_IN = ['classic', 'deep', 'sprint'] as const;

/** Built-in timers are named in the language in use; the ones the user made keep their own name. */
export function presetName(preset: Preset): string {
  const id = BUILT_IN.find((known) => known === preset.id);
  return !preset.custom && id ? text().presets[id] : preset.name;
}
