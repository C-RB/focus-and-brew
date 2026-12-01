import type { Coffee } from '../domain/types.ts';

export const COFFEES: Record<Coffee, { icon: string; short: string; name: string }> = {
  filter: { icon: 'break-thin', short: 'Filtro', name: 'Café de filtro' },
  mug: { icon: 'mug', short: 'Grande', name: 'Taza grande' },
  espresso: { icon: 'espresso', short: 'Espresso', name: 'Espresso' },
  takeaway: { icon: 'takeaway', short: 'Para llevar', name: 'Para llevar' },
};
