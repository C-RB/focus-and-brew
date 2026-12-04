import { bestDay, chartTop, type Day } from '../../domain/stats.ts';
import { text } from '../../i18n/index.ts';
import { h } from '../../ui/dom.ts';
import { icon } from '../../ui/icon.ts';

function streakChip(streak: number): HTMLElement {
  return h('span', { className: 'streak' }, icon('flame', 12), text().stats.streak(streak));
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
    { className: best ? 'bar best' : 'bar', title: `${text().stats.longDays[index]}: ${minutes} min` },
    column,
    h('small', {}, text().stats.shortDays[index]!),
  );
}

function verdict(best: number | null): string {
  if (best === null) return text().stats.noMinutes;
  return text().stats.bestDay(text().stats.longDays[best]!);
}

export function chartCard(week: Day[], streak: number): HTMLElement {
  const top = chartTop(week);
  const best = bestDay(week);
  const bars = week.map((day, index) => bar(day, index, top, index === best));
  return h(
    'div',
    { className: 'card stats-card' },
    h('div', { className: 'card-title' }, h('h2', {}, text().stats.weekTitle), streakChip(streak)),
    h('div', { className: 'chart' }, gridLines(top), h('div', { className: 'bars' }, ...bars)),
    h('p', {}, verdict(best)),
  );
}
