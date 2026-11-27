// Creates the zip to upload to the Chrome Web Store, with manifest.json at its root.
import { execFileSync } from 'node:child_process';
import { readFile, rm } from 'node:fs/promises';

const { version } = JSON.parse(await readFile('dist/manifest.json', 'utf8')) as { version: string };
const file = `focus-and-brew-${version}.zip`;

await rm(file, { force: true });
execFileSync('zip', ['-r', '-X', '-q', `../${file}`, '.', '-x', '*.keep'], { cwd: 'dist' });
console.log(file);
