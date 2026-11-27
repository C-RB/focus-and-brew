// Entry point of the popup: loads the data and connects the app to its sources of change.
import { send } from '../platform/messages.ts';
import { load, onDataChange, save } from '../platform/storage.ts';
import { createApp } from './app.ts';
import { startCountdown } from './countdown.ts';

async function init(): Promise<void> {
  // Opening the popup brings the player back from the page.
  await save({ minimized: false });
  await send({ type: 'sync' });

  const app = createApp(document.getElementById('app')!, await load());
  onDataChange(() => void load().then(app.update));
  startCountdown(app);
}

void init();
