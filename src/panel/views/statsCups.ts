import { h } from '../../ui/dom.ts';
import { cups } from '../../ui/cups.ts';

function encouragement(brewed: number, goal: number): string {
  const left = goal - brewed;
  if (left <= 0) return '¡Meta lograda! Buen trabajo.';
  return `Te ${left === 1 ? 'falta 1 taza' : `faltan ${left} tazas`} para tu meta. ¡Tú puedes!`;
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
    h('div', { className: 'card-title' }, h('h2', {}, 'Tazas de hoy'), h('span', {}, `${brewed} de ${goal}`)),
    cups(brewed, goal, goal > 10 ? 26 : 30),
    progress(brewed / goal),
    h('p', {}, encouragement(brewed, goal)),
  );
}
