import { save } from '../platform/storage.ts';

/** Moves the timer to the floating player on the page. */
export async function minimizeToPage(): Promise<void> {
  await save({ minimized: true });
  window.close();
}
