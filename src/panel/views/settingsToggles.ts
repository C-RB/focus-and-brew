import type { Settings } from '../../domain/types.ts';
import { h } from '../../ui/dom.ts';

/** The settings that are on or off. */
export type Toggle = { [K in keyof Settings]: Settings[K] extends boolean ? K : never }[keyof Settings];
export type Update = (patch: Partial<Settings>) => void;

export interface ToggleSpec {
  key: Toggle;
  label: string;
  hint?: string;
}

function toggleRow({ key, label, hint }: ToggleSpec, settings: Settings, update: Update): HTMLElement {
  const input = h('input', {
    type: 'checkbox',
    className: 'toggle',
    checked: settings[key],
    attrs: { role: 'switch' },
    onchange: () => update({ [key]: input.checked }),
  });
  return h('label', { className: 'setting' }, h('span', { className: 'grow' }, label, hint && h('small', {}, hint)), input);
}

export function toggleCard(title: string, toggles: ToggleSpec[], settings: Settings, update: Update): HTMLElement {
  const rows = toggles.map((toggle) => toggleRow(toggle, settings, update));
  return h('div', { className: 'card settings-card' }, h('h2', {}, title), ...rows);
}
