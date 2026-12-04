import { ambientPlan } from '../domain/ambient.ts';
import type { AmbientId, Data } from '../domain/types.ts';
import { requestAmbient } from '../platform/messages.ts';
import { load } from '../platform/storage.ts';
import { serial } from './serial.ts';
import { ensureAudioDocument, hasAudioDocument } from './sound.ts';

const PREVIEW_MS = 4000;
let previewUntil = 0;
/** Silence needs saying only once; the sound itself is repeated, which is harmless. */
let silent = false;

/** A failed sound must never stop the timer. */
async function play(sound: AmbientId, volume: number): Promise<void> {
  try {
    // Stopping needs no audio document; there is nothing playing without one.
    if (sound === 'none' && (silent || !(await hasAudioDocument()))) return;
    silent = sound === 'none';
    await ensureAudioDocument();
    await requestAmbient(sound, volume);
  } catch (error) {
    console.error(error);
  }
}

/** Makes the background sound match the timer: on while studying, off otherwise. */
export async function syncAmbient(data: Data): Promise<void> {
  // A preview in the settings is not cut short by the timer being stopped.
  if (Date.now() < previewUntil) return;
  const { sound, volume } = ambientPlan(data);
  await play(sound, volume);
}

/** Lets the user hear a choice in the settings for a few seconds. */
export async function previewAmbient(sound: AmbientId, volume: number): Promise<void> {
  if (sound === 'none') {
    previewUntil = 0;
    return syncAmbient(await load());
  }
  previewUntil = Date.now() + PREVIEW_MS;
  await play(sound, volume);
  setTimeout(() => void serial(async () => syncAmbient(await load())), PREVIEW_MS + 50);
}
