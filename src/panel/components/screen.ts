import { text } from '../../i18n/index.ts';
import { h } from '../../ui/dom.ts';
import { iconButton } from '../../ui/icon.ts';
import type { Context, Route } from '../../app/context.ts';

/** Back button and title of a screen that is not one of the tabs. */
export function screenTitle(context: Context, title: string, subtitle: string, back: Route): HTMLElement {
  const backButton = iconButton('back', 16, text().common.back, 'back', () => context.go(back));
  return h('div', { className: 'title-row' }, backButton, h('div', {}, h('h1', {}, title), h('p', {}, subtitle)));
}

/** Scrolling content and an optional fixed footer. */
export function screen(content: (Node | false)[], footer?: Node): HTMLElement {
  return h('section', { className: 'screen' }, h('div', { className: 'screen-body' }, ...content), footer);
}
