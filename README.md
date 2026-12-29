# cfvega81.github.io

Portfolio personal de César F. Vega, construido con [Astro](https://astro.build) y publicado en GitHub Pages en https://cfvega81.github.io.

## Desarrollo

Requiere Node 20.19+ (el proyecto usa Astro 5 por compatibilidad con Node 20).

```bash
npm install
npm run dev      # servidor local en http://localhost:4321
npm run build    # genera dist/
npm run preview  # previsualiza el build
```

## Estructura

- `src/data/site.ts` — datos personales, navegación y redes.
- `src/data/experience.ts` — trayectoria profesional (timeline).
- `src/content/proyectos/` — un `.md` por proyecto.
- `src/content/notas/` — un `.md` por nota.
- `src/layouts/BaseLayout.astro` — layout, header, footer y tema claro/oscuro.
- `src/styles/global.css` — sistema visual (colores, tipografía, componentes).
- `.github/workflows/deploy.yml` — build y deploy automático a GitHub Pages.

## Publicación

Cada push a `main` ejecuta el workflow y publica el sitio. En GitHub, la fuente de Pages debe estar configurada como **GitHub Actions**.
