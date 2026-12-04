import { activePreset } from '../../domain/presets.ts';
import { text } from '../../i18n/index.ts';
import { screen } from '../components/screen.ts';
import type { Context, View } from '../../app/context.ts';
import { ambientCard } from './settingsAmbient.ts';
import { goalCard } from './settingsGoal.ts';
import { languageCard } from './settingsLanguage.ts';
import { themeCard } from './settingsTheme.ts';
import { toggleCard, type ToggleSpec, type Update } from './settingsToggles.ts';
import { send } from '../../platform/messages.ts';
import { save } from '../../platform/storage.ts';

function sessionToggles(): ToggleSpec[] {
  const { autoBreaks, autoFocus } = text().settings;
  return [
    { key: 'autoStartBreaks', ...autoBreaks },
    { key: 'autoStartFocus', ...autoFocus },
  ];
}

function noticeToggles(): ToggleSpec[] {
  const { notify, sound, badge, minimized } = text().settings;
  return [
    { key: 'notifications', ...notify },
    { key: 'sound', ...sound },
    { key: 'badge', ...badge },
    { key: 'openMinimized', ...minimized },
  ];
}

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
      toggleCard(text().settings.sessions, sessionToggles(), settings, update),
      toggleCard(text().settings.notices, noticeToggles(), settings, update),
      ambientCard(settings, update, (sound, volume) => void send({ type: 'previewAmbient', sound, volume })),
      themeCard(settings, update),
      languageCard(settings, update),
    ]),
  };
}
