import { text } from '../../i18n/index.ts';
import { h } from '../../ui/dom.ts';
import { icon } from '../../ui/icon.ts';

const CHOICES = 6;

/** Tap a cup to choose how many rounds. Timers saved with more keep their extra cups. */
export function roundPicker(value: number, onChange: (rounds: number) => void): HTMLElement {
  const figure = h('b', {}, String(value));
  const options = Array.from({ length: Math.max(CHOICES, value) }, (_, index) => {
    const rounds = index + 1;
    const button = h('button', { type: 'button', attrs: { 'aria-label': text().edit.roundsAria(rounds) } }, icon('cup', 22), h('span', {}, String(rounds)));
    button.onclick = () => select(rounds);
    return button;
  });
  const paint = (rounds: number) => {
    figure.textContent = String(rounds);
    options.forEach((option, index) => {
      option.classList.toggle('on', index < rounds);
      option.setAttribute('aria-pressed', String(index === rounds - 1));
    });
  };
  const select = (rounds: number) => {
    paint(rounds);
    onChange(rounds);
  };
  paint(value);

  return h(
    'div',
    { className: 'slider-row' },
    h(
      'div',
      { className: 'slider-head' },
      h('span', { className: 'badge' }, icon('reset', 16)),
      h('span', { className: 'slider-text' }, h('strong', {}, text().edit.rounds), h('small', {}, text().edit.roundsHint)),
      h('span', { className: 'figure' }, figure),
    ),
    h('div', { className: 'round-picker' }, ...options),
  );
}
