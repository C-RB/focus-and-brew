import { noiseLoop } from './noiseLoop.ts';
import { filter, type Voice } from './voice.ts';

/** Deep, soft noise, like wind far away. */
export function brownVoice(context: BaseAudioContext): Voice {
  const source = noiseLoop(context, 'brown');
  // Brown noise drifts; cutting the very low end keeps it steady.
  const output = filter(context, 'highpass', 35);
  source.connect(output);
  return { output, stop: () => source.stop() };
}
