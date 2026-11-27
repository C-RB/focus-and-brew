import { h } from '../../ui/dom.ts';
import { iconButton } from '../../ui/icon.ts';
import type { Context, Route } from '../context.ts';

/** Layout of the secondary screens: back button, title and content. */
export function screen(context: Context, title: string, back: Route, ...content: (Node | false)[]): HTMLElement {
  return h(
    'section',
    { className: 'screen' },
    h(
      'header',
      { className: 'screen-header' },
      iconButton('back', 20, 'Volver', 'back', () => context.go(back)),
      h('h1', {}, title),
    ),
    ...content,
  );
}
