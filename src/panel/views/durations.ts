import type { Preset } from '../../domain/types.ts';
import { h } from '../../ui/dom.ts';
import { durationSlider } from './durationSlider.ts';
import { roundPicker } from './roundPicker.ts';

const SLIDERS = [
  { key: 'focus', label: 'Enfoque', hint: 'Tiempo de estudio por ronda', iconName: 'focus', min: 5, max: 90 },
  { key: 'shortBreak', label: 'Descanso corto', hint: 'Entre cada ronda', iconName: 'espresso', min: 1, max: 20 },
  { key: 'longBreak', label: 'Descanso largo', hint: 'Al terminar todas las rondas', iconName: 'break', min: 5, max: 45 },
] as const;

export function durationsCard(draft: Preset): HTMLElement {
  const sliders = SLIDERS.map(({ key, ...options }) =>
    durationSlider({ ...options, value: draft[key], onChange: (value) => (draft[key] = value) }),
  );
  const rounds = roundPicker(draft.rounds, (value) => (draft.rounds = value));
  return h('div', { className: 'card durations' }, ...sliders, rounds);
}
