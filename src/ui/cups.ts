import { h } from './dom.ts';
import { icon } from './icon.ts';

/** A row of `total` cups with the first `filled` ones brewed. */
export function cups(filled: number, total: number, size: number): HTMLElement {
  const row = Array.from({ length: total }, (_, index) => {
    const cup = icon('cup', size);
    cup.classList.toggle('pending', index >= filled);
    return cup;
  });
  return h('div', { className: 'cup-row' }, ...row);
}
