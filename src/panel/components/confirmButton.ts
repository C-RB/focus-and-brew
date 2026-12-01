import { h } from '../../ui/dom.ts';

export interface ConfirmButtonOptions {
  label: string;
  confirmLabel: string;
  className: string;
  onConfirm: () => void;
}

/** Needs two clicks, so nothing is destroyed by accident. Leaving the button disarms it. */
export function confirmButton({ label, confirmLabel, className, onConfirm }: ConfirmButtonOptions): HTMLElement {
  let armed = false;
  const arm = (value: boolean) => {
    armed = value;
    button.textContent = value ? confirmLabel : label;
  };
  const button = h('button', {
    type: 'button',
    className,
    onclick: () => (armed ? onConfirm() : arm(true)),
    onblur: () => arm(false),
  }, label);
  return button;
}
