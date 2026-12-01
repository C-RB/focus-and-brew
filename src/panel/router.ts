import type { PanelTab } from '../platform/panel.ts';
import type { Context, Route, View } from '../app/context.ts';
import { editTimerView } from './views/editTimer.ts';
import { settingsView } from './views/settings.ts';
import { statsView } from './views/stats.ts';
import { timersView } from './views/timers.ts';
import { h } from '../ui/dom.ts';
import { panelHeader } from './header.ts';

function content(context: Context, route: Route): View {
  switch (route.name) {
    case 'edit':
      return editTimerView(context, route.id);
    case 'stats':
      return statsView(context);
    case 'settings':
      return settingsView(context);
    default:
      return timersView(context);
  }
}

const tabOf = ({ name }: Route): PanelTab => (name === 'stats' || name === 'settings' ? name : 'timers');

/** The header with tabs above the screen of the route. */
export function createPanelView(context: Context, route: Route): View {
  const header = panelHeader(context, tabOf(route));
  const screen = content(context, route);
  return { element: h('div', { className: 'side-panel' }, header, screen.element) };
}
