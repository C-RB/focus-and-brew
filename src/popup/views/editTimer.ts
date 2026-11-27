import type { Preset } from '../../domain/types.ts';
import { send } from '../../platform/messages.ts';
import { h } from '../../ui/dom.ts';
import { confirmButton } from '../components/confirmButton.ts';
import { screen } from '../components/screen.ts';
import { stepper } from '../components/stepper.ts';
import type { Context, View } from '../context.ts';

const DEFAULT_NAME = 'Mi temporizador';

const FIELDS = [
  { key: 'focus', label: 'Enfoque', max: 180, unit: 'min' },
  { key: 'shortBreak', label: 'Descanso corto', max: 60, unit: 'min' },
  { key: 'longBreak', label: 'Descanso largo', max: 90, unit: 'min' },
  { key: 'rounds', label: 'Rondas', max: 12, unit: '' },
] as const;

/** A copy to edit, so cancelling leaves the original untouched. */
function createDraft(existing: Preset | undefined): Preset {
  if (existing) return { ...existing };
  return { id: crypto.randomUUID(), name: '', focus: 25, shortBreak: 5, longBreak: 15, rounds: 4, custom: true };
}

function nameField(draft: Preset): HTMLElement {
  const input = h('input', {
    type: 'text',
    value: draft.name,
    maxLength: 24,
    placeholder: DEFAULT_NAME,
    oninput: () => (draft.name = input.value),
  });
  return h('label', { className: 'card name-field' }, h('span', {}, 'NOMBRE'), input);
}

function durationFields(draft: Preset): HTMLElement {
  const steppers = FIELDS.map(({ key, ...field }) =>
    stepper({ ...field, value: draft[key], onChange: (value) => (draft[key] = value) }),
  );
  return h('div', { className: 'card list' }, ...steppers);
}

async function saveDraft(context: Context, draft: Preset): Promise<void> {
  await send({ type: 'savePreset', preset: { ...draft, name: draft.name.trim() || DEFAULT_NAME } });
  context.go({ name: 'timers' });
}

function formActions(context: Context, draft: Preset): HTMLElement {
  const cancel = () => context.go({ name: 'timers' });
  const submit = () => void saveDraft(context, draft);
  return h(
    'div',
    { className: 'actions' },
    h('button', { type: 'button', className: 'button outline', onclick: cancel }, 'CANCELAR'),
    h('button', { type: 'button', className: 'button primary', onclick: submit }, 'GUARDAR'),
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

  return {
    element: screen(
      context,
      existing ? 'Editar temporizador' : 'Nuevo temporizador',
      { name: 'timers' },
      nameField(draft),
      durationFields(draft),
      h('p', { className: 'hint' }, 'El descanso largo llega después de la última ronda.'),
      formActions(context, draft),
      !!existing && deleteButton(context, existing.id),
    ),
  };
}
