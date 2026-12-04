import type { Data, TimerState } from '../domain/types.ts';
import { text } from '../i18n/index.ts';
import { send } from '../platform/messages.ts';
import { minimizeToPage } from './minimize.ts';
import { offerUndo } from './undo.ts';

async function start({ timer, settings }: Data): Promise<void> {
  await send({ type: 'start' });
  // Resuming a pause leaves the popup where it is.
  if (timer.status === 'idle' && settings.openMinimized) await minimizeToPage();
}

/** The main button: start, pause or continue. */
export function toggleTimer(data: Data): void {
  if (data.timer.status === 'running') void send({ type: 'pause' });
  else void start(data);
}

/** Runs a command that loses progress and offers to take it back. */
async function undoable(type: 'reset' | 'skip' | 'restartCycle', previous: TimerState, message: string): Promise<void> {
  await send({ type });
  offerUndo(message, () => void send({ type: 'restore', timer: previous }));
}

export const resetTimer = ({ timer }: Data) => void undoable('reset', timer, text().timer.wasReset);

export const restartCycle = ({ timer }: Data) => void undoable('restartCycle', timer, text().timer.cycleRestarted);

export const skipPhase = ({ timer }: Data) =>
  void undoable('skip', timer, text().timer.wasSkipped);
