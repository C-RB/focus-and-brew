import type { Data } from '../../domain/types.ts';
import { text } from '../../i18n/index.ts';
import { h } from '../../ui/dom.ts';
import { restartCycle } from '../timerActions.ts';

/** Offered once the cycle is past its first session; "Reiniciar sesión" only restarts the current one. */
export function cycleRestart(data: Data): HTMLElement | null {
  if (data.timer.round <= 1) return null;
  return h('button', { type: 'button', className: 'cycle-restart', onclick: () => restartCycle(data) }, text().timer.restartCycle);
}
