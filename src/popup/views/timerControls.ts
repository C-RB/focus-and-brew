import type { Data } from '../../domain/types.ts';
import { send, type TimerCommand } from '../../platform/messages.ts';
import { h } from '../../ui/dom.ts';
import { iconButton, textButton } from '../../ui/icon.ts';
import { minimizeToPage } from '../minimize.ts';

const command = (type: TimerCommand) => () => void send({ type });

async function startTimer(openMinimized: boolean): Promise<void> {
  await send({ type: 'start' });
  if (openMinimized) await minimizeToPage();
}

export function timerControls({ timer, settings }: Data): HTMLElement {
  if (timer.status === 'idle') {
    const start = () => void startTimer(settings.openMinimized);
    return h('div', { className: 'controls' }, textButton('INICIAR', 'play', 'pill wide', start));
  }

  const paused = timer.status === 'paused';
  return h(
    'div',
    { className: 'controls' },
    iconButton('reset', 16, 'Reiniciar', 'round', command('reset')),
    textButton(paused ? 'SEGUIR' : 'PAUSAR', paused ? 'play' : 'pause', 'pill', command(paused ? 'start' : 'pause')),
    iconButton('skip', 16, 'Saltar', 'round', command('skip')),
  );
}
