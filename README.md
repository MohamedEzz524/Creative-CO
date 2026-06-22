# Creative & Co

A three-page marketing + case-study site, built with **Next.js (App Router)** and shipped as a fully **static export** to **GitHub Pages**. Scroll-driven motion (GSAP + Lenis) and a Three.js particle hero, recreated faithfully from a high-fidelity reference.

> Design recreated for study / portfolio purposes, inspired by [midu.design](https://midu.design). Brand names are placeholders.

## Pages

| Route | Page | Source |
|-------|------|--------|
| `/` | Home | [app/page.tsx](app/page.tsx) |
| `/how-we-work` | Process — "How we work" | [app/how-we-work/](app/how-we-work/) |
| `/kiwebank` | Kiwe Bank — case study | [app/kiwebank/](app/kiwebank/) |

## Tech

- **Next.js 16** (App Router) + **React 19** + **TypeScript**, `output: 'export'` → static HTML in `out/`.
- **GSAP + ScrollTrigger** and **Lenis** (smooth scroll) and **Three.js** (home hero particle field) — loaded from CDN at the same versions as the original, exactly as the design expects them as globals / ES modules.
- Page CSS is kept verbatim in [styles/](styles/); shared tokens, nav and footer live in [styles/midu-base.css](styles/midu-base.css).
- The vanilla interaction scripts are kept verbatim under [public/page/](public/page/) and [public/assets/js/](public/assets/js/), and are run after hydration by [components/Effects.tsx](components/Effects.tsx) (which also replays the `DOMContentLoaded` / `load` lifecycle the scripts rely on, and reveals content if a CDN is blocked).
- Desktop + mobile layouts; `prefers-reduced-motion` respected.

## Project layout

```
app/                 # App Router routes (one per page) + root layout
  layout.tsx         #   <html>/<body>, Google Fonts, progressive-enhancement gate
  page.tsx           #   Home
  how-we-work/       #   page.tsx (metadata) + Body.tsx (client markup)
  kiwebank/
components/Effects.tsx# loads GSAP/Lenis/Three + the page scripts, in order
styles/              # midu-base.css (shared) + one CSS file per page (verbatim)
public/
  assets/            # img / fonts / video / js (midu-interactions.js)
  page/              # per-page interaction scripts (verbatim)
  .nojekyll
.github/workflows/deploy.yml   # build + deploy to GitHub Pages
next.config.mjs      # output: 'export', basePath: '/Creative-CO', trailingSlash
```

## Local development

> **Windows note:** `npm run …` fails if the project folder name contains spaces or `&`
> (Windows runs npm scripts through `cmd.exe`). The folder cloned from GitHub is
> `Creative-CO`, so this only affects unusual local paths. If you hit it, call the
> binary directly: `node ./node_modules/next/dist/bin/next dev`.

```bash
npm install
npm run dev      # http://localhost:3000/Creative-CO
```

The app is served under the `/Creative-CO` base path in dev too, so asset URLs resolve
identically to production.

## Build (static export)

```bash
npm run build    # → ./out  (static site, ready for any static host)
```

## Deploy — GitHub Pages

Deployment is automated by [.github/workflows/deploy.yml](.github/workflows/deploy.yml): every push to
`main` builds the site and publishes `out/` to Pages.

**One-time setup:** in the repo, go to **Settings → Pages → Build and deployment** and set
**Source = GitHub Actions**. (No branch selection needed.)

The site publishes at **https://mohamedezz524.github.io/Creative-CO/**.

### Different repo name?

The base path is hard-coded to `/Creative-CO` (in [next.config.mjs](next.config.mjs), the
ported CSS, and `public/page/`). If you rename the repo, update `BASE_PATH` in
`next.config.mjs` and find/replace `/Creative-CO/` across `styles/` and `public/page/`.
