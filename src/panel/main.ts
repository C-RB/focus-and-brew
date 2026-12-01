// Entry point of the side panel: loads the data and connects the app to its sources of change.
import { send } from '../platform/messages.ts';
import { onPanelTab, readPanelTab } from '../platform/panel.ts';
import { load, onDataChange } from '../platform/storage.ts';
import { createApp } from '../app/app.ts';
import { createPanelView } from './router.ts';

async function init(): Promise<void> {
  await send({ type: 'sync' });

  const root = document.getElementById('app')!;
  const app = createApp(root, await load(), createPanelView, { name: await readPanelTab() });
  onDataChange(() => void load().then(app.update));
  onPanelTab((tab) => app.go({ name: tab }));
}

void init();
