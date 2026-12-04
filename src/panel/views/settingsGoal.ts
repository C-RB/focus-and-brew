import { span } from '../../domain/format.ts';
import { MAX_DAILY_GOAL } from '../../domain/stats.ts';
import { text } from '../../i18n/index.ts';
import { h } from '../../ui/dom.ts';
import { cups } from '../../ui/cups.ts';
import { stepper } from '../components/stepper.ts';

/** The daily goal, with what it means in focus time for the timer in use. */
export function goalCard(goal: number, focusMinutes: number, onChange: (goal: number) => void): HTMLElement {
  const meaning = text().settings.goalMeaning(goal, span(goal * focusMinutes));
  return h(
    'div',
    { className: 'card settings-card goal-card' },
    h(
      'div',
      { className: 'goal-row' },
      h('div', {}, h('h2', {}, text().settings.goal), h('p', { className: 'hint' }, meaning)),
      stepper({ label: text().settings.goal, value: goal, max: MAX_DAILY_GOAL, onChange }),
    ),
    cups(goal, goal, goal > 8 ? 18 : 24),
  );
}
