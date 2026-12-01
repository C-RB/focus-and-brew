import type { Data } from '../domain/types.ts';
import { resetTimer, skipPhase, toggleTimer } from './timerActions.ts';

const SHORTCUTS: Record<string, (data: Data) => void> = {
  ' ': toggleTimer,
  r: resetTimer,
  s: skipPhase,
};

/** Text fields keep every key; a focused button keeps Space. */
function belongsToControl(target: EventTarget | null, key: string): boolean {
  return target instanceof HTMLInputElement || (key === ' ' && target instanceof HTMLButtonElement);
}

/** Space, R and S work on the timer screen, while there is a session to act on. */
export function listenForShortcuts(read: () => Data): void {
  document.addEventListener('keydown', (event) => {
    const action = SHORTCUTS[event.key.toLowerCase()];
    if (!action || event.repeat || event.ctrlKey || event.metaKey || event.altKey || belongsToControl(event.target, event.key)) return;
    if (!document.querySelector('.timer') || read().timer.status === 'done') return;
    event.preventDefault();
    action(read());
  });
}
