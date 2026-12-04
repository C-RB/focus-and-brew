import { activePreset, DEFAULT_PRESET, removePreset, upsertPreset } from '../domain/presets.ts';
import * as timer from '../domain/timer.ts';
import type { Data, Preset, TimerState } from '../domain/types.ts';
import type { Message, TimerCommand } from '../platform/messages.ts';
import { load, save } from '../platform/storage.ts';
import { refresh } from './lifecycle.ts';
import { dismissPhaseEnd } from './notifications.ts';
import { playSound } from './sound.ts';

const TRANSITIONS: Record<TimerCommand, (state: TimerState, preset: Preset, now: number) => TimerState> = {
  start: (state, _preset, now) => timer.start(state, now),
  pause: (state, _preset, now) => timer.pause(state, now),
  reset: (state, preset) => timer.reset(state, preset),
  skip: timer.skip,
  startBreak: timer.startBreak,
  skipBreak: timer.skipBreak,
  restartCycle: (_state, preset) => timer.restartCycle(preset),
};

/** The start button has a sound; resuming a pause does not. */
async function confirmStart({ timer, settings }: Data, command: TimerCommand): Promise<void> {
  if (command === 'start' && timer.status === 'idle' && settings.sound) await playSound('start');
}

async function runTimerCommand(data: Data, command: TimerCommand): Promise<void> {
  await save({ timer: TRANSITIONS[command](data.timer, activePreset(data), Date.now()) });
  // Acting on the timer makes the last notice out of date.
  await dismissPhaseEnd();
  await confirmStart(data, command);
}

async function selectPreset(data: Data, id: string): Promise<void> {
  if (id === data.presetId) return;
  const preset = activePreset({ ...data, presetId: id });
  await save({ presetId: preset.id, timer: timer.idle(preset) });
}

/** Editing the timer in use restarts it with the new durations. */
function savePreset(data: Data, preset: Preset): Promise<void> {
  const customPresets = upsertPreset(data.customPresets, preset);
  return save(preset.id === data.presetId ? { customPresets, timer: timer.idle(preset) } : { customPresets });
}

/** Deleting the timer in use falls back to the default one. */
function deletePreset(data: Data, id: string): Promise<void> {
  const customPresets = removePreset(data.customPresets, id);
  return save(
    id === data.presetId
      ? { customPresets, presetId: DEFAULT_PRESET.id, timer: timer.idle(DEFAULT_PRESET) }
      : { customPresets },
  );
}

async function expandPlayer(): Promise<void> {
  await save({ minimized: false });
  // Fails when no browser window is focused; the toolbar icon still works.
  await chrome.action.openPopup().catch(() => undefined);
}

function apply(data: Data, message: Exclude<Message, { type: 'expand' | 'showTimer' | 'previewAmbient' }>): Promise<void> {
  switch (message.type) {
    case 'sync':
      return Promise.resolve();
    case 'restore':
      return save({ timer: message.timer });
    case 'selectPreset':
      return selectPreset(data, message.id);
    case 'savePreset':
      return savePreset(data, message.preset);
    case 'deletePreset':
      return deletePreset(data, message.id);
    default:
      return runTimerCommand(data, message.type);
  }
}

export async function handleMessage(message: Exclude<Message, { type: 'showTimer' | 'previewAmbient' }>): Promise<void> {
  if (message.type === 'expand') return expandPlayer();
  // Refresh first so the command acts on an up-to-date timer, and after to reschedule.
  await refresh();
  await apply(await load(), message);
  await refresh();
}
