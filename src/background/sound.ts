import type { Cue } from '../domain/types.ts';
import { requestChime } from '../platform/messages.ts';

const PAGE = 'offscreen.html';

/** Service workers cannot play audio, so a hidden document does it. */
async function ensureAudioDocument(): Promise<void> {
  const open = await chrome.runtime.getContexts({ contextTypes: [chrome.runtime.ContextType.OFFSCREEN_DOCUMENT] });
  if (open.length > 0) return;
  await chrome.offscreen.createDocument({
    url: PAGE,
    reasons: [chrome.offscreen.Reason.AUDIO_PLAYBACK],
    justification: 'Avisar con un sonido al iniciar el temporizador y al terminar cada fase.',
  });
}

/** A failed sound must never stop the timer. */
export async function playSound(cue: Cue): Promise<void> {
  try {
    await ensureAudioDocument();
    await requestChime(cue);
  } catch (error) {
    console.error(error);
  }
}
