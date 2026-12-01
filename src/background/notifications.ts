import type { Phase, ThemeId } from '../domain/types.ts';
import { drawIcon } from './toolbarIcon.ts';

const MESSAGES: Record<Phase, { title: string; message: string }> = {
  focus: { title: 'Hora de un descanso', message: 'Terminaste tu sesión de enfoque.' },
  break: { title: 'Volver al enfoque', message: 'Tu descanso ha terminado.' },
};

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
    ...MESSAGES[finished],
  });
}
