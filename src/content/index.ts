// Entry point of the content script: only wires events to the mini player and the drawer.
import { onDrawerRequest } from '../platform/drawer.ts';
import { load, onDataChange } from '../platform/storage.ts';
import { openDrawer } from './drawer.ts';
import { keepPlayerInside, showPlayer } from './playerController.ts';

const refresh = async () => showPlayer(await load());

onDataChange(() => void refresh(), ['minimized', 'timer', 'settings', 'playerPosition']);
window.addEventListener('resize', keepPlayerInside);
onDrawerRequest(({ type }) => {
  if (type === 'drawer:open') openDrawer();
});
void refresh();
