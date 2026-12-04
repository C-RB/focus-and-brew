import { noiseSamples, type NoiseKind } from './noise.ts';

const SECONDS = 8;

const buffers = new Map<NoiseKind, AudioBuffer>();

function bufferOf(context: BaseAudioContext, kind: NoiseKind): AudioBuffer {
  const known = buffers.get(kind);
  if (known) return known;
  const samples = noiseSamples(kind, context.sampleRate, SECONDS);
  const buffer = context.createBuffer(1, samples.length, context.sampleRate);
  buffer.copyToChannel(samples, 0);
  buffers.set(kind, buffer);
  return buffer;
}

/** A started noise source. Each starts at a different point, so layers never match. */
export function noiseLoop(context: BaseAudioContext, kind: NoiseKind): AudioBufferSourceNode {
  const source = context.createBufferSource();
  source.buffer = bufferOf(context, kind);
  source.loop = true;
  source.start(0, Math.random() * SECONDS);
  return source;
}
