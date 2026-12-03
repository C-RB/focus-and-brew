import { clock } from '../../domain/format.ts';
import { activePreset } from '../../domain/presets.ts';
import { durationMs, nextRound, remaining } from '../../domain/timer.ts';
import type { Data, Phase } from '../../domain/types.ts';
import { h } from '../../ui/dom.ts';
import { icon } from '../../ui/icon.ts';
import { PHASE_LABEL } from '../../ui/labels.ts';
import { ring, type Ring } from '../../ui/ring.ts';
import type { Context, View } from '../../app/context.ts';
import { cycleRestart } from './cycleRestart.ts';
import { timerAside } from './timerAside.ts';
import { timerControls } from './timerControls.ts';
import { timerTopbar } from './timerTopbar.ts';

/** Full duration shown by a pane; a waiting focus pane previews the next round. */
function paneDuration(data: Data, phase: Phase): number {
  const preset = activePreset(data);
  const { timer } = data;
  const previewsNextRound = phase === 'focus' && timer.phase !== 'focus';
  return durationMs(preset, phase, previewsNextRound ? nextRound(preset, timer.round) : timer.round);
}

/** Line under the time. */
function caption(data: Data, phase: Phase): string {
  const preset = activePreset(data);
  const { timer } = data;
  if (timer.phase !== phase) {
    return phase === 'break' ? 'A continuación' : `Sesión ${nextRound(preset, timer.round)} de ${preset.rounds}`;
  }
  const position = `${phase === 'focus' ? 'Sesión' : 'Descanso'} ${timer.round} de ${preset.rounds}`;
  return timer.status === 'paused' ? `En pausa · ${position}` : position;
}

/** Keeps the time and the ring of the active pane in step with the clock. */
function countdown(data: Data, total: number, time: HTMLElement, circle: Ring): () => void {
  const update = () => {
    const left = remaining(data.timer, Date.now());
    time.textContent = clock(left);
    circle.set(data.timer.status === 'idle' ? 0 : left / total);
  };
  update();
  return update;
}

export function timerPane(context: Context, phase: Phase): View {
  const { data } = context;
  const active = data.timer.phase === phase;
  const solid = !active || data.timer.status === 'idle';
  const total = paneDuration(data, phase);
  const time = h('p', { className: 'time' }, clock(total));
  const circle = ring(100, 48, 48.5);
  circle.set(0);

  const bottom = active
    ? [cycleRestart(data), h('div', { className: 'spacer' }), timerControls(data)]
    : timerAside(data, phase);
  const state = active ? `active ${data.timer.status}` : 'waiting';

  const element = h(
    'div',
    { className: `pane ${state}` },
    timerTopbar(phase),
    h('h2', {}, PHASE_LABEL[phase]),
    h('div', { className: `ring ${solid ? 'solid' : ''}` }, circle.svg, icon(phase === 'break' ? 'break-thin' : phase, 46)),
    time,
    h('p', { className: 'caption' }, caption(data, phase)),
    ...bottom,
  );

  return { element, tick: active ? countdown(data, total, time, circle) : undefined };
}
