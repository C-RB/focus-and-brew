import type { Context, Route, View } from './context.ts';
import { editTimerView } from './views/editTimer.ts';
import { settingsView } from './views/settings.ts';
import { statsView } from './views/stats.ts';
import { timerView } from './views/timer.ts';
import { timersView } from './views/timers.ts';

export function createView(context: Context, route: Route): View {
  switch (route.name) {
    case 'timer':
      return timerView(context);
    case 'timers':
      return timersView(context);
    case 'edit':
      return editTimerView(context, route.id);
    case 'stats':
      return statsView(context);
    case 'settings':
      return settingsView(context);
  }
}
