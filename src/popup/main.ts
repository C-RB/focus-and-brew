// Entry point of the popup: loads the data and connects the app to its sources of change.
import { send } from '../platform/messages.ts';
import { load, onDataChange, save } from '../platform/storage.ts';
import { createApp, type CreateView } from '../app/app.ts';
import { startCountdown } from './countdown.ts';
import { findPanelTarget, showInPanel } from './panelLink.ts';
import { timerView } from './views/timer.ts';
import { welcomeView } from './views/welcome.ts';
import { listenForShortcuts } from './shortcuts.ts';

/** Until the language is chosen, the welcome screen comes first. */
const popupView: CreateView = (context) => (context.data.settings.language === null ? welcomeView(context) : timerView(context));

async function init(): Promise<void> {
  // Opening the popup brings the player back from the page.
  await save({ minimized: false });
  await send({ type: 'sync' });

  await findPanelTarget();

  // The popup only shows the timer; everything else lives in the side panel.
  const app = createApp(document.getElementById('app')!, await load(), popupView);
  onDataChange(() => void load().then(app.update));
  startCountdown(app);
  listenForShortcuts(() => app.data);
}

void init();
