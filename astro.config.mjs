import { defineConfig } from 'astro/config';
import react from '@astrojs/react';
import sitemap from '@astrojs/sitemap';
import tailwindcss from '@tailwindcss/vite';
import { execSync } from 'node:child_process';
import { SITE, BASE } from './site.config.ts';

// Edition number = how many times the paper has been published (git commits; CI checks out full history).
let edition = 1;
try { edition = Number(execSync('git rev-list --count HEAD', { stdio: ['ignore', 'pipe', 'ignore'] }).toString().trim()) || 1; } catch {}

export default defineConfig({
  site: SITE,
  base: BASE,
  trailingSlash: 'always',
  build: { format: 'directory' },
  integrations: [react(), sitemap()],
  image: { service: { entrypoint: 'astro/assets/services/noop' } }, // images are pre-optimised in public/
  vite: {
    plugins: [tailwindcss()],
    define: { __EDITION__: JSON.stringify(edition) },
  },
});
