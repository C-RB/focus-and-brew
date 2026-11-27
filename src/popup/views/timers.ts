import { allPresets } from '../../domain/presets.ts';
import type { Preset } from '../../domain/types.ts';
import { send } from '../../platform/messages.ts';
import { h } from '../../ui/dom.ts';
import { icon, iconButton } from '../../ui/icon.ts';
import { screen } from '../components/screen.ts';
import type { Context, View } from '../context.ts';

function presetChoice(preset: Preset, selected: boolean): HTMLElement {
  const input = h('input', {
    type: 'radio',
    name: 'preset',
    checked: selected,
    onchange: () => void send({ type: 'selectPreset', id: preset.id }),
  });
  const summary = `${preset.focus} min enfoque · ${preset.shortBreak} min descanso · ${preset.rounds} rondas`;

  return h(
    'label',
    {},
    input,
    h('span', { className: 'preset-text' }, h('strong', {}, preset.name), h('small', {}, summary)),
  );
}

/** Only custom timers can be edited. */
function presetRow(context: Context, preset: Preset): HTMLElement {
  const edit = () => context.go({ name: 'edit', id: preset.id });
  return h(
    'div',
    { className: 'row preset' },
    presetChoice(preset, preset.id === context.data.presetId),
    preset.custom && h('span', { className: 'tag' }, 'PROPIO'),
    preset.custom && iconButton('edit', 16, `Editar ${preset.name}`, 'edit', edit),
  );
}

function newTimerButton(context: Context): HTMLElement {
  return h(
    'button',
    { type: 'button', className: 'button primary', onclick: () => context.go({ name: 'edit', id: null }) },
    icon('plus', 14),
    'NUEVO TEMPORIZADOR',
  );
}

export function timersView(context: Context): View {
  const rows = allPresets(context.data).map((preset) => presetRow(context, preset));
  return {
    element: screen(
      context,
      'Temporizadores',
      { name: 'timer' },
      h('div', { className: 'card list' }, ...rows),
      newTimerButton(context),
    ),
  };
}
