import type { Phase, Preset, Session, TimerState } from './types.ts';

const MINUTE = 60_000;

export function durationMs(preset: Preset, phase: Phase, round: number): number {
  if (phase === 'focus') return preset.focus * MINUTE;
  // The long break comes after the last round.
  return (round >= preset.rounds ? preset.longBreak : preset.shortBreak) * MINUTE;
}

export function nextRound(preset: Preset, round: number): number {
  return round >= preset.rounds ? 1 : round + 1;
}

export function remaining(timer: TimerState, now: number): number {
  return timer.endsAt === null ? timer.remainingMs : Math.max(0, timer.endsAt - now);
}

export function idle(preset: Preset, phase: Phase = 'focus', round = 1): TimerState {
  return { phase, round, status: 'idle', remainingMs: durationMs(preset, phase, round), endsAt: null };
}

function running(preset: Preset, phase: Phase, round: number, now: number): TimerState {
  const ms = durationMs(preset, phase, round);
  return { phase, round, status: 'running', remainingMs: ms, endsAt: now + ms };
}

/** Back to the first session of the cycle, stopped. */
export function restartCycle(preset: Preset): TimerState {
  return idle(preset);
}

export function start(timer: TimerState, now: number): TimerState {
  if (timer.status !== 'idle' && timer.status !== 'paused') return timer;
  return { ...timer, status: 'running', endsAt: now + timer.remainingMs };
}

export function pause(timer: TimerState, now: number): TimerState {
  if (timer.status !== 'running') return timer;
  return { ...timer, status: 'paused', remainingMs: remaining(timer, now), endsAt: null };
}

export function reset(timer: TimerState, preset: Preset): TimerState {
  return idle(preset, timer.phase, timer.round);
}

/** Jumps to the next phase and starts it. A skipped focus is not recorded. */
export function skip(timer: TimerState, preset: Preset, now: number): TimerState {
  return timer.phase === 'focus'
    ? running(preset, 'break', timer.round, now)
    : running(preset, 'focus', nextRound(preset, timer.round), now);
}

export function startBreak(timer: TimerState, preset: Preset, now: number): TimerState {
  return timer.status === 'done' ? running(preset, 'break', timer.round, now) : timer;
}

export function skipBreak(timer: TimerState, preset: Preset, now: number): TimerState {
  return timer.status === 'done' ? running(preset, 'focus', nextRound(preset, timer.round), now) : timer;
}

export interface Completion {
  timer: TimerState;
  finished: Phase;
  /** The finished phase, to be added to the history. */
  session: Session;
}

/** Returns null while the running phase still has time left. */
export function complete(
  timer: TimerState,
  preset: Preset,
  auto: { autoStartBreaks: boolean; autoStartFocus: boolean },
  now: number,
): Completion | null {
  if (timer.status !== 'running' || timer.endsAt === null || now < timer.endsAt) return null;

  if (timer.phase === 'focus') {
    return {
      finished: 'focus',
      session: { at: timer.endsAt, minutes: preset.focus },
      timer: auto.autoStartBreaks
        ? running(preset, 'break', timer.round, now)
        : { ...timer, status: 'done', remainingMs: 0, endsAt: null },
    };
  }
  const round = nextRound(preset, timer.round);
  return {
    finished: 'break',
    session: { at: timer.endsAt, minutes: durationMs(preset, 'break', timer.round) / MINUTE },
    timer: auto.autoStartFocus ? running(preset, 'focus', round, now) : idle(preset, 'focus', round),
  };
}
