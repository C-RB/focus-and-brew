import type { Data, PlayerPosition } from '../domain/types.ts';
import { useLanguage } from '../i18n/index.ts';
import { save } from '../platform/storage.ts';
import { makeDraggable, place } from './drag.ts';
import { loadFonts } from './fonts.ts';
import { createMiniPlayer, type MiniPlayer } from './miniPlayer.ts';

/** Keeps at most one mini player on the page. */
let player: MiniPlayer | null = null;
let position: PlayerPosition | null = null;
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

/** Shows, redraws or removes the player according to the data. */
export function showPlayer(data: Data): void {
  unmount();
  position = data.playerPosition;
  if (!data.minimized) return;
  useLanguage(data.settings.language);
  loadFonts();
  player = createMiniPlayer(data);
  document.documentElement.append(player.element);
  place(player.box, position);
  makeDraggable(player.box, (dropped) => void save({ playerPosition: dropped }));
  tick();
  interval = setInterval(tick, 250);
}

/** A smaller window must not leave a moved player outside of it. */
export function keepPlayerInside(): void {
  if (player) place(player.box, position);
}
