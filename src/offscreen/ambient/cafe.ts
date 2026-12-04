import { assetUrl } from '../../platform/assets.ts';
import { gainOf, type Voice } from './voice.ts';

/**
 * A real recording of a busy room (public domain, see the README), softened and cut so it loops
 * with no seam. It is decoded once and kept.
 */
const RECORDING = 'audio/cafeteria.ogg';

let decoded: Promise<AudioBuffer> | undefined;

function recording(context: BaseAudioContext): Promise<AudioBuffer> {
  decoded ??= fetch(assetUrl(RECORDING))
    .then((response) => response.arrayBuffer())
    .then((bytes) => context.decodeAudioData(bytes));
  // A failed load must not be remembered, or the sound would stay silent until a restart.
  decoded.catch(() => (decoded = undefined));
  return decoded;
}

/** A café. The sound comes in as soon as the recording is ready, which the fade-in hides. */
export function cafeVoice(context: BaseAudioContext): Voice {
  const output = gainOf(context, 1);
  let source: AudioBufferSourceNode | undefined;
  let stopped = false;

  void recording(context).then((buffer) => {
    if (stopped) return;
    source = context.createBufferSource();
    source.buffer = buffer;
    source.loop = true;
    // Each time it starts somewhere else, so it never sounds like the same minute again.
    source.start(0, Math.random() * buffer.duration);
    source.connect(output);
  });

  return {
    output,
    stop() {
      stopped = true;
      source?.stop();
    },
  };
}
