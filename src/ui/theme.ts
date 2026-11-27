import type { ThemeId } from '../domain/types.ts';

export const THEMES: Record<ThemeId, string> = {
  wine: '#6e2a34',
  navy: '#2f3e5c',
  green: '#3e5a45',
  plum: '#5b3a6e',
};

/**
 * Wine uses the exact Figma colours, which are the defaults in tokens.css.
 * The other themes derive their shades from the accent (see tokens.css).
 */
export function applyTheme(element: HTMLElement, theme: ThemeId): void {
  element.dataset['theme'] = theme;
  element.style.setProperty('--accent', THEMES[theme]);
}
