// Entry point of the service worker: only wires events to their handlers.
import { onMessage, type Message } from '../platform/messages.ts';
import { load, onDataChange } from '../platform/storage.ts';
import { previewAmbient, syncAmbient } from './ambient.ts';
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
  await syncAmbient(data);
}

async function boot(): Promise<void> {
  await paintToolbarIcon((await load()).settings.theme);
  await refresh();
}

/** Opening the popup and previewing a sound only wait; they must not hold back the timer's queue. */
function route(message: Message): Promise<unknown> {
  if (message.type === 'showTimer') return showTimerPopup();
  if (message.type === 'previewAmbient') return previewAmbient(message.sound, message.volume);
  return serial(() => handleMessage(message));
}

onMessage(route);
onDataChange(() => void serial(applySettings), ['settings']);
chrome.alarms.onAlarm.addListener(() => void serial(refresh));
chrome.runtime.onInstalled.addListener(() => {
  void serial(boot);
  void injectIntoOpenTabs();
});
chrome.runtime.onStartup.addListener(() => void serial(boot));
// The worker can be stopped and revived at any time.
void serial(refresh);
