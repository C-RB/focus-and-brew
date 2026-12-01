import { assetUrl } from '../platform/assets.ts';
import { onDrawerClose } from '../platform/drawer.ts';
import { h } from '../ui/dom.ts';
import styles from './drawer.css';

const WIDTH = 'min(400px, 100vw)';

/** The page makes room for the drawer instead of being covered by it. */
function makeRoom(): () => void {
  const { style } = document.documentElement;
  const previous = style.getPropertyValue('margin-right');
  const priority = style.getPropertyPriority('margin-right');
  style.setProperty('margin-right', WIDTH, 'important');
  return () => style.setProperty('margin-right', previous, priority);
}

function createDrawer(close: () => void): HTMLElement {
  const frame = h('iframe', { src: assetUrl('sidepanel.html'), title: 'Focus & Brew' });
  onDrawerClose(frame, close);
  const host = h('div');
  host.style.setProperty('--width', WIDTH);
  host.attachShadow({ mode: 'open' }).append(h('style', {}, styles), frame);
  return host;
}

let closeCurrent: (() => void) | null = null;

function closeDrawer(): void {
  closeCurrent?.();
}

export function openDrawer(): void {
  if (closeCurrent) return;
  const element = createDrawer(closeDrawer);
  document.documentElement.append(element);
  const giveRoomBack = makeRoom();
  closeCurrent = () => {
    element.remove();
    giveRoomBack();
    closeCurrent = null;
  };
}
