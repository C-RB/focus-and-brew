import { bestDay, chartTop, type Day } from '../../domain/stats.ts';
import { h } from '../../ui/dom.ts';
import { icon } from '../../ui/icon.ts';

const SHORT_DAYS = ['Lun', 'Mar', 'Mié', 'Jue', 'Vie', 'Sáb', 'Dom'];
const LONG_DAYS = ['lunes', 'martes', 'miércoles', 'jueves', 'viernes', 'sábado', 'domingo'];

function streakChip(streak: number): HTMLElement {
  const text = `Racha de ${streak} ${streak === 1 ? 'día' : 'días'}`;
  return h('span', { className: 'streak' }, icon('flame', 12), text);
}

/** Four steps from the top down to zero. */
function gridLines(top: number): HTMLElement {
  const lines = [4, 3, 2, 1, 0].map((step) => h('span', {}, String((top / 4) * step)));
  return h('div', { className: 'grid', attrs: { 'aria-hidden': 'true' } }, ...lines);
}

function bar({ minutes }: Day, index: number, top: number, best: boolean): HTMLElement {
  const column = h('i', {}, best && h('em', {}, `${minutes} min`));
  // A share of the plot height, so the bar meets its grid line.
  column.style.height = `calc(var(--plot) * ${minutes / top})`;
  return h(
    'div',
    { className: best ? 'bar best' : 'bar', title: `${LONG_DAYS[index]}: ${minutes} min` },
    column,
    h('small', {}, SHORT_DAYS[index]!),
  );
}

function verdict(best: number | null): string {
  if (best === null) return 'Aún no hay minutos esta semana. ¡Empieza hoy!';
  return `Tu mejor día fue el ${LONG_DAYS[best]}. ¡Repítelo!`;
}

export function chartCard(week: Day[], streak: number): HTMLElement {
  const top = chartTop(week);
  const best = bestDay(week);
  const bars = week.map((day, index) => bar(day, index, top, index === best));
  return h(
    'div',
    { className: 'card stats-card' },
    h('div', { className: 'card-title' }, h('h2', {}, 'Uso semanal'), streakChip(streak)),
    h('div', { className: 'chart' }, gridLines(top), h('div', { className: 'bars' }, ...bars)),
    h('p', {}, verdict(best)),
  );
}
