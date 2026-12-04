import { amount } from '../../domain/format.ts';
import type { Stats } from '../../domain/stats.ts';
import type { Phase } from '../../domain/types.ts';
import { text } from '../../i18n/index.ts';
import { h } from '../../ui/dom.ts';
import { icon } from '../../ui/icon.ts';

function total(phase: Phase, minutes: number, caption: string): HTMLElement {
  const { value, unit } = amount(minutes, text().locale);
  return h(
    'div',
    { className: `total ${phase}` },
    h('h2', {}, text().phase[phase]),
    icon(phase === 'break' ? 'break-thin' : phase, 36),
    h('p', {}, h('strong', {}, value), unit),
    h('small', {}, caption),
  );
}

/** All focus and break time recorded, side by side. */
export function splitCard({ focusMinutes, focusSessions, breakMinutes, breakCount }: Stats): HTMLElement {
  return h(
    'div',
    { className: 'split' },
    total('focus', focusMinutes, text().stats.sessionsTotal(focusSessions)),
    total('break', breakMinutes, text().stats.breaksTotal(breakCount)),
  );
}
