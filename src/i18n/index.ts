import type { Language } from '../domain/types.ts';
import { en } from './en.ts';
import { es } from './es.ts';
import type { Messages } from './messages.ts';

export const LANGUAGES: Record<Language, { name: string; hint: string }> = {
  es: { name: 'Español', hint: 'Interfaz en español' },
  en: { name: 'English', hint: 'Interface in English' },
};

const MESSAGES: Record<Language, Messages> = { es, en };

/** The browser's own language, for whoever has not chosen one yet. Anything but English reads Spanish. */
export function detectLanguage(): Language {
  return navigator.language.toLowerCase().startsWith('en') ? 'en' : 'es';
}

let current: Messages = es;

/** Every window, the service worker and the pages call this before drawing text. */
export function useLanguage(chosen: Language | null): void {
  current = MESSAGES[chosen ?? detectLanguage()];
}

/** The texts of the language in use. Read it when drawing, never keep it in a constant. */
export function text(): Messages {
  return current;
}
