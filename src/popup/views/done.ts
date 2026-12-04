import { activePreset } from '../../domain/presets.ts';
import { clock } from '../../domain/format.ts';
import { durationMs } from '../../domain/timer.ts';
import { send } from '../../platform/messages.ts';
import { text } from '../../i18n/index.ts';
import { h } from '../../ui/dom.ts';
import { icon, textButton } from '../../ui/icon.ts';
import { ring } from '../../ui/ring.ts';
import { cups } from '../../ui/cups.ts';
import type { Context, View } from '../../app/context.ts';
import { timerTopbar } from './timerTopbar.ts';

function summary(completed: number, rounds: number): HTMLElement {
  return h(
    'div',
    { className: 'pane active' },
    timerTopbar('focus'),
    h('div', { className: 'spacer' }),
    h('div', { className: 'done-check' }, icon('check', 24)),
    h('h1', {}, text().timer.ready),
    h('p', { className: 'caption' }, text().timer.completed(completed, rounds)),
    cups(completed, rounds, 16),
    h('div', { className: 'spacer' }),
  );
}

function nextBreak(ms: number): HTMLElement {
  const circle = ring(100, 48, 48.5);
  circle.set(0);
  return h(
    'div',
    { className: 'pane next' },
    timerTopbar('break'),
    h('h2', {}, text().phase.break),
    h('div', { className: 'ring solid' }, circle.svg, icon('break-thin', 46)),
    h('p', { className: 'time' }, clock(ms)),
    h('p', { className: 'caption' }, text().timer.breather),
    h('div', { className: 'spacer' }),
    textButton(text().timer.startBreak, 'play', 'rest', () => void send({ type: 'startBreak' })),
    textButton(text().timer.skip, null, 'skip-break', () => void send({ type: 'skipBreak' })),
  );
}

export function doneView(context: Context): View {
  const { round } = context.data.timer;
  const preset = activePreset(context.data);

  return {
    element: h(
      'section',
      { className: 'timer' },
      summary(round, preset.rounds),
      nextBreak(durationMs(preset, 'break', round)),
    ),
  };
}
