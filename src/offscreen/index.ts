// Entry point of the hidden document that plays sounds for the service worker.
import { onChimeRequest } from '../platform/messages.ts';
import { playChime } from './chime.ts';

const context = new AudioContext();

onChimeRequest((cue) => {
  void context.resume().then(() => playChime(context, cue));
});
