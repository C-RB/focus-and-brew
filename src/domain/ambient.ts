import type { AmbientId, Data } from './types.ts';

export interface AmbientPlan {
  sound: AmbientId;
  volume: number;
}

/** The sound is only for studying: it plays while a focus session runs, and stops the rest of the time. */
export function ambientPlan({ settings, timer }: Data): AmbientPlan {
  const studying = timer.phase === 'focus' && timer.status === 'running';
  return { sound: studying ? settings.ambient : 'none', volume: settings.ambientVolume };
}
