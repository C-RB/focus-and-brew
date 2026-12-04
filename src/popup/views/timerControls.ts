import type { Data, Status } from '../../domain/types.ts';
import { text } from '../../i18n/index.ts';
import { h } from '../../ui/dom.ts';
import { iconButton, textButton } from '../../ui/icon.ts';
import { withTooltip } from '../../ui/tooltip.ts';
import { resetTimer, skipPhase, toggleTimer } from '../timerActions.ts';

/** The main button: its text and drawing depend on the state of the timer. */
function primary(status: Exclude<Status, 'done'>): { label: string; icon: string } {
  const { start, pause, resume } = text().timer;
  return { idle: { label: start, icon: 'play' }, running: { label: pause, icon: 'pause' }, paused: { label: resume, icon: 'play' } }[status];
}

export function timerControls(data: Data): HTMLElement {
  const { label, icon } = primary(data.timer.status as Exclude<Status, 'done'>);
  const { resetSession, skip: skipLabel, space } = text().timer;
  const reset = iconButton('reset', 16, resetSession, 'square', () => resetTimer(data));
  const skip = iconButton('skip', 16, skipLabel, 'square', () => skipPhase(data));
  const main = textButton(label, icon, 'primary-action', () => toggleTimer(data));
  return h(
    'div',
    { className: 'controls' },
    withTooltip(reset, resetSession, 'R'),
    withTooltip(main, label, space),
    withTooltip(skip, skipLabel, 'S'),
  );
}
