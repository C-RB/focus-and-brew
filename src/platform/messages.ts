import type { AmbientId, Cue, Preset, TimerState } from '../domain/types.ts';

export type TimerCommand = 'start' | 'pause' | 'reset' | 'skip' | 'startBreak' | 'skipBreak' | 'restartCycle';

export type Message =
  | { type: TimerCommand }
  | { type: 'sync' }
  | { type: 'restore'; timer: TimerState }
  | { type: 'expand' }
  | { type: 'showTimer' }
  | { type: 'previewAmbient'; sound: AmbientId; volume: number }
  | { type: 'selectPreset'; id: string }
  | { type: 'savePreset'; preset: Preset }
  | { type: 'deletePreset'; id: string };

export function send(message: Message): Promise<unknown> {
  return chrome.runtime.sendMessage(message);
}

/** The sender's promise resolves once the handler has finished. */
export function onMessage(handler: (message: Message) => Promise<unknown>): void {
  chrome.runtime.onMessage.addListener((message: Message, _sender, respond) => {
    handler(message).finally(() => respond());
    return true;
  });
}

/** Sent by the service worker to the audio document. */
interface ChimeRequest {
  type: 'chime';
  cue: Cue;
}

export function requestChime(cue: Cue): Promise<unknown> {
  return chrome.runtime.sendMessage({ type: 'chime', cue } satisfies ChimeRequest);
}

/** Sent by the service worker to the audio document. */
interface AmbientRequest {
  type: 'ambient';
  sound: AmbientId;
  volume: number;
}

export function requestAmbient(sound: AmbientId, volume: number): Promise<unknown> {
  return chrome.runtime.sendMessage({ type: 'ambient', sound, volume } satisfies AmbientRequest);
}

export function onAmbientRequest(handler: (request: AmbientRequest) => void): void {
  chrome.runtime.onMessage.addListener((message: AmbientRequest | ChimeRequest | Message, _sender, respond) => {
    if (message.type !== 'ambient') return;
    handler(message);
    respond(true);
  });
}

/** Every extension page receives every message, so anything else is ignored. */
export function onChimeRequest(handler: (cue: Cue) => void): void {
  chrome.runtime.onMessage.addListener((message: AmbientRequest | ChimeRequest | Message, _sender, respond) => {
    if (message.type !== 'chime') return;
    handler(message.cue);
    respond(true);
  });
}
