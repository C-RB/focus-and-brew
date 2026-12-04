import { allPresets } from '../../domain/presets.ts';
import { text } from '../../i18n/index.ts';
import { h } from '../../ui/dom.ts';
import { iconButton } from '../../ui/icon.ts';
import { screen } from '../components/screen.ts';
import type { Context, View } from '../../app/context.ts';
import { presetCard } from './presetCard.ts';

/** Only a "+"; the label is for the tooltip and screen readers. */
function createButton(context: Context): HTMLElement {
  return iconButton('plus', 20, text().presets.create, 'create', () => context.go({ name: 'edit', id: null }));
}

export function timersView(context: Context): View {
  const cards = allPresets(context.data).map((preset) => presetCard(context, preset));
  return {
    element: screen([
      h('div', { className: 'preset-grid' }, ...cards),
      createButton(context),
    ]),
  };
}
