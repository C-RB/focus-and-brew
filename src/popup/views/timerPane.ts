import { clock } from '../../domain/format.ts';
import { activePreset } from '../../domain/presets.ts';
import { durationMs, nextRound, remaining } from '../../domain/timer.ts';
import type { Data, Phase } from '../../domain/types.ts';
import { h } from '../../ui/dom.ts';
import { icon } from '../../ui/icon.ts';
import { PHASE_LABEL } from '../../ui/labels.ts';
import { ring, type Ring } from '../../ui/ring.ts';
import type { Context, View } from '../context.ts';
import { timerControls } from './timerControls.ts';
import { timerTopbar } from './timerTopbar.ts';

/** Full duration shown by a pane; a waiting focus pane previews the next round. */
function paneDuration(data: Data, phase: Phase): number {
  const preset = activePreset(data);
  const { timer } = data;
  const previewsNextRound = phase === 'focus' && timer.phase !== 'focus';
  return durationMs(preset, phase, previewsNextRound ? nextRound(preset, timer.round) : timer.round);
}

/** Text under the waiting pane. */
function upNextText(data: Data, phase: Phase): string {
  const preset = activePreset(data);
  const { timer } = data;
  if (timer.status === 'idle') {
    return `${preset.name} · ${preset.focus} / ${preset.shortBreak} · ${preset.rounds} rondas`.toUpperCase();
  }
  const round = phase === 'focus' ? nextRound(preset, timer.round) : timer.round;
  return `SIGUE · ${round} DE ${preset.rounds}`;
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
  const circle = ring(108, solid ? 47.6 : 49.1, 50.15);
  circle.set(0);

  const element = h(
    'div',
    { className: `pane ${active ? 'active' : 'waiting'}` },
    timerTopbar(context, phase),
    h('h2', {}, PHASE_LABEL[phase]),
    h('div', { className: `ring ${solid ? 'solid' : ''}` }, circle.svg, icon(phase, 52)),
    time,
    active ? timerControls(data) : h('p', { className: 'up-next' }, upNextText(data, phase)),
  );

  return { element, tick: active ? countdown(data, total, time, circle) : undefined };
}
