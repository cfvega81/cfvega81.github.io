# AGENTS.md

## Repository
Personal portfolio for `cfvega81.github.io`, built with Astro 5 (static output) and deployed to GitHub Pages via GitHub Actions from `main`. User site, so `site` is `https://cfvega81.github.io` and there is no `base` path. Pinned to Astro 5 because local Node is 20.19 (Astro 6+/7 require Node 22); do not bump Astro without upgrading Node first.

## Bilingual site
- English is the default and lives at `/`; Spanish lives under `/es/` with localized route segments (`/experience/` ↔ `/es/experiencia/`, `/projects/` ↔ `/es/proyectos/`, `/notes/` ↔ `/es/notas/`).
- `src/i18n.ts` is the single source for routes, UI strings, locale detection, language-switch path mapping, and date formatting.
- `src/data/site.ts` and `src/data/experience.ts` export records keyed by `Locale` (`en` / `es`). Profile, experience, skills and education must stay in sync with the CV in `C:\Users\tumba\Documentos\CV_Cesar_Vega_Diseno_Profesional_{EN,ES}.docx` (outside the repo; edit manually).
- Content entries live in `src/content/{proyectos,notas}/{en,es}/<slug>.md` with `locale` frontmatter. Keep matching slugs across locales so the language switch maps detail pages correctly.
- Shared page bodies are components in `src/components/*Page.astro` / `*Detail.astro`; files in `src/pages/` are thin locale wrappers. Add new pages to both locales.

## Commands
- Install: `npm install`
- Dev server: `npm run dev` (http://localhost:4321)
- Build/verify before finishing: `npm run build`
- Preview build: `npm run preview`
- No lint/test toolchain is configured; `npm run build` is the verification step.

## Architecture
- `src/layouts/BaseLayout.astro` — HTML shell, locale-aware nav, language switch, hreflang alternates, footer, inline theme toggle script (localStorage key `theme`; dark is default).
- `src/styles/global.css` — Deep Blue Asymmetric Bento Grid design tokens and all styling under `:root` (dark) / `:root[data-theme="light"]`. Native CSS Grid/Flexbox only; no Tailwind or CSS frameworks.
- `src/components/HomePage.astro` — 12-column bento grid (card classes `bento-*`); interior page components share the same card/token system.
- `src/components/Icon.astro` — inline Lucide-style SVG icons; `ProjectDiagram.astro` — renders each project's `diagram` frontmatter (`layers` + `relations`, auto-layout for 1–4 horizontal / 5+ vertical) using `--diagram-*` tokens; falls back to the default 3-layer diagram when absent.
- `src/content.config.ts` — collections `proyectos` and `notas` (glob loader, zod schemas). Rendering uses `render(entry)` from `astro:content`, not `entry.render()`.
- `src/lib/content.ts` — derives locale/slug from collection ids (`en/foo` → slug `foo`) and builds localized detail URLs.
- `public/cv/` — unmodified CV PDFs linked via `site[locale].cvUrl`; never edit the original PDFs in `docs/`.
- `[...slug].astro` routes export `getStaticPaths` filtered by locale.
- `.github/workflows/deploy.yml` — `withastro/action` + `actions/deploy-pages`; requires committed `package-lock.json` and Pages source set to GitHub Actions.

## Conventions
- `README.md` is the repository's presentation letter; keep it in sync when features, structure or stack change.
- User-facing copy is in Spanish/English per locale; code identifiers/comments in English.
- Keep Astro templates valid HTML (all non-void tags closed); frontmatter YAML strings containing `: ` must be quoted.
- No client-side framework; interactivity is inline vanilla scripts only. Typography uses local `@fontsource-variable` packages (Space Grotesk, Inter, JetBrains Mono), not external font CDNs.
- Professional data in `src/data/{site,experience}.ts` and project/note content must stay factual to `docs/CV_Cesar_Vega_Diseno_Profesional_{EN,ES}.pdf`; do not invent metrics, projects or client names, and do not display the phone number.
- Do not commit `dist/`, `.astro/`, `node_modules/`, or `.atl/` (local skill registry metadata).
