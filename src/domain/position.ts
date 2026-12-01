import type { PlayerPosition } from './types.ts';

/** Space always left between the player and the edge of the window. */
const GAP = 8;

interface Size {
  width: number;
  height: number;
}

const clamp = (value: number, max: number) => Math.max(0, Math.min(value, max));

const free = (windowSide: number, side: number) => Math.max(0, windowSide - side - 2 * GAP);

/** Saved as a share of the free space, so "top centre" stays top centre in any window size. */
export function toPosition(left: number, top: number, box: Size, view: Size): PlayerPosition {
  const share = (point: number, space: number) => (space === 0 ? 0 : clamp(point - GAP, space) / space);
  return { x: share(left, free(view.width, box.width)), y: share(top, free(view.height, box.height)) };
}

export function toPixels({ x, y }: PlayerPosition, box: Size, view: Size): { left: number; top: number } {
  return { left: GAP + x * free(view.width, box.width), top: GAP + y * free(view.height, box.height) };
}
