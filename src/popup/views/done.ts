import { activePreset } from '../../domain/presets.ts';
import { durationMs } from '../../domain/timer.ts';
import { send } from '../../platform/messages.ts';
import { h } from '../../ui/dom.ts';
import { icon, textButton } from '../../ui/icon.ts';
import type { Context, View } from '../context.ts';

/** One dot per round, filled up to the one just completed. */
function roundDots(completed: number, total: number): HTMLElement {
  const dots = Array.from({ length: total }, (_, i) => h('i', { className: i < completed ? 'on' : '' }));
  return h('div', { className: 'dots' }, ...dots);
}

function doneActions(breakMinutes: number): HTMLElement {
  return h(
    'div',
    { className: 'done-actions' },
    textButton(`DESCANSAR ${breakMinutes} MIN`, 'play', 'pill wide', () => void send({ type: 'startBreak' })),
    textButton('SALTAR DESCANSO', null, 'pill ghost', () => void send({ type: 'skipBreak' })),
  );
}

export function doneView({ data }: Context): View {
  const { round } = data.timer;
  const preset = activePreset(data);

  return {
    element: h(
      'section',
      { className: 'done' },
      h('div', { className: 'done-check' }, icon('check', 32)),
      h('p', { className: 'done-count' }, `ENFOQUE ${round} DE ${preset.rounds} COMPLETADO`),
      h('h1', {}, 'Hora de un descanso'),
      roundDots(round, preset.rounds),
      doneActions(durationMs(preset, 'break', round) / 60_000),
    ),
  };
}
