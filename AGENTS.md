# AGENTS.md

## Repository
Personal portfolio for `cfvega81.github.io`, built with Astro 5 (static output) and deployed to GitHub Pages via GitHub Actions from `main`. User site, so `site` is `https://cfvega81.github.io` and there is no `base` path. Pinned to Astro 5 because local Node is 20.19 (Astro 6+/7 require Node 22); do not bump Astro without upgrading Node first.

## Commands
- Install: `npm install`
- Dev server: `npm run dev` (http://localhost:4321)
- Build/verify before finishing: `npm run build`
- Preview build: `npm run preview`
- No lint/test toolchain is configured; `npm run build` is the verification step.

## Architecture
- `src/data/site.ts` — name, role, contact, socials, nav links.
- `src/data/experience.ts` — typed array of roles rendered as timeline.
- `src/content.config.ts` — content collections `proyectos` and `notas` (glob loader, zod schemas). Rendering uses `render(entry)` from `astro:content`, not `entry.render()`.
- `src/content/proyectos/*.md` and `src/content/notas/*.md` — content entries; filename becomes URL slug (`/proyectos/<id>/`, `/notas/<id>/`).
- `src/layouts/BaseLayout.astro` — HTML shell, nav, footer, inline theme toggle script (localStorage key `theme`).
- `src/styles/global.css` — design tokens and all styling under `:root` / `[data-theme="dark"]`.
- `src/pages/**` — routes; `[...slug].astro` files generate detail pages via `getStaticPaths`.
- `.github/workflows/deploy.yml` — `withastro/action` + `actions/deploy-pages`; requires committed `package-lock.json` and Pages source set to GitHub Actions.

## Conventions
- User-facing copy is in Spanish; code identifiers/comments in English.
- Keep Astro templates valid HTML (all non-void tags closed); frontmatter YAML strings containing `: ` must be quoted.
- No client-side framework; interactivity is inline vanilla scripts only.
- Do not commit `dist/`, `.astro/`, `node_modules/`, or `.atl/` (local skill registry metadata).
