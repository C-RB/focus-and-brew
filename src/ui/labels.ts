import type { Range } from '../domain/stats.ts';
import type { Phase, ThemeId } from '../domain/types.ts';

export const PHASE_LABEL: Record<Phase, string> = { focus: 'ENFOQUE', break: 'DESCANSO' };

export const RANGE_LABEL: Record<Range, string> = { today: 'Hoy', week: 'Semana', month: 'Mes' };

export const THEME_LABEL: Record<ThemeId, string> = { wine: 'Vino', navy: 'Azul', green: 'Verde', plum: 'Ciruela' };
