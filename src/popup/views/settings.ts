import type { Settings, ThemeId } from '../../domain/types.ts';
import { save } from '../../platform/storage.ts';
import { h } from '../../ui/dom.ts';
import { THEME_LABEL } from '../../ui/labels.ts';
import { THEMES } from '../../ui/theme.ts';
import { screen } from '../components/screen.ts';
import type { Context, View } from '../context.ts';

type Toggle = Exclude<keyof Settings, 'theme'>;
type Update = (patch: Partial<Settings>) => void;

const TOGGLES: [Toggle, string][] = [
  ['autoStartBreaks', 'Iniciar descansos solos'],
  ['autoStartFocus', 'Iniciar el siguiente enfoque solo'],
  ['notifications', 'Notificar al terminar una sesión'],
  ['sound', 'Sonidos suaves de aviso'],
  ['badge', 'Mostrar el tiempo en el icono'],
  ['openMinimized', 'Abrir minimizado en la página'],
];

function toggleRow(label: string, checked: boolean, onChange: (checked: boolean) => void): HTMLElement {
  const input = h('input', {
    type: 'checkbox',
    className: 'toggle',
    checked,
    attrs: { role: 'switch' },
    onchange: () => onChange(input.checked),
  });
  return h('label', { className: 'row setting' }, h('span', { className: 'grow' }, label), input);
}

function swatch(theme: ThemeId, checked: boolean, onSelect: () => void): HTMLElement {
  const input = h('input', {
    type: 'radio',
    name: 'theme',
    className: 'swatch',
    checked,
    onchange: onSelect,
    attrs: { 'aria-label': THEME_LABEL[theme] },
  });
  input.style.setProperty('--swatch', THEMES[theme]);
  return input;
}

function behaviourCard(settings: Settings, update: Update): HTMLElement {
  const rows = TOGGLES.map(([key, label]) => toggleRow(label, settings[key], (checked) => update({ [key]: checked })));
  return h('div', { className: 'card list' }, ...rows);
}

function themeCard(settings: Settings, update: Update): HTMLElement {
  const swatches = (Object.keys(THEMES) as ThemeId[]).map((theme) =>
    swatch(theme, settings.theme === theme, () => update({ theme })),
  );
  return h('div', { className: 'card row theme' }, h('span', { className: 'grow' }, 'Color del tema'), ...swatches);
}

export function settingsView(context: Context): View {
  const { settings } = context.data;
  const update: Update = (patch) => {
    Object.assign(settings, patch);
    void save({ settings });
  };

  return {
    element: screen(
      context,
      'Ajustes',
      { name: 'timer' },
      behaviourCard(settings, update),
      themeCard(settings, update),
    ),
  };
}
