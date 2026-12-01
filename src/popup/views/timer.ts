import { h } from '../../ui/dom.ts';
import type { Context, View } from '../../app/context.ts';
import { doneView } from './done.ts';
import { timerPane } from './timerPane.ts';

/** Main screen: focus and break side by side, or the summary of a finished focus. */
export function timerView(context: Context): View {
  if (context.data.timer.status === 'done') return doneView(context);

  const panes = [timerPane(context, 'focus'), timerPane(context, 'break')];
  return {
    element: h('section', { className: 'timer' }, ...panes.map((pane) => pane.element)),
    tick: () => panes.forEach((pane) => pane.tick?.()),
  };
}
