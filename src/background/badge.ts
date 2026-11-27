import { badgeText } from '../domain/format.ts';
import { remaining } from '../domain/timer.ts';
import type { Data } from '../domain/types.ts';

export async function updateBadge({ timer, settings }: Data): Promise<void> {
  const visible = settings.badge && (timer.status === 'running' || timer.status === 'paused');
  await chrome.action.setBadgeText({ text: visible ? badgeText(remaining(timer, Date.now())) : '' });
}
