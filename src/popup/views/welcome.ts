import type { Language } from '../../domain/types.ts';
import { detectLanguage, LANGUAGES } from '../../i18n/index.ts';
import { save } from '../../platform/storage.ts';
import type { Context, View } from '../../app/context.ts';
import { h } from '../../ui/dom.ts';
import { icon } from '../../ui/icon.ts';

/** The language is not chosen yet, so this screen speaks both. */
function choice(language: Language, suggested: boolean, choose: (language: Language) => void): HTMLElement {
  return h(
    'button',
    { type: 'button', className: 'language-choice', onclick: () => choose(language), attrs: { 'aria-pressed': String(suggested), lang: language } },
    h('strong', {}, LANGUAGES[language].name),
    h('small', {}, LANGUAGES[language].hint),
  );
}

/** Shown once, before the timer: the person picks the language the app will be in. */
export function welcomeView(context: Context): View {
  const suggested = detectLanguage();
  const choose = (language: Language) => void save({ settings: { ...context.data.settings, language } });
  return {
    element: h(
      'section',
      { className: 'welcome' },
      h('div', { className: 'welcome-logo' }, icon('focus', 30)),
      h('h1', {}, '¡Bienvenido! · Welcome'),
      h('p', {}, 'Elige tu idioma · Choose your language'),
      h('div', { className: 'language-choices' }, ...(Object.keys(LANGUAGES) as Language[]).map((language) => choice(language, language === suggested, choose))),
    ),
  };
}
