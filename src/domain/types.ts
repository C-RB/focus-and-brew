export type Phase = 'focus' | 'break';

/** The moments that have a sound. */
export type Cue = 'start' | 'focusEnd' | 'breakEnd';

/** `done` = a focus session ended and the user has not chosen what comes next. */
export type Status = 'idle' | 'running' | 'paused' | 'done';

export interface Preset {
  id: string;
  name: string;
  focus: number;
  shortBreak: number;
  longBreak: number;
  rounds: number;
  custom: boolean;
}

export type ThemeId = 'wine' | 'navy' | 'green' | 'plum';

export interface Settings {
  autoStartBreaks: boolean;
  autoStartFocus: boolean;
  notifications: boolean;
  sound: boolean;
  badge: boolean;
  openMinimized: boolean;
  theme: ThemeId;
}

export interface TimerState {
  phase: Phase;
  status: Status;
  /** 1-based. */
  round: number;
  /** Time left when not running. */
  remainingMs: number;
  /** Timestamp at which a running phase ends. */
  endsAt: number | null;
}

export interface Session {
  at: number;
  minutes: number;
}

export interface Data {
  settings: Settings;
  customPresets: Preset[];
  presetId: string;
  timer: TimerState;
  sessions: Session[];
  minimized: boolean;
}
