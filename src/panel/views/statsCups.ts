import { text } from '../../i18n/index.ts';
import { h } from '../../ui/dom.ts';
import { cups } from '../../ui/cups.ts';

function encouragement(brewed: number, goal: number): string {
  const left = goal - brewed;
  return left <= 0 ? text().stats.goalDone : text().stats.cupsLeft(left);
}

function progress(fraction: number): HTMLElement {
  const fill = h('i', {});
  fill.style.width = `${Math.min(1, fraction) * 100}%`;
  return h('div', { className: 'progress' }, fill);
}

export function cupsCard(brewed: number, goal: number): HTMLElement {
  return h(
    'div',
    { className: 'card stats-card today' },
    h('div', { className: 'card-title' }, h('h2', {}, text().stats.cupsTitle), h('span', {}, text().stats.cupsOf(brewed, goal))),
    cups(brewed, goal, goal > 10 ? 26 : 30),
    progress(brewed / goal),
    h('p', {}, encouragement(brewed, goal)),
  );
}
