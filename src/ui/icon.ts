import { assetUrl } from '../platform/assets.ts';
import { h } from './dom.ts';

export function icon(name: string, size: number): HTMLSpanElement {
  const span = h('span', { className: 'icon', attrs: { 'aria-hidden': 'true' } });
  span.style.width = span.style.height = `${size}px`;
  span.style.setProperty('--src', `url("${assetUrl(`assets/${name}.svg`)}")`);
  return span;
}

/** Button that shows only an icon; the label is for tooltips and screen readers. */
export function iconButton(name: string, size: number, label: string, className: string, onclick: () => void) {
  return h('button', { type: 'button', className, onclick, title: label, attrs: { 'aria-label': label } }, icon(name, size));
}

/** Button with a text label and an optional leading icon. */
export function textButton(label: string, iconName: string | null, className: string, onclick: () => void) {
  return h('button', { type: 'button', className, onclick }, iconName && icon(iconName, 14), label);
}
