import { send } from '../../platform/messages.ts';
import { switchToTimer } from '../../platform/panel.ts';

/** Makes the timer the active one, closes the side panel and shows its countdown. */
export async function useTimer(id: string): Promise<void> {
  await send({ type: 'selectPreset', id });
  switchToTimer();
}
