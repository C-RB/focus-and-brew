import type { AmbientId } from '../../domain/types.ts';
import { brownVoice } from './brown.ts';
import { cafeVoice } from './cafe.ts';
import { rainVoice } from './rain.ts';
import { gainOf, type Voice } from './voice.ts';

const FADE_IN_SECONDS = 2;
const FADE_OUT_SECONDS = 1.2;
/** Loudest the sound gets, when the volume is at 100. */
const MAX_LEVEL = 0.6;

const VOICES: Record<Exclude<AmbientId, 'none'>, (context: BaseAudioContext) => Voice> = {
  cafe: cafeVoice,
  rain: rainVoice,
  brown: brownVoice,
};

/** The sounds are not equally loud by nature; this makes them even at the same volume. */
const EVEN_OUT: Record<Exclude<AmbientId, 'none'>, number> = { cafe: 1.6, rain: 1.35, brown: 1 };

/** The ear hears loudness on a curve, so the slider follows a square. */
const levelOf = (volume: number) => (volume / 100) ** 2 * MAX_LEVEL;

interface Playing {
  sound: AmbientId;
  master: GainNode;
  voice: Voice;
}

export interface AmbientPlayer {
  /** Plays `sound` at `volume`; 'none' fades out. Changing sound crosses over smoothly. */
  apply(sound: AmbientId, volume: number): void;
}

/** `destination` is where the sound goes; it is the speakers unless a test wants to record it. */
export function createAmbientPlayer(context: AudioContext, destination: AudioNode = context.destination): AmbientPlayer {
  let current: Playing | null = null;

  // A soft limiter, so the loudest moments (a cup, the steam) never distort at full volume.
  const limiter = context.createDynamicsCompressor();
  limiter.threshold.value = -10;
  limiter.knee.value = 6;
  limiter.ratio.value = 12;
  limiter.attack.value = 0.003;
  limiter.release.value = 0.25;
  limiter.connect(destination);

  function start(sound: Exclude<AmbientId, 'none'>, volume: number): Playing {
    const master = context.createGain();
    master.gain.setValueAtTime(0, context.currentTime);
    master.gain.linearRampToValueAtTime(levelOf(volume), context.currentTime + FADE_IN_SECONDS);
    master.connect(limiter);
    const voice = VOICES[sound](context);
    voice.output.connect(gainOf(context, EVEN_OUT[sound])).connect(master);
    return { sound, master, voice };
  }

  function release({ master, voice }: Playing): void {
    const { gain } = master;
    gain.cancelScheduledValues(context.currentTime);
    gain.setValueAtTime(gain.value, context.currentTime);
    gain.linearRampToValueAtTime(0, context.currentTime + FADE_OUT_SECONDS);
    setTimeout(() => {
      voice.stop();
      master.disconnect();
    }, (FADE_OUT_SECONDS + 0.3) * 1000);
  }

  return {
    apply(sound, volume) {
      if (current?.sound === sound) {
        current.master.gain.setTargetAtTime(levelOf(volume), context.currentTime, 0.25);
        return;
      }
      if (current) release(current);
      current = sound === 'none' ? null : start(sound, volume);
    },
  };
}
