# Moving the site to Devanshee's own GitHub account

Everything that depends on the address comes from two values in `site.config.ts`: `SITE` and `BASE`.

**Option A: keep the repo, transfer it**
1. GitHub → this repo → Settings → General → Danger zone → **Transfer ownership** to her username.
2. In `site.config.ts` set `SITE = 'https://<her-username>.github.io'`, and keep `BASE = '/Devanshee_Dave'`.
3. In the new repo: Settings → Pages → Source: **GitHub Actions**. Then publish (`npm run publish -- "Moved"`).

**Option B: a root site at `https://<her-username>.github.io/`**
1. Create a repo named `<her-username>.github.io` on her account and push this project to it.
2. Set `SITE = 'https://<her-username>.github.io'` and `BASE = ''`. Also update the Sitemap line in `public/robots.txt`.
3. Settings → Pages → Source: **GitHub Actions**. Then publish.

Nothing else needs editing. Astro's `site` and `base`, every link and asset (through `url()` in `src/lib/url.ts`), canonical URLs, Open Graph images, JSON-LD and the sitemap all derive from those values.
