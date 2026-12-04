import type { Coffee, Preset } from '../../domain/types.ts';
import { text } from '../../i18n/index.ts';
import { COFFEES } from '../../ui/coffee.ts';
import { h } from '../../ui/dom.ts';
import { icon } from '../../ui/icon.ts';

const MAX_NAME = 20;

function nameInput(draft: Preset): HTMLElement {
  const counter = h('small', {});
  const input = h('input', { type: 'text', value: draft.name, maxLength: MAX_NAME, placeholder: text().edit.defaultName });
  const count = () => (counter.textContent = `${input.value.length}/${MAX_NAME}`);
  input.oninput = () => {
    draft.name = input.value;
    count();
  };
  count();
  return h('label', { className: 'name-field' }, h('span', { className: 'card-label' }, text().edit.name), h('div', {}, input, counter));
}

function coffeeOption(draft: Preset, coffee: Coffee): HTMLElement {
  const { icon: iconName } = COFFEES[coffee];
  const input = h('input', {
    type: 'radio',
    name: 'coffee',
    checked: (draft.coffee ?? 'filter') === coffee,
    onchange: () => (draft.coffee = coffee),
  });
  return h('label', {}, input, icon(iconName, 30), h('span', {}, text().coffee[coffee].short));
}

/** Name and coffee of the timer. */
export function identityCard(draft: Preset): HTMLElement {
  const options = (Object.keys(COFFEES) as Coffee[]).map((coffee) => coffeeOption(draft, coffee));
  return h(
    'div',
    { className: 'card panel' },
    nameInput(draft),
    h('span', { className: 'card-label' }, text().edit.yourCoffee),
    h('div', { className: 'coffee-picker', attrs: { role: 'radiogroup', 'aria-label': text().edit.yourCoffee } }, ...options),
  );
}
