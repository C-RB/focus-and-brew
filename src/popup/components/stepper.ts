import { h } from '../../ui/dom.ts';
import { iconButton } from '../../ui/icon.ts';

export interface StepperOptions {
  label: string;
  value: number;
  max: number;
  unit?: string;
  onChange: (value: number) => void;
}

/** A labelled number between 1 and `max`, with minus and plus buttons. */
export function stepper({ label, value, max, unit, onChange }: StepperOptions): HTMLElement {
  let current = value;
  const output = h('strong', {}, String(current));
  const step = (delta: number) => () => {
    current = Math.min(max, Math.max(1, current + delta));
    output.textContent = String(current);
    onChange(current);
  };

  return h(
    'div',
    { className: 'row stepper' },
    h('span', { className: 'grow' }, label),
    iconButton('minus', 14, `Reducir ${label.toLowerCase()}`, 'step', step(-1)),
    h('span', { className: 'value', attrs: { 'aria-live': 'polite' } }, output, unit && h('small', {}, unit)),
    iconButton('plus', 14, `Aumentar ${label.toLowerCase()}`, 'step', step(1)),
  );
}
