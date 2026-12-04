import { activePreset } from '../domain/presets.ts';
import { useLanguage } from '../i18n/index.ts';
import { complete, type Completion } from '../domain/timer.ts';
import type { Data, Phase, Session, Settings } from '../domain/types.ts';
import { load, save } from '../platform/storage.ts';
import { syncAmbient } from './ambient.ts';
import { updateBadge } from './badge.ts';
import { notifyPhaseEnd } from './notifications.ts';
import { cancelSchedule, schedulePhaseEnd } from './scheduler.ts';
import { serial } from './serial.ts';
import { playSound } from './sound.ts';

const MAX_SESSIONS = 5000;

/** Tells the user a phase ended, in the ways enabled in the settings. */
async function announce(finished: Phase, { notifications, sound, theme, language }: Settings): Promise<void> {
  useLanguage(language);
  // The notification is muted when the chime plays, to avoid two sounds at once.
  if (notifications) await notifyPhaseEnd(finished, theme, sound);
  if (sound) await playSound(finished === 'focus' ? 'focusEnd' : 'breakEnd');
}

const append = (history: Session[], session: Session) => [...history, session].slice(-MAX_SESSIONS);

/** Adds the finished phase to its history. */
function record({ sessions, breaks }: Data, { finished, session }: Completion): Partial<Data> {
  return finished === 'focus' ? { sessions: append(sessions, session) } : { breaks: append(breaks, session) };
}

/** If the running phase is overdue, moves to the next one, records it and announces it. */
async function completeOverduePhase(data: Data): Promise<Data> {
  const result = complete(data.timer, activePreset(data), data.settings, Date.now());
  if (!result) return data;

  const patch = { timer: result.timer, ...record(data, result) };
  await save(patch);
  await announce(result.finished, data.settings);
  return { ...data, ...patch };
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
  await syncAmbient(data);
}

async function tick(): Promise<void> {
  const data = await load();
  if (data.timer.endsAt !== null && Date.now() >= data.timer.endsAt) await refresh();
  else await updateBadge(data);
}
