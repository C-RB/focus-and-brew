import { amount } from '../../domain/format.ts';
import type { Stats } from '../../domain/stats.ts';
import type { Phase } from '../../domain/types.ts';
import { h } from '../../ui/dom.ts';
import { icon } from '../../ui/icon.ts';
import { PHASE_LABEL } from '../../ui/labels.ts';

function total(phase: Phase, minutes: number, caption: string): HTMLElement {
  const { value, unit } = amount(minutes);
  return h(
    'div',
    { className: `total ${phase}` },
    h('h2', {}, PHASE_LABEL[phase]),
    icon(phase === 'break' ? 'break-thin' : phase, 36),
    h('p', {}, h('strong', {}, value), unit),
    h('small', {}, caption),
  );
}

const plural = (count: number, one: string, many: string) => `${count} ${count === 1 ? one : many}`;

/** All focus and break time recorded, side by side. */
export function splitCard({ focusMinutes, focusSessions, breakMinutes, breakCount }: Stats): HTMLElement {
  return h(
    'div',
    { className: 'split' },
    total('focus', focusMinutes, `${plural(focusSessions, 'sesión', 'sesiones')} en total`),
    total('break', breakMinutes, `${plural(breakCount, 'pausa', 'pausas')} en total`),
  );
}
