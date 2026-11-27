// Entry point of the content script: shows or hides the mini player as the data changes.
import type { Data } from '../domain/types.ts';
import { load, onDataChange } from '../platform/storage.ts';
import { loadFonts } from './fonts.ts';
import { createMiniPlayer, type MiniPlayer } from './miniPlayer.ts';

let player: MiniPlayer | null = null;
let interval: ReturnType<typeof setInterval> | undefined;

function unmount(): void {
  clearInterval(interval);
  player?.element.remove();
  player = null;
}

function tick(): void {
  // After an extension reload this script is orphaned and must remove its player.
  if (!chrome.runtime?.id) return unmount();
  player?.update();
}

function mount(data: Data): void {
  unmount();
  if (!data.minimized) return;
  loadFonts();
  player = createMiniPlayer(data);
  document.documentElement.append(player.element);
  tick();
  interval = setInterval(tick, 250);
}

const refresh = async () => mount(await load());

onDataChange(() => void refresh(), ['minimized', 'timer', 'settings']);
void refresh();
