import { text } from '../../i18n/index.ts';
import { h } from '../../ui/dom.ts';
import { iconButton } from '../../ui/icon.ts';
import { numberField } from '../../ui/numberField.ts';

export interface StepperOptions {
  label: string;
  value: number;
  max: number;
  onChange: (value: number) => void;
}

/** A number between 1 and `max`, with minus and plus buttons around it. */
export function stepper({ label, value, max, onChange }: StepperOptions): HTMLElement {
  const minus = iconButton('minus', 14, text().edit.decrease(label), 'step', () => field.step(-1));
  const plus = iconButton('plus', 14, text().edit.increase(label), 'step', () => field.step(1));
  const limit = (current: number) => {
    minus.disabled = current <= 1;
    plus.disabled = current >= max;
  };
  const field = numberField({
    label,
    value,
    min: 1,
    max,
    onChange: (current) => {
      limit(current);
      onChange(current);
    },
  });
  limit(value);

  return h('div', { className: 'control' }, minus, h('label', { className: 'value' }, field.input), plus);
}
