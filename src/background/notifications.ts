import type { Phase, ThemeId } from '../domain/types.ts';
import { text } from '../i18n/index.ts';
import { drawIcon } from './toolbarIcon.ts';

/** One id for every phase end, so an old notice never stays next to the new one. */
const ID = 'phase-end';

export async function dismissPhaseEnd(): Promise<void> {
  await chrome.notifications.clear(ID);
}

async function toDataUrl(canvas: OffscreenCanvas): Promise<string> {
  const bytes = new Uint8Array(await (await canvas.convertToBlob()).arrayBuffer());
  return `data:image/png;base64,${btoa(String.fromCharCode(...bytes))}`;
}

export async function notifyPhaseEnd(finished: Phase, theme: ThemeId, silent: boolean): Promise<void> {
  // Clearing first makes Chrome show it again instead of silently updating the old one.
  await dismissPhaseEnd();
  await chrome.notifications.create(ID, {
    type: 'basic',
    silent,
    iconUrl: await toDataUrl(await drawIcon(128, theme)),
    ...(finished === 'focus' ? text().notice.focusEnd : text().notice.breakEnd),
  });
}
