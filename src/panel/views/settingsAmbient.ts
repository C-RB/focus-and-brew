import type { AmbientId, Settings } from '../../domain/types.ts';
import { text } from '../../i18n/index.ts';
import { h } from '../../ui/dom.ts';
import type { Update } from './settingsToggles.ts';

const SOUNDS: AmbientId[] = ['none', 'cafe', 'rain', 'brown'];

export type Preview = (sound: AmbientId, volume: number) => void;

function option(sound: AmbientId, selected: boolean, choose: () => void): HTMLElement {
  const { name, hint } = text().ambient[sound];
  return h(
    'button',
    { type: 'button', className: 'ambient-option', onclick: choose, attrs: { 'aria-pressed': String(selected) } },
    h('strong', {}, name),
    h('small', {}, hint),
  );
}

function volumeRow(volume: number, enabled: boolean, change: (volume: number) => void): HTMLElement {
  const percent = h('b', {}, `${volume}%`);
  const slider = h('input', {
    type: 'range',
    min: '5',
    max: '100',
    step: '5',
    value: String(volume),
    disabled: !enabled,
    attrs: { 'aria-label': text().ambient.volumeAria },
  });
  const show = () => {
    percent.textContent = `${slider.value}%`;
    slider.style.setProperty('--fill', `${((Number(slider.value) - 5) / 95) * 100}%`);
  };
  show();
  slider.oninput = show;
  // Releasing the slider saves it and lets the user hear the new level.
  slider.onchange = () => change(Number(slider.value));
  return h('label', { className: 'ambient-volume' }, h('span', {}, text().ambient.volume), slider, percent);
}

/** The sound that plays while a focus session runs. */
export function ambientCard(settings: Settings, update: Update, preview: Preview): HTMLElement {
  const options = SOUNDS.map((sound) =>
    option(sound, settings.ambient === sound, () => {
      update({ ambient: sound });
      preview(sound, settings.ambientVolume);
    }),
  );
  const volume = volumeRow(settings.ambientVolume, settings.ambient !== 'none', (ambientVolume) => {
    update({ ambientVolume });
    preview(settings.ambient, ambientVolume);
  });
  return h(
    'div',
    { className: 'card settings-card ambient-card' },
    h('div', {}, h('h2', {}, text().ambient.title), h('p', { className: 'hint' }, text().ambient.hint)),
    h('div', { className: 'ambient-options' }, ...options),
    volume,
  );
}
