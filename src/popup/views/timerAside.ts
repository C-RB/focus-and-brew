import { cupsToday } from '../../domain/stats.ts';
import type { Data, Phase } from '../../domain/types.ts';
import { h } from '../../ui/dom.ts';
import { cups } from '../../ui/cups.ts';

function goalMessage(brewed: number, goal: number): string {
  if (brewed === 0) return 'Prepara tu primera taza';
  const progress = `${brewed} de ${goal} tazas`;
  return brewed >= goal ? `${progress} · ¡meta lograda!` : `${progress} · ¡vas bien!`;
}

function dailyGoal({ sessions, settings }: Data): HTMLElement {
  const brewed = cupsToday(sessions, Date.now());
  return h(
    'div',
    { className: 'goal' },
    h('h3', {}, 'META DE HOY'),
    cups(brewed, settings.dailyGoal, settings.dailyGoal > 10 ? 13 : 16),
    h('p', {}, goalMessage(brewed, settings.dailyGoal)),
  );
}

/** What fills the bottom of the pane that is waiting: the break side shows the daily goal. */
export function timerAside(data: Data, phase: Phase): Node[] {
  if (phase === 'focus') return [];
  return [h('div', { className: 'spacer' }), dailyGoal(data)];
}
