export type NoiseKind = 'white' | 'pink' | 'brown';

/** The tail is blended into the head so the buffer loops without a click. */
const LOOP_FADE_SECONDS = 0.5;

type Random = () => number;

/** One sample at a time; the filters keep their state between calls. */
function generator(kind: NoiseKind, random: Random): () => number {
  const white = () => random() * 2 - 1;
  if (kind === 'white') return white;

  if (kind === 'brown') {
    let last = 0;
    return () => {
      last = (last + 0.02 * white()) / 1.02;
      return last * 3.5;
    };
  }

  // Paul Kellet's pink noise filter.
  let [b0, b1, b2, b3, b4, b5, b6] = [0, 0, 0, 0, 0, 0, 0];
  return () => {
    const input = white();
    b0 = 0.99886 * b0 + input * 0.0555179;
    b1 = 0.99332 * b1 + input * 0.0750759;
    b2 = 0.969 * b2 + input * 0.153852;
    b3 = 0.8665 * b3 + input * 0.3104856;
    b4 = 0.55 * b4 + input * 0.5329522;
    b5 = -0.7616 * b5 - input * 0.016898;
    const sample = (b0 + b1 + b2 + b3 + b4 + b5 + b6 + input * 0.5362) * 0.11;
    b6 = input * 0.115926;
    return sample;
  };
}

/** Noise that can be played in a loop with no audible seam. */
export function noiseSamples(kind: NoiseKind, sampleRate: number, seconds: number, random: Random = Math.random): Float32Array<ArrayBuffer> {
  const length = Math.round(sampleRate * seconds);
  const fade = Math.round(sampleRate * LOOP_FADE_SECONDS);
  const next = generator(kind, random);
  const data = Float32Array.from({ length: length + fade }, next);

  for (let i = 0; i < fade; i++) {
    const t = (i / fade) * (Math.PI / 2);
    data[i] = data[i]! * Math.sin(t) + data[length + i]! * Math.cos(t);
  }
  return data.slice(0, length);
}
