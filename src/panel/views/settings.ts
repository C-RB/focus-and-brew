import { activePreset } from '../../domain/presets.ts';
import { screen } from '../components/screen.ts';
import type { Context, View } from '../../app/context.ts';
import { goalCard } from './settingsGoal.ts';
import { themeCard } from './settingsTheme.ts';
import { toggleCard, type ToggleSpec, type Update } from './settingsToggles.ts';
import { save } from '../../platform/storage.ts';

const SESSION_TOGGLES: ToggleSpec[] = [
  { key: 'autoStartBreaks', label: 'Iniciar descansos solos', hint: 'Sin tocar nada al terminar' },
  { key: 'autoStartFocus', label: 'Iniciar el siguiente enfoque solo' },
];

const NOTICE_TOGGLES: ToggleSpec[] = [
  { key: 'notifications', label: 'Notificar al terminar' },
  { key: 'sound', label: 'Sonidos suaves de aviso' },
  { key: 'badge', label: 'Mostrar tiempo en el ícono' },
  { key: 'openMinimized', label: 'Abrir minimizado', hint: 'Al comenzar, pasa al mini reproductor' },
];

export function settingsView(context: Context): View {
  const { settings } = context.data;
  // A copy: two changes made before the redraw must add up without touching the app's data.
  let changed = settings;
  const update: Update = (patch) => {
    changed = { ...changed, ...patch };
    void save({ settings: changed });
  };

  return {
    element: screen([
      goalCard(settings.dailyGoal, activePreset(context.data).focus, (dailyGoal) => update({ dailyGoal })),
      toggleCard('Sesiones', SESSION_TOGGLES, settings, update),
      toggleCard('Avisos', NOTICE_TOGGLES, settings, update),
      themeCard(settings, update),
    ]),
  };
}
