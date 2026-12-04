import type { Settings, ThemeId } from '../../domain/types.ts';
import { text } from '../../i18n/index.ts';
import { h } from '../../ui/dom.ts';
import { THEMES } from '../../ui/theme.ts';
import type { Update } from './settingsToggles.ts';

function swatch(theme: ThemeId, checked: boolean, onSelect: () => void): HTMLElement {
  const input = h('input', {
    type: 'radio',
    name: 'theme',
    className: 'swatch',
    checked,
    onchange: onSelect,
    title: text().theme[theme],
    attrs: { 'aria-label': text().theme[theme] },
  });
  input.style.setProperty('--swatch', THEMES[theme]);
  return input;
}

export function themeCard(settings: Settings, update: Update): HTMLElement {
  const swatches = (Object.keys(THEMES) as ThemeId[]).map((theme) =>
    swatch(theme, settings.theme === theme, () => update({ theme })),
  );
  return h(
    'div',
    { className: 'card settings-card' },
    h('div', { className: 'swatches' }, h('h2', { className: 'grow' }, text().settings.themeTitle), ...swatches),
  );
}
