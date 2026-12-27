// Copies the self-hosted latin woff2 files from @fontsource into public/fonts (run before dev/build).
import { mkdirSync, copyFileSync } from 'node:fs';
const out = 'public/fonts';
mkdirSync(out, { recursive: true });
const files = [
  ['@fontsource/pinyon-script/files/pinyon-script-latin-400-normal.woff2', 'pinyon-script.woff2'],
  ['@fontsource-variable/newsreader/files/newsreader-latin-wght-italic.woff2', 'newsreader-var-italic.woff2'],
  // Upright Newsreader: the text face for body copy, as in a printed paper.
  ['@fontsource-variable/newsreader/files/newsreader-latin-wght-normal.woff2', 'newsreader-var.woff2'],
  ['@fontsource-variable/montserrat/files/montserrat-latin-wght-normal.woff2', 'montserrat-var.woff2'],
];
for (const [src, dst] of files) copyFileSync(`node_modules/${src}`, `${out}/${dst}`);
console.log(`fonts: ${files.length} files -> ${out}`);
