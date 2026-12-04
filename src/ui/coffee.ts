import type { Coffee } from '../domain/types.ts';

/** The drawing of each coffee; its names are in the texts of each language. */
export const COFFEES: Record<Coffee, { icon: string }> = {
  filter: { icon: 'break-thin' },
  mug: { icon: 'mug' },
  espresso: { icon: 'espresso' },
  takeaway: { icon: 'takeaway' },
};
