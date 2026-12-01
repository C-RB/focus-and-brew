import type { ThemeId } from '../domain/types.ts';
import { assetUrl } from '../platform/assets.ts';
import { THEMES } from '../ui/theme.ts';

/** The illustration, scaled and tinted with a single colour. */
async function tintedIllustration(size: number, color: string): Promise<OffscreenCanvas> {
  const bitmap = await createImageBitmap(await (await fetch(assetUrl('assets/focus.png'))).blob());
  const canvas = new OffscreenCanvas(size, size);
  const context = canvas.getContext('2d')!;
  context.drawImage(bitmap, 0, 0, size, size);
  context.globalCompositeOperation = 'source-in';
  context.fillStyle = color;
  context.fillRect(0, 0, size, size);
  return canvas;
}

/** Same proportions as the "Toolbar icon" frame: 16px art on a 22px rounded square. */
export async function drawIcon(size: number, theme: ThemeId): Promise<OffscreenCanvas> {
  const canvas = new OffscreenCanvas(size, size);
  const context = canvas.getContext('2d')!;
  context.fillStyle = THEMES[theme];
  context.beginPath();
  context.roundRect(0, 0, size, size, (size * 6) / 22);
  context.fill();
  const art = Math.round((size * 16) / 22);
  context.drawImage(await tintedIllustration(art, '#f8e8ec'), (size - art) / 2, (size - art) / 2);
  return canvas;
}

/** In the toolbar and the side panel title: the figure alone, in white, with no background. */
export async function paintToolbarIcon(theme: ThemeId): Promise<void> {
  const imageData: Record<number, ImageData> = {};
  for (const size of [16, 32]) {
    imageData[size] = (await tintedIllustration(size, '#ffffff')).getContext('2d')!.getImageData(0, 0, size, size);
  }
  await chrome.action.setIcon({ imageData });
  await chrome.action.setBadgeBackgroundColor({ color: THEMES[theme] });
  await chrome.action.setBadgeTextColor({ color: '#ffffff' });
}
