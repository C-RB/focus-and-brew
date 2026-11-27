import { hours } from '../../domain/format.ts';
import { stats, type Day, type Range, type Stats } from '../../domain/stats.ts';
import { h } from '../../ui/dom.ts';
import { RANGE_LABEL } from '../../ui/labels.ts';
import { screen } from '../components/screen.ts';
import type { Context, View } from '../context.ts';

const RANGES: Range[] = ['today', 'week', 'month'];
const MAX_BAR_PX = 100;
const MIN_BAR_PX = 4;

/** Remembered while the popup is open. */
let selectedRange: Range = 'week';

function rangeTabs(context: Context): HTMLElement {
  const tabs = RANGES.map((range) => {
    const select = () => {
      selectedRange = range;
      context.render();
    };
    return h(
      'button',
      { type: 'button', onclick: select, attrs: { 'aria-pressed': String(range === selectedRange) } },
      RANGE_LABEL[range],
    );
  });
  return h('div', { className: 'segmented' }, ...tabs);
}

function kpi(label: string, value: string): HTMLElement {
  return h('div', { className: 'card kpi' }, h('span', {}, label), h('strong', {}, value));
}

function summary({ minutes, sessions, streak }: Stats): HTMLElement {
  return h(
    'div',
    { className: 'kpis' },
    kpi('ENFOCADO', hours(minutes)),
    kpi('SESIONES', String(sessions)),
    kpi('RACHA', `${streak} ${streak === 1 ? 'día' : 'días'}`),
  );
}

function dayBar(day: Day, label: string, max: number): HTMLElement {
  const bar = h('i', {});
  bar.style.height = `${Math.max(MIN_BAR_PX, Math.round((day.minutes / max) * MAX_BAR_PX))}px`;
  return h(
    'div',
    { className: day.today ? 'day today' : 'day', title: `${day.minutes} min` },
    bar,
    h('span', {}, label),
  );
}

function chart(days: Day[], range: Range): HTMLElement {
  const max = Math.max(...days.map((day) => day.minutes), 1);
  // A month has too many days to label them all.
  const bars = days.map((day, i) => dayBar(day, range !== 'month' || i % 5 === 0 ? day.label : '', max));
  return h(
    'div',
    { className: 'card chart' },
    h('h2', {}, 'Minutos de enfoque por día'),
    h('div', { className: `bars ${range}` }, ...bars),
  );
}

export function statsView(context: Context): View {
  const result = stats(context.data.sessions, selectedRange, Date.now());
  return {
    element: screen(
      context,
      'Estadísticas',
      { name: 'timer' },
      rangeTabs(context),
      summary(result),
      chart(result.days, selectedRange),
    ),
  };
}
