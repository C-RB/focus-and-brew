import type { Data } from '../domain/types.ts';
import { applyTheme } from '../ui/theme.ts';
import type { Context, Route, View } from './context.ts';
import { createView } from './router.ts';

export interface App {
  readonly data: Data;
  tick(): void;
  update(data: Data): void;
}

/** Holds the popup state and decides when to redraw. */
export function createApp(root: HTMLElement, initial: Data): App {
  let data = initial;
  let route: Route = { name: 'timer' };
  let view: View;

  const paintTheme = () => applyTheme(document.documentElement, data.settings.theme);

  const context: Context = {
    get data() {
      return data;
    },
    go(next) {
      route = next;
      context.render();
    },
    render() {
      paintTheme();
      view = createView(context, route);
      root.replaceChildren(view.element);
    },
  };
  context.render();

  return {
    get data() {
      return data;
    },
    tick: () => view.tick?.(),
    update(next) {
      data = next;
      // Do not wipe a half-typed timer.
      if (route.name === 'edit') paintTheme();
      else context.render();
    },
  };
}
