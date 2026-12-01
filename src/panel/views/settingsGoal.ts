import { span } from '../../domain/format.ts';
import { MAX_DAILY_GOAL } from '../../domain/stats.ts';
import { h } from '../../ui/dom.ts';
import { cups } from '../../ui/cups.ts';
import { stepper } from '../components/stepper.ts';

/** The daily goal, with what it means in focus time for the timer in use. */
export function goalCard(goal: number, focusMinutes: number, onChange: (goal: number) => void): HTMLElement {
  const meaning = `${goal} ${goal === 1 ? 'taza' : 'tazas'} = ${span(goal * focusMinutes)} de enfoque`;
  return h(
    'div',
    { className: 'card settings-card goal-card' },
    h(
      'div',
      { className: 'goal-row' },
      h('div', {}, h('h2', {}, 'Meta diaria'), h('p', { className: 'hint' }, meaning)),
      stepper({ label: 'Meta diaria', value: goal, max: MAX_DAILY_GOAL, onChange }),
    ),
    cups(goal, goal, goal > 8 ? 18 : 24),
  );
}
