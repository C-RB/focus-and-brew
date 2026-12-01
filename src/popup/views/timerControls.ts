import type { Data, Status } from '../../domain/types.ts';
import { h } from '../../ui/dom.ts';
import { iconButton, textButton } from '../../ui/icon.ts';
import { withTooltip } from '../../ui/tooltip.ts';
import { resetTimer, skipPhase, toggleTimer } from '../timerActions.ts';

const PRIMARY: Record<Exclude<Status, 'done'>, { label: string; icon: string }> = {
  idle: { label: 'Comenzar', icon: 'play' },
  running: { label: 'Pausar', icon: 'pause' },
  paused: { label: 'Continuar', icon: 'play' },
};

export function timerControls(data: Data): HTMLElement {
  const { label, icon } = PRIMARY[data.timer.status as keyof typeof PRIMARY];
  const reset = iconButton('reset', 16, 'Reiniciar sesión', 'square', () => resetTimer(data));
  const skip = iconButton('skip', 16, 'Saltar', 'square', () => skipPhase(data));
  const primary = textButton(label, icon, 'primary-action', () => toggleTimer(data));
  return h(
    'div',
    { className: 'controls' },
    withTooltip(reset, 'Reiniciar sesión', 'R'),
    withTooltip(primary, label, 'Espacio'),
    withTooltip(skip, 'Saltar', 'S'),
  );
}
