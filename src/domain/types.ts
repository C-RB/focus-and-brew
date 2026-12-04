export type Phase = 'focus' | 'break';

/** The moments that have a sound. */
export type Cue = 'start' | 'focusEnd' | 'breakEnd';

/** `done` = a focus session ended and the user has not chosen what comes next. */
export type Status = 'idle' | 'running' | 'paused' | 'done';

export type Coffee = 'filter' | 'mug' | 'espresso' | 'takeaway';

export interface Preset {
  id: string;
  name: string;
  focus: number;
  shortBreak: number;
  longBreak: number;
  rounds: number;
  custom: boolean;
  /** Missing in timers saved before coffees existed. */
  coffee?: Coffee;
}

/** The languages the app is written in. */
export type Language = 'es' | 'en';

export type ThemeId = 'wine' | 'navy' | 'green' | 'plum';

/** Background sound while studying. */
export type AmbientId = 'none' | 'cafe' | 'rain' | 'brown';

export interface Settings {
  autoStartBreaks: boolean;
  autoStartFocus: boolean;
  notifications: boolean;
  sound: boolean;
  badge: boolean;
  openMinimized: boolean;
  /** Focus sessions the user wants to finish each day. */
  dailyGoal: number;
  theme: ThemeId;
  /** Null until the user chooses on the welcome screen. */
  language: Language | null;
  ambient: AmbientId;
  /** 1 to 100. */
  ambientVolume: number;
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

/** Where the mini player was dropped: 0–1 across and down the free space of the window. */
export interface PlayerPosition {
  x: number;
  y: number;
}

export interface Data {
  settings: Settings;
  customPresets: Preset[];
  presetId: string;
  timer: TimerState;
  sessions: Session[];
  /** Finished breaks; skipped ones are not recorded. */
  breaks: Session[];
  minimized: boolean;
  /** Null until the mini player is moved from its corner. */
  playerPosition: PlayerPosition | null;
}
