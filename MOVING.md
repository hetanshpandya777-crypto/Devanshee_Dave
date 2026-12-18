# Moving the site to Devanshee's own GitHub account

Everything that depends on the address comes from two values in `site.config.ts`.

**Option A: keep the repo, transfer it**
1. GitHub → this repo → Settings → General → Danger zone → **Transfer ownership** to her username.
2. In `site.config.ts` set
   `SITE_BASE = '/Devanshee_Dave/'` (unchanged, if the repo name stays) and
   `SITE_URL = 'https://<her-username>.github.io/Devanshee_Dave/'`.
3. In the new repo: Settings → Pages → Source: **GitHub Actions**. Then publish.

**Option B: a root site at `https://<her-username>.github.io/`**
1. Create a repo named `<her-username>.github.io` on her account and push this project to it.
2. Set `SITE_BASE = '/'` and `SITE_URL = 'https://<her-username>.github.io/'`.
3. Settings → Pages → Source: **GitHub Actions**. Then publish.

Nothing else needs editing. The Vite base, asset and font URLs, canonical link, Open Graph image, JSON-LD, sitemap and robots.txt all derive from those two values.
