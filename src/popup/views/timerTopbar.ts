import type { Phase } from '../../domain/types.ts';
import { h } from '../../ui/dom.ts';
import { icon, iconButton } from '../../ui/icon.ts';
import { withTooltip } from '../../ui/tooltip.ts';
import { minimizeToPage } from '../minimize.ts';
import { showInPanel } from '../panelLink.ts';

function brand(): HTMLElement {
  return h('div', { className: 'topbar' }, icon('focus', 18), h('span', { className: 'brand' }, 'Focus & Brew'));
}

function navButton(name: string, label: string, onclick: () => void): HTMLElement {
  return withTooltip(iconButton(name, 16, label, 'nav', onclick), label);
}

function navigation(): HTMLElement {
  return h(
    'nav',
    { className: 'topbar end' },
    navButton('timer', 'Temporizadores', () => showInPanel('timers')),
    navButton('stats', 'Estadísticas', () => showInPanel('stats')),
    navButton('settings', 'Ajustes', () => showInPanel('settings')),
    navButton('minimize', 'Minimizar', () => void minimizeToPage()),
  );
}

/** The focus pane carries the brand and the break pane the navigation. */
export function timerTopbar(phase: Phase): HTMLElement {
  return phase === 'focus' ? brand() : navigation();
}
