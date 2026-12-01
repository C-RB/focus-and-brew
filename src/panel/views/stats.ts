import { stats } from '../../domain/stats.ts';
import { screen } from '../components/screen.ts';
import type { Context, View } from '../../app/context.ts';
import { chartCard } from './statsChart.ts';
import { cupsCard } from './statsCups.ts';
import { mapCard } from './statsMap.ts';
import { splitCard } from './statsSplit.ts';

export function statsView(context: Context): View {
  const { sessions, breaks, settings } = context.data;
  const result = stats(sessions, breaks, Date.now());

  return {
    element: screen([
      splitCard(result),
      cupsCard(result.cupsToday, settings.dailyGoal),
      chartCard(result.week, result.streak),
      mapCard(result.history),
    ]),
  };
}
