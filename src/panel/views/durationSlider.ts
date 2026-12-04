import { text } from '../../i18n/index.ts';
import { h } from '../../ui/dom.ts';
import { icon } from '../../ui/icon.ts';
import { numberField } from '../../ui/numberField.ts';

export interface SliderOptions {
  label: string;
  hint: string;
  iconName: string;
  min: number;
  max: number;
  value: number;
  onChange: (value: number) => void;
}

/** A slider whose figure can also be typed. */
export function durationSlider({ label, hint, iconName, min, max, value, onChange }: SliderOptions): HTMLElement {
  const slider = h('input', { type: 'range', min: String(min), max: String(max), attrs: { 'aria-label': label } });

  const show = (current: number) => {
    slider.value = String(current);
    const fraction = Math.min(1, Math.max(0, (current - min) / (max - min)));
    slider.style.setProperty('--fill', `${fraction * 100}%`);
  };
  const figure = numberField({
    label: text().edit.inMinutes(label),
    value,
    min,
    max,
    onChange: (current) => {
      show(current);
      onChange(current);
    },
  });
  slider.oninput = () => figure.set(Number(slider.value));
  show(value);

  return h(
    'div',
    { className: 'slider-row' },
    h(
      'div',
      { className: 'slider-head' },
      h('span', { className: 'badge' }, icon(iconName, 20)),
      h('span', { className: 'slider-text' }, h('strong', {}, label), h('small', {}, hint)),
      h('label', { className: 'figure' }, figure.input, 'min'),
    ),
    slider,
    h('div', { className: 'limits' }, h('small', {}, `${min} min`), h('small', {}, `${max} min`)),
  );
}
