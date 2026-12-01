import { inDrawer, requestDrawerClose } from './drawer.ts';
import { send } from './messages.ts';

/** The two windows of the extension: the sidebar and the timer popup. */
export type PanelTab = 'timers' | 'stats' | 'settings';

const KEY = 'panelTab';

export function setPanelTab(tab: PanelTab): Promise<void> {
  return chrome.storage.session.set({ [KEY]: tab });
}

/** Must run inside a click: Chrome only opens the panel from a user gesture. */
export function openPanel(windowId: number, tab: PanelTab): Promise<void> {
  const opening = chrome.sidePanel.open({ windowId });
  void setPanelTab(tab);
  return opening;
}

export async function readPanelTab(): Promise<PanelTab> {
  const saved = await chrome.storage.session.get(KEY);
  return (saved[KEY] as PanelTab | undefined) ?? 'timers';
}

/** Lets an already open panel follow the button pressed in the popup. */
export function onPanelTab(listener: (tab: PanelTab) => void): void {
  chrome.storage.session.onChanged.addListener((changes) => {
    const tab = changes[KEY]?.newValue as PanelTab | undefined;
    if (tab) listener(tab);
  });
}

/** Called from the sidebar: it closes and the service worker brings up the timer. */
export function switchToTimer(): void {
  void send({ type: 'showTimer' });
  if (inDrawer()) requestDrawerClose();
  else window.close();
}
