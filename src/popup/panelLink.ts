import { askDrawer } from '../platform/drawer.ts';
import { openPanel, setPanelTab, type PanelTab } from '../platform/panel.ts';
import { activeTab } from '../platform/tabs.ts';

/** Read ahead of time: asking at click time would lose the user gesture. */
let windowId: number | undefined;
/** The active tab, when a drawer can be drawn in it. */
let drawerTab: number | undefined;

export async function findPanelTarget(): Promise<void> {
  const tab = await activeTab();
  windowId = tab?.windowId;
  if (tab?.id !== undefined && (await askDrawer(tab.id, { type: 'drawer:ping' }))) drawerTab = tab.id;
}

async function showInDrawer(tabId: number, tab: PanelTab): Promise<void> {
  await setPanelTab(tab);
  await askDrawer(tabId, { type: 'drawer:open' });
}

/** Opens the drawer in the page; where pages are off limits, Chrome's side panel. */
export function showInPanel(tab: PanelTab): void {
  if (drawerTab !== undefined) void showInDrawer(drawerTab, tab).then(() => window.close());
  else if (windowId !== undefined) void openPanel(windowId, tab).then(() => window.close());
}
