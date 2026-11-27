import type { Phase } from '../../domain/types.ts';
import { h } from '../../ui/dom.ts';
import { iconButton } from '../../ui/icon.ts';
import type { Context } from '../context.ts';
import { minimizeToPage } from '../minimize.ts';

const brand = () => h('div', { className: 'topbar' }, h('span', { className: 'brand' }, 'Focus & Brew'));

function navigation(context: Context): HTMLElement {
  return h(
    'nav',
    { className: 'topbar end' },
    iconButton('timer', 18, 'Temporizadores', 'nav', () => context.go({ name: 'timers' })),
    iconButton('stats', 18, 'Estadísticas', 'nav', () => context.go({ name: 'stats' })),
    iconButton('settings', 18, 'Ajustes', 'nav', () => context.go({ name: 'settings' })),
    iconButton('minimize', 18, 'Minimizar en la página', 'nav', () => void minimizeToPage()),
  );
}

/** The focus pane carries the brand and the break pane the navigation. */
export function timerTopbar(context: Context, phase: Phase): HTMLElement {
  return phase === 'focus' ? brand() : navigation(context);
}
