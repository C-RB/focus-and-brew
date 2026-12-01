import { remaining } from '../domain/timer.ts';
import { send } from '../platform/messages.ts';
import type { App } from '../app/app.ts';

/** Redraws the countdown and asks the worker to advance as soon as a phase runs out. */
export function startCountdown(app: App): void {
  let syncing = false;
  setInterval(() => {
    app.tick();
    const { timer } = app.data;
    if (!syncing && timer.status === 'running' && remaining(timer, Date.now()) === 0) {
      syncing = true;
      void send({ type: 'sync' }).finally(() => (syncing = false));
    }
  }, 250);
}
