import { span } from '../../domain/format.ts';
import { plan } from '../../domain/plan.ts';
import type { Preset } from '../../domain/types.ts';
import { text } from '../../i18n/index.ts';
import { COFFEES } from '../../ui/coffee.ts';
import { h } from '../../ui/dom.ts';
import { icon, iconButton } from '../../ui/icon.ts';
import { presetName } from '../../ui/presetName.ts';
import type { Context } from '../../app/context.ts';
import { useTimer } from './useTimer.ts';

function cycleSummary(preset: Preset): string {
  const { focusMinutes, breakMinutes } = plan(preset);
  return text().presets.summary(preset.rounds, span(focusMinutes + breakMinutes));
}

/** Share of focus and break within one round. */
function ratioBar({ focus, shortBreak }: Preset): HTMLElement {
  const parts = [h('i', {}), h('i', {})];
  parts[0]!.style.flexGrow = String(focus);
  parts[1]!.style.flexGrow = String(shortBreak);
  return h('span', { className: 'ratio' }, ...parts);
}

function choice(preset: Preset, selected: boolean): HTMLElement {
  const coffee = COFFEES[preset.coffee ?? 'filter'];
  return h(
    'button',
    { type: 'button', className: 'preset-choice', onclick: () => void useTimer(preset.id), attrs: { 'aria-pressed': String(selected) } },
    h('span', { className: 'medal' }, icon(coffee.icon, 28)),
    h('strong', {}, presetName(preset)),
    h('small', {}, text().coffee[preset.coffee ?? 'filter'].name),
    h('span', { className: 'times' }, h('b', {}, String(preset.focus)), `/ ${preset.shortBreak} min`),
    ratioBar(preset),
    h('small', { className: 'summary' }, cycleSummary(preset)),
  );
}

/** Only custom timers can be edited. */
export function presetCard(context: Context, preset: Preset): HTMLElement {
  const selected = preset.id === context.data.presetId;
  const edit = () => context.go({ name: 'edit', id: preset.id });
  return h(
    'div',
    { className: selected ? 'preset selected' : 'preset' },
    choice(preset, selected),
    h(
      'span',
      { className: 'marks' },
      preset.custom && h('span', { className: 'tag' }, text().presets.mine),
      selected && h('span', { className: 'check' }, icon('check', 14)),
    ),
    preset.custom && iconButton('edit', 14, text().presets.edit(presetName(preset)), 'edit', edit),
  );
}
