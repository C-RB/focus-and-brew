import { withDefaults } from '../domain/defaults.ts';
import type { Data } from '../domain/types.ts';

export async function load(): Promise<Data> {
  return withDefaults((await chrome.storage.local.get(null)) as Partial<Data>);
}

export function save(patch: Partial<Data>): Promise<void> {
  return chrome.storage.local.set(patch);
}

/** Runs the listener when any of the given keys changes (any key if omitted). */
export function onDataChange(listener: () => void, keys?: (keyof Data)[]): void {
  chrome.storage.onChanged.addListener((changes) => {
    if (!keys || keys.some((key) => key in changes)) listener();
  });
}
