import type { Language, Settings } from '../../domain/types.ts';
import { LANGUAGES, text } from '../../i18n/index.ts';
import { h } from '../../ui/dom.ts';
import type { Update } from './settingsToggles.ts';

/** The language the app is written in. Until one is chosen, the browser's is shown as selected. */
export function languageCard(_settings: Settings, update: Update): HTMLElement {
  const options = (Object.keys(LANGUAGES) as Language[]).map((language) =>
    h(
      'button',
      {
        type: 'button',
        className: 'ambient-option',
        onclick: () => update({ language }),
        attrs: { 'aria-pressed': String(text().locale === language), lang: language },
      },
      h('strong', {}, LANGUAGES[language].name),
      h('small', {}, LANGUAGES[language].hint),
    ),
  );
  return h(
    'div',
    { className: 'card settings-card ambient-card' },
    h('h2', {}, text().settings.language),
    h('div', { className: 'ambient-options' }, ...options),
  );
}
