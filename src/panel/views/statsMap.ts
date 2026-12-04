import { hours } from '../../domain/format.ts';
import type { HistoryDay } from '../../domain/activity.ts';
import { text } from '../../i18n/index.ts';
import { h } from '../../ui/dom.ts';

/** Only some rows are labelled (Monday, Wednesday and Friday), to keep the column light. */
const LABELLED_ROWS = [0, 2, 4];
const LEVELS = [0, 1, 2, 3, 4];

const shortDate = (date: number) => new Date(date).toLocaleDateString(text().locale, { day: 'numeric', month: 'short' });

function monthName(date: number): string {
  const name = new Date(date).toLocaleDateString(text().locale, { month: 'short' }).replace('.', '');
  return name.charAt(0).toUpperCase() + name.slice(1, 3);
}

function square({ date, minutes, level, today, future }: HistoryDay): HTMLElement {
  const classes = [`level-${level}`, today && 'today', future && 'future'].filter(Boolean).join(' ');
  return h('i', { className: classes, title: future ? '' : `${shortDate(date)}: ${hours(minutes)}` });
}

/** A month is named above the first week that contains its first day. */
function monthLabel(week: HistoryDay[]): string {
  const first = week.find((day) => new Date(day.date).getDate() === 1 && !day.future);
  return first ? monthName(first.date) : '';
}

function column(week: HistoryDay[]): HTMLElement {
  return h('div', { className: 'column' }, h('small', {}, monthLabel(week)), ...week.map(square));
}

function rowLabels(): HTMLElement {
  return h('div', { className: 'column' }, h('small', {}), ...text().stats.shortDays.map((day, row) => h('span', {}, LABELLED_ROWS.includes(row) ? day : '')));
}

function legend(): HTMLElement {
  const levels = LEVELS.map((level) => h('i', { className: `level-${level}` }));
  return h('div', { className: 'legend' }, text().stats.less, ...levels, text().stats.more);
}

/** One square per day, darker the more focus minutes. */
export function mapCard(history: HistoryDay[][]): HTMLElement {
  return h(
    'div',
    { className: 'card stats-card map' },
    h('div', { className: 'card-title' }, h('h2', {}, text().stats.mapTitle), h('span', { className: 'muted' }, text().stats.lastMonths)),
    h('div', { className: 'weeks' }, rowLabels(), ...history.map(column)),
    legend(),
  );
}
