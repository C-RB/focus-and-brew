import type { Data } from '../domain/types.ts';

export type Route =
  | { name: 'timer' | 'timers' | 'stats' | 'settings' }
  | { name: 'edit'; id: string | null };

/** What a view can read and do. */
export interface Context {
  readonly data: Data;
  go(route: Route): void;
  render(): void;
}

export interface View {
  element: HTMLElement;
  /** Called a few times per second to refresh countdowns without rebuilding the DOM. */
  tick?: () => void;
}
