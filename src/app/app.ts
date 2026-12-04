import type { Data } from '../domain/types.ts';
import { text, useLanguage } from '../i18n/index.ts';
import { applyTheme } from '../ui/theme.ts';
import type { Context, Route, View } from './context.ts';

export type CreateView = (context: Context, route: Route) => View;

export interface App {
  readonly data: Data;
  go(route: Route): void;
  tick(): void;
  update(data: Data): void;
}

/** Holds the popup state and decides when to redraw. */
export function createApp(root: HTMLElement, initial: Data, createView: CreateView, start: Route = { name: 'timer' }): App {
  let data = initial;
  let route = start;
  let view: View;

  /** Redrawing the same screen, e.g. after a setting changes, must not jump to the top. */
  const scrollable = () => root.querySelector('.screen-body');

  /** The theme and the language are settings, so they follow the data on every redraw. */
  const paintTheme = () => {
    applyTheme(document.documentElement, data.settings.theme);
    useLanguage(data.settings.language);
    document.documentElement.lang = text().locale;
  };

  const context: Context = {
    get data() {
      return data;
    },
    go(next) {
      route = next;
      context.render();
      scrollable()?.scrollTo(0, 0);
    },
    render() {
      paintTheme();
      const top = scrollable()?.scrollTop ?? 0;
      view = createView(context, route);
      root.replaceChildren(view.element);
      scrollable()?.scrollTo(0, top);
    },
  };
  context.render();

  return {
    get data() {
      return data;
    },
    go: context.go,
    tick: () => view.tick?.(),
    update(next) {
      data = next;
      // Do not wipe a half-typed timer.
      if (route.name === 'edit') paintTheme();
      else context.render();
    },
  };
}
