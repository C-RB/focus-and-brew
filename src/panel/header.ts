import { cupsToday } from '../domain/stats.ts';
import { text } from '../i18n/index.ts';
import { inDrawer, requestDrawerClose } from '../platform/drawer.ts';
import { setPanelTab, type PanelTab } from '../platform/panel.ts';
import type { Context } from '../app/context.ts';
import { h } from '../ui/dom.ts';
import { icon, iconButton } from '../ui/icon.ts';

const TABS: PanelTab[] = ['timers', 'stats', 'settings'];

/** Name, today's progress and the button that folds the drawer away. */
function brand({ sessions, settings }: Context['data']): HTMLElement {
  const today = text().panel.today(cupsToday(sessions, Date.now()), settings.dailyGoal);
  return h(
    'div',
    { className: 'panel-brand' },
    icon('focus', 20),
    h('div', {}, h('strong', {}, 'Focus & Brew'), h('small', {}, today)),
    iconButton('collapse', 18, text().panel.collapse, 'collapse', requestDrawerClose),
  );
}

/** Stores the tab in view, so the next button pressed in the popup counts as a change. */
function select(context: Context, tab: PanelTab): void {
  void setPanelTab(tab);
  context.go({ name: tab });
}

function tabs(context: Context, current: PanelTab): HTMLElement {
  const buttons = TABS.map((tab) =>
    h(
      'button',
      { type: 'button', onclick: () => select(context, tab), attrs: { 'aria-current': String(tab === current) } },
      text().tabs[tab],
    ),
  );
  return h('nav', {}, ...buttons);
}

export function panelHeader(context: Context, current: PanelTab): HTMLElement {
  // Chrome's own side panel already shows the name, so the brand is only for the drawer.
  return h('header', { className: 'panel-header' }, inDrawer() && brand(context.data), tabs(context, current));
}
