import { activePreset } from '../domain/presets.ts';
import { complete } from '../domain/timer.ts';
import type { Data, Phase, Settings } from '../domain/types.ts';
import { load, save } from '../platform/storage.ts';
import { updateBadge } from './badge.ts';
import { notifyPhaseEnd } from './notifications.ts';
import { cancelSchedule, schedulePhaseEnd } from './scheduler.ts';
import { serial } from './serial.ts';
import { playSound } from './sound.ts';

const MAX_SESSIONS = 5000;

/** Tells the user a phase ended, in the ways enabled in the settings. */
async function announce(finished: Phase, { notifications, sound, theme }: Settings): Promise<void> {
  // The notification is muted when the chime plays, to avoid two sounds at once.
  if (notifications) await notifyPhaseEnd(finished, theme, sound);
  if (sound) await playSound(finished === 'focus' ? 'focusEnd' : 'breakEnd');
}

/** If the running phase is overdue, moves to the next one, records it and announces it. */
async function completeOverduePhase(data: Data): Promise<Data> {
  const result = complete(data.timer, activePreset(data), data.settings, Date.now());
  if (!result) return data;

  const sessions = result.session ? [...data.sessions, result.session].slice(-MAX_SESSIONS) : data.sessions;
  await save({ timer: result.timer, sessions });
  await announce(result.finished, data.settings);
  return { ...data, timer: result.timer, sessions };
}

async function syncSchedule({ timer }: Data): Promise<void> {
  if (timer.endsAt === null) await cancelSchedule();
  else await schedulePhaseEnd(timer.endsAt, () => void serial(tick));
}

/** Brings the stored timer, the alarm and the badge up to date. */
export async function refresh(): Promise<void> {
  const data = await completeOverduePhase(await load());
  await syncSchedule(data);
  await updateBadge(data);
}

async function tick(): Promise<void> {
  const data = await load();
  if (data.timer.endsAt !== null && Date.now() >= data.timer.endsAt) await refresh();
  else await updateBadge(data);
}
