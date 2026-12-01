import type { Preset } from '../../domain/types.ts';
import { send } from '../../platform/messages.ts';
import { h } from '../../ui/dom.ts';
import { textButton } from '../../ui/icon.ts';
import { confirmButton } from '../components/confirmButton.ts';
import { screen, screenTitle } from '../components/screen.ts';
import type { Context, View } from '../../app/context.ts';
import { durationsCard } from './durations.ts';
import { identityCard } from './editIdentity.ts';
import { useTimer } from './useTimer.ts';

const DEFAULT_NAME = 'Mi temporizador';

/** A copy to edit, so cancelling leaves the original untouched. */
function createDraft(existing: Preset | undefined): Preset {
  if (existing) return { ...existing };
  return { id: crypto.randomUUID(), name: '', focus: 25, shortBreak: 5, longBreak: 15, rounds: 4, custom: true, coffee: 'filter' };
}

/** A new timer is put to use right away; an edited one returns to the list. */
async function saveDraft(context: Context, draft: Preset, isNew: boolean): Promise<void> {
  await send({ type: 'savePreset', preset: { ...draft, name: draft.name.trim() || DEFAULT_NAME } });
  if (isNew) await useTimer(draft.id);
  else context.go({ name: 'timers' });
}

function formActions(context: Context, draft: Preset, isNew: boolean): HTMLElement {
  const cancel = () => context.go({ name: 'timers' });
  const submit = () => void saveDraft(context, draft, isNew);
  return h(
    'div',
    { className: 'actions footer' },
    textButton('Cancelar', null, 'button outline', cancel),
    textButton('Guardar timer', 'check', 'button primary', submit),
  );
}

async function deleteTimer(context: Context, id: string): Promise<void> {
  await send({ type: 'deletePreset', id });
  context.go({ name: 'timers' });
}

function deleteButton(context: Context, id: string): HTMLElement {
  return confirmButton({
    label: 'ELIMINAR TEMPORIZADOR',
    confirmLabel: 'TOCA OTRA VEZ PARA ELIMINAR',
    className: 'button danger',
    onConfirm: () => void deleteTimer(context, id),
  });
}

export function editTimerView(context: Context, id: string | null): View {
  const existing = context.data.customPresets.find((preset) => preset.id === id);
  const draft = createDraft(existing);
  const title = screenTitle(context, existing ? 'Editar timer' : 'Nuevo timer', 'Arma tu propia sesión', { name: 'timers' });
  const content = [
    title,
    identityCard(draft),
    h('h2', { className: 'card-label' }, 'Duración'),
    durationsCard(draft),
    !!existing && deleteButton(context, existing.id),
  ];

  return { element: screen(content, formActions(context, draft, !existing)) };
}
