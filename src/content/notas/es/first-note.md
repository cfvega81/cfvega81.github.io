---
locale: es
title: Primera nota de ejemplo
description: Un espacio para escribir aprendizajes técnicos en Markdown.
date: 2026-02-01
tags: [astro, arquitectura]
---

Esta es una nota de ejemplo. Podés editarla o borrarla cuando empieces a publicar contenido propio.

## Por qué escribir notas

Documentar decisiones técnicas ayuda a tu yo del futuro y también muestra cómo pensás. No hace falta que sean textos largos: una idea clara por nota alcanza.

## Cómo agregar una nota

Creá un archivo `.md` en `src/content/notas/es/` con este front matter:

```yaml
---
locale: es
title: Título de la nota
description: Resumen breve para listados y SEO
date: 2026-02-01
tags: [tema, tema]
draft: false
---
```

El archivo aparece automáticamente en `/es/notas/`.
