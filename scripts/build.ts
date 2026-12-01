import { cp, rm } from 'node:fs/promises';
import { build } from 'esbuild';

await rm('dist', { recursive: true, force: true });
await cp('public', 'dist', { recursive: true });

for (const weight of [400, 700, 900]) {
  await cp(
    `node_modules/@fontsource/lato/files/lato-latin-${weight}-normal.woff2`,
    `dist/fonts/lato-${weight}.woff2`,
  );
}

// The font licence must travel with the font files.
await cp('node_modules/@fontsource/lato/LICENSE', 'dist/fonts/LICENSE-Lato.txt');

const common = { bundle: true, target: 'chrome120', logLevel: 'info' } as const;

await build({
  ...common,
  entryPoints: { background: 'src/background/index.ts', popup: 'src/popup/main.ts', panel: 'src/panel/main.ts', offscreen: 'src/offscreen/index.ts' },
  outdir: 'dist',
  format: 'esm',
});
// Content scripts cannot be ES modules; their CSS is inlined into a shadow root.
await build({
  ...common,
  entryPoints: { content: 'src/content/index.ts' },
  outdir: 'dist',
  format: 'iife',
  loader: { '.css': 'text' },
});
await build({
  ...common,
  entryPoints: { popup: 'src/styles/index.css', panel: 'src/panel/panel.css' },
  outdir: 'dist',
  external: ['fonts/*'],
});
