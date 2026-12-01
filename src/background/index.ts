// Entry point of the service worker: only wires events to their handlers.
import { onMessage } from '../platform/messages.ts';
import { load, onDataChange } from '../platform/storage.ts';
import { updateBadge } from './badge.ts';
import { handleMessage } from './commands.ts';
import { injectIntoOpenTabs } from './inject.ts';
import { refresh } from './lifecycle.ts';
import { serial } from './serial.ts';
import { showTimerPopup } from './timerPopup.ts';
import { paintToolbarIcon } from './toolbarIcon.ts';

async function applySettings(): Promise<void> {
  const data = await load();
  await paintToolbarIcon(data.settings.theme);
  await updateBadge(data);
}

async function boot(): Promise<void> {
  await paintToolbarIcon((await load()).settings.theme);
  await refresh();
}

// Opening the popup only waits; it must not hold back the timer's queue.
onMessage((message) => (message.type === 'showTimer' ? showTimerPopup() : serial(() => handleMessage(message))));
onDataChange(() => void serial(applySettings), ['settings']);
chrome.alarms.onAlarm.addListener(() => void serial(refresh));
chrome.runtime.onInstalled.addListener(() => {
  void serial(boot);
  void injectIntoOpenTabs();
});
chrome.runtime.onStartup.addListener(() => void serial(boot));
// The worker can be stopped and revived at any time.
void serial(refresh);
