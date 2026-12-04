import { text } from '../i18n/index.ts';
import { h } from '../ui/dom.ts';

const VISIBLE_MS = 5000;

let current: HTMLElement | null = null;

/** A notice with "Deshacer". It lives outside the app root, so redraws do not remove it. */
export function offerUndo(message: string, undo: () => void): void {
  current?.remove();
  const button = h('button', { type: 'button' }, text().common.undo);
  const toast = h('div', { className: 'toast', attrs: { role: 'status' } }, h('span', {}, message), button);
  button.onclick = () => {
    toast.remove();
    undo();
  };
  document.body.append(toast);
  current = toast;
  setTimeout(() => toast.remove(), VISIBLE_MS);
}
