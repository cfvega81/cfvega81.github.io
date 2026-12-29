# cfvega81.github.io

Portfolio personal de César Fernando Vega Vázquez, construido con [Astro](https://astro.build) y publicado en GitHub Pages en https://cfvega81.github.io.

El sitio es bilingüe: inglés en `/` (principal) y español en `/es/`.

## Desarrollo

Requiere Node 20.19+ (el proyecto usa Astro 5 por compatibilidad con Node 20).

```bash
npm install
npm run dev      # servidor local en http://localhost:4321
npm run build    # genera dist/
npm run preview  # previsualiza el build
```

## Estructura

- `src/i18n.ts` — idiomas, rutas localizadas, textos de UI y funciones de cambio de idioma.
- `src/data/site.ts` — perfil, contacto, fortalezas, habilidades y formación (EN/ES, alineado al CV).
- `src/data/experience.ts` — trayectoria profesional (EN/ES).
- `src/content/proyectos/{en,es}/` — un `.md` por proyecto e idioma.
- `src/content/notas/{en,es}/` — un `.md` por nota e idioma (soporta `draft`).
- `src/components/` — componentes de página compartidos y tarjetas.
- `src/pages/` — rutas en inglés; `src/pages/es/` — rutas en español.
- `src/layouts/BaseLayout.astro` — layout, navegación, switch de idioma y tema claro/oscuro.
- `src/styles/global.css` — sistema visual (colores, tipografía, componentes).
- `.github/workflows/deploy.yml` — build y deploy automático a GitHub Pages.

## Publicación

Cada push a `main` ejecuta el workflow y publica el sitio. En GitHub, la fuente de Pages debe estar configurada como **GitHub Actions**.
