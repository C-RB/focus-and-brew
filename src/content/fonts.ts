import { assetUrl } from '../platform/assets.ts';

let loaded = false;

/** @font-face has no effect inside a shadow root, so the fonts are registered on the document. */
export function loadFonts(): void {
  if (loaded) return;
  loaded = true;
  for (const weight of ['400', '700']) {
    const face = new FontFace('FB Lato', `url("${assetUrl(`fonts/lato-${weight}.woff2`)}")`, { weight });
    face.load().then(() => document.fonts.add(face), () => undefined);
  }
}
