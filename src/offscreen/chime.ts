import type { Cue } from '../domain/types.ts';

interface Melody {
  /** Frequencies in Hz, played in order. */
  notes: number[];
  gap: number;
  length: number;
}

const MELODIES: Record<Cue, Melody> = {
  // A short rising tap that confirms the start button.
  start: { notes: [659.25, 880], gap: 0.09, length: 0.35 },
  // Focus is over: falling, relaxed.
  focusEnd: { notes: [783.99, 659.25, 523.25], gap: 0.22, length: 1.1 },
  // Break is over: rising, to get going again.
  breakEnd: { notes: [523.25, 659.25, 783.99], gap: 0.22, length: 1.1 },
};

const VOLUME = 0.16;

/** One bell-like note: quick fade in, long fade out. */
function playNote(context: BaseAudioContext, frequency: number, start: number, length: number): void {
  const oscillator = context.createOscillator();
  oscillator.type = 'sine';
  oscillator.frequency.value = frequency;

  const gain = context.createGain();
  gain.gain.setValueAtTime(0, start);
  gain.gain.linearRampToValueAtTime(VOLUME, start + 0.03);
  gain.gain.exponentialRampToValueAtTime(0.001, start + length);

  oscillator.connect(gain).connect(context.destination);
  oscillator.start(start);
  oscillator.stop(start + length);
}

export function playChime(context: BaseAudioContext, cue: Cue): void {
  const { notes, gap, length } = MELODIES[cue];
  notes.forEach((frequency, i) => playNote(context, frequency, context.currentTime + i * gap, length));
}
