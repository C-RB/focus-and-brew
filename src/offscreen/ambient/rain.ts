import { noiseLoop } from './noiseLoop.ts';
import { filter, gainOf, type Voice } from './voice.ts';

/** Steady rain: a bright hiss, a fuller middle and a slow swell so it is not flat. */
export function rainVoice(context: BaseAudioContext): Voice {
  const output = gainOf(context, 1);
  const swell = gainOf(context, 0.9);
  swell.connect(output);

  const hiss = noiseLoop(context, 'white');
  hiss.connect(filter(context, 'highpass', 600)).connect(filter(context, 'lowpass', 7500)).connect(gainOf(context, 0.35)).connect(swell);

  const body = noiseLoop(context, 'pink');
  body.connect(filter(context, 'bandpass', 1400, 0.6)).connect(gainOf(context, 0.7)).connect(swell);

  const rumble = noiseLoop(context, 'brown');
  rumble.connect(filter(context, 'lowpass', 220)).connect(gainOf(context, 0.25)).connect(output);

  const slow = context.createOscillator();
  slow.frequency.value = 0.11;
  slow.connect(gainOf(context, 0.1)).connect(swell.gain);
  slow.start();

  return { output, stop: () => [hiss, body, rumble, slow].forEach((node) => node.stop()) };
}
