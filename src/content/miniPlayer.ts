import { clock } from '../domain/format.ts';
import { activePreset } from '../domain/presets.ts';
import { durationMs, remaining } from '../domain/timer.ts';
import type { Data, TimerState } from '../domain/types.ts';
import { text } from '../i18n/index.ts';
import { send } from '../platform/messages.ts';
import { h } from '../ui/dom.ts';
import { icon, iconButton } from '../ui/icon.ts';
import { ring } from '../ui/ring.ts';
import { applyTheme } from '../ui/theme.ts';
import tokens from '../ui/tokens.css';
import styles from './miniPlayer.css';

export interface MiniPlayer {
  element: HTMLElement;
  /** The visible card, which is what can be dragged. */
  box: HTMLElement;
  /** Refreshes the countdown. */
  update(): void;
}

function playPauseButton({ status }: TimerState): HTMLElement {
  const running = status === 'running';
  const type = status === 'done' ? 'startBreak' : running ? 'pause' : 'start';
  return iconButton(running ? 'pause' : 'play', 16, running ? text().mini.pause : text().mini.start, 'primary', () => void send({ type }));
}

/** Isolates the player from the page's styles. */
function shadowHost(data: Data, content: HTMLElement): HTMLElement {
  const host = h('div');
  applyTheme(host, data.settings.theme);
  host.attachShadow({ mode: 'open' }).append(h('style', {}, tokens + styles), content);
  return host;
}

export function createMiniPlayer(data: Data): MiniPlayer {
  const { timer } = data;
  const preset = activePreset(data);
  const total = durationMs(preset, timer.phase, timer.round);
  const circle = ring(32, 14.5, 14.5);
  const time = h('p', { className: 'time' });
  const label = text().mini.status(timer.phase === 'focus', timer.round, preset.rounds);

  const content = h(
    'div',
    { className: 'mini', attrs: { role: 'group', 'aria-label': text().mini.label } },
    h('div', { className: 'ring' }, circle.svg, icon(timer.phase === 'break' ? 'break-thin' : 'focus', 16)),
    h('div', {}, h('p', { className: 'label' }, label), time),
    playPauseButton(timer),
    iconButton('expand', 16, text().mini.expand, 'secondary', () => void send({ type: 'expand' })),
  );

  return {
    element: shadowHost(data, content),
    box: content,
    update() {
      const left = remaining(timer, Date.now());
      time.textContent = clock(left);
      circle.set(left / total);
    },
  };
}
