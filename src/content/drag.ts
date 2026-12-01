import { toPixels, toPosition } from '../domain/position.ts';
import type { PlayerPosition } from '../domain/types.ts';

const viewport = () => ({ width: document.documentElement.clientWidth, height: window.innerHeight });

function moveTo(box: HTMLElement, left: number, top: number): void {
  Object.assign(box.style, { left: `${left}px`, top: `${top}px`, right: 'auto', bottom: 'auto' });
}

/** Puts the box where the user left it; without a saved position the stylesheet decides. */
export function place(box: HTMLElement, position: PlayerPosition | null): void {
  if (!position) return;
  const { left, top } = toPixels(position, box.getBoundingClientRect(), viewport());
  moveTo(box, left, top);
}

/** Lets the box be dragged by any part that is not a button. */
export function makeDraggable(box: HTMLElement, onDrop: (position: PlayerPosition) => void): void {
  box.onpointerdown = (start) => {
    if (start.button !== 0 || (start.target as Element).closest('button')) return;
    start.preventDefault();
    const from = box.getBoundingClientRect();
    let dropped: PlayerPosition | null = null;

    box.setPointerCapture(start.pointerId);
    box.onpointermove = (event) => {
      const left = from.left + event.clientX - start.clientX;
      const top = from.top + event.clientY - start.clientY;
      dropped = toPosition(left, top, from, viewport());
      place(box, dropped);
    };
    box.onlostpointercapture = () => {
      box.onpointermove = box.onlostpointercapture = null;
      if (dropped) onDrop(dropped);
    };
  };
}
