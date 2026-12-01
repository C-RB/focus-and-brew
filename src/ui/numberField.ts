import { h } from './dom.ts';

const ARROW_STEPS: Record<string, number> = { ArrowUp: 1, ArrowDown: -1 };

export interface NumberFieldOptions {
  label: string;
  value: number;
  min: number;
  max: number;
  onChange: (value: number) => void;
}

export interface NumberField {
  input: HTMLInputElement;
  value(): number;
  /** Moves to the given number, kept within the limits. */
  set(next: number): void;
  /** Adds to whatever is typed; an empty field keeps the previous number. */
  step(delta: number): void;
}

/** A text field that only holds a number between `min` and `max`. Arrow keys change it. */
export function numberField({ label, value, min, max, onChange }: NumberFieldOptions): NumberField {
  let current = value;
  const input = h('input', {
    type: 'text',
    inputMode: 'numeric',
    maxLength: String(max).length,
    value: String(value),
    attrs: { 'aria-label': label },
  });

  const set = (next: number) => {
    current = Math.min(max, Math.max(min, next));
    input.value = String(current);
    onChange(current);
  };
  const step = (delta: number) => set((Number(input.value) || current) + delta);

  // Clicking selects everything, so typing replaces the number.
  input.onfocus = input.onclick = () => input.select();
  input.oninput = () => (input.value = input.value.replace(/\D/g, ''));
  input.onchange = () => step(0);
  input.onkeydown = (event) => {
    const delta = ARROW_STEPS[event.key];
    if (delta === undefined) return;
    event.preventDefault();
    step(delta);
  };

  return { input, value: () => current, set, step };
}
