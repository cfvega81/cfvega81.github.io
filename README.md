# cfvega81.github.io

> El portafolio profesional de **César Fernando Vega Vázquez** — Senior Software Engineer, Software Architect y especialista en el ecosistema .NET — construido como un sitio estático, bilingüe y sin dependencias innecesarias.

## Sobre este repositorio

Este repositorio es la fuente de [cfvega81.github.io](https://cfvega81.github.io): un portafolio pensado para contar experiencia real, decisiones técnicas y trabajo seleccionado de forma clara y agradable de leer, tanto para reclutadores como para equipos técnicos.

El sitio es **bilingüe**: el inglés es el idioma principal en `/` y el español vive en `/es/`. Ambas versiones comparten estructura, datos y componente visual, con rutas localizadas (`/experience/` ↔ `/es/experiencia/`, `/projects/` ↔ `/es/proyectos/`, `/notes/` ↔ `/es/notas/`) y un selector de idioma que conserva la página actual.

El contenido profesional —perfil, experiencia, habilidades y formación— está alineado con el CV de César y se mantiene como datos tipados en el repositorio. Los proyectos y las notas viven en Markdown, listos para crecer sin tocar el diseño.

## Qué incluye

- **Inicio**: Bento Grid asimétrico con presentación, identidad profesional, fortalezas, proyectos destacados, stack, contacto, experiencia reciente y últimas notas.
- **Experiencia**: trayectoria completa desde 2004, separada entre experiencia actual y anterior, más competencias técnicas y formación.
- **Proyectos**: listado en grid y páginas de detalle con contexto, rol, stack y arquitectura; contenido en `src/content/proyectos/{en,es}/`.
- **Notas**: artículos breves sobre decisiones y aprendizajes; contenido en `src/content/notas/{en,es}/`, con soporte de borradores.
- **Diseño Deep Blue Asymmetric Bento Grid**: tema oscuro por defecto con variante clara, tipografía Space Grotesk / Inter / JetBrains Mono, composición responsive y foco accesible.
- **CV descargable**: versiones EN y ES en `public/cv/`, enlazadas según el idioma.
- **SEO y publicación**: títulos y descripciones por página, `canonical`, alternates `hreflang`, sitemap y deploy automático a GitHub Pages.

## Stack

- [Astro 5](https://astro.build) con salida estática (`output: 'static'`).
- TypeScript.
- Content Collections de Astro con esquemas Zod.
- CSS nativo con design tokens (CSS Custom Properties y CSS Grid), sin frameworks CSS.
- Fuentes variables locales vía `@fontsource-variable` (Space Grotesk, Inter, JetBrains Mono).
- [GitHub Pages](https://pages.github.com) + GitHub Actions.

## Estructura

```text
.
├── .github/workflows/deploy.yml   # build + deploy a GitHub Pages
├── public/cv/                     # CV en PDF (EN/ES, sin modificar)
├── src/
│   ├── components/                # páginas compartidas, tarjetas, Icon y ProjectDiagram
│   ├── content/
│   │   ├── proyectos/{en,es}/     # un .md por proyecto e idioma
│   │   └── notas/{en,es}/         # un .md por nota e idioma
│   ├── data/
│   │   ├── site.ts                # perfil, contacto, skills, formación, CV y stack destacado
│   │   └── experience.ts          # trayectoria profesional
│   ├── layouts/BaseLayout.astro   # shell, navegación, tema, hreflang
│   ├── pages/                     # rutas en inglés
│   ├── pages/es/                  # rutas en español
│   ├── i18n.ts                    # rutas, textos de UI y switch de idioma
│   ├── lib/content.ts             # helpers de slugs y rutas localizadas
│   └── styles/global.css          # design tokens Deep Blue y estilos globales
├── astro.config.mjs
└── package.json
```

## Desarrollo local

Requiere **Node 20.19+**. El proyecto usa Astro 5 por compatibilidad con Node 20.

```bash
npm install
npm run dev      # servidor local en http://localhost:4321
npm run build    # genera dist/
npm run preview  # previsualiza el build
```

## Cómo agregar contenido

- **Proyectos**: creá el mismo slug en `src/content/proyectos/en/<slug>.md` y `src/content/proyectos/es/<slug>.md`, ambos con `locale` en el front matter. Los slugs deben coincidir para que el switch de idioma funcione en la página de detalle.
- **Notas**: mismo patrón en `src/content/notas/{en,es}/<slug>.md`. Usá `draft: true` para ocultarla.
- **Perfil y experiencia**: editá `src/data/site.ts` y `src/data/experience.ts`, manteniendo ambos idiomas sincronizados con el CV.
- **Textos de interfaz**: `src/i18n.ts` concentra las etiquetas de navegación y secciones en ambos idiomas.

## Publicación

Cada push a `main` ejecuta `.github/workflows/deploy.yml`, que construye el sitio con `withastro/action` y lo publica con `actions/deploy-pages`. En GitHub, la fuente de Pages debe estar configurada como **GitHub Actions**.

---

Hecho con foco en claridad, rendimiento y contenido mantenible.
