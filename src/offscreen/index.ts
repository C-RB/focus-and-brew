// Entry point of the hidden document that plays sounds for the service worker.
import { onAmbientRequest, onChimeRequest } from '../platform/messages.ts';
import { createAmbientPlayer } from './ambient/player.ts';
import { playChime } from './chime.ts';

const context = new AudioContext();
const ambient = createAmbientPlayer(context);

onChimeRequest((cue) => {
  void context.resume().then(() => playChime(context, cue));
});

onAmbientRequest(({ sound, volume }) => {
  void context.resume().then(() => ambient.apply(sound, volume));
});
