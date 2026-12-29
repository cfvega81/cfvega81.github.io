---
locale: en
title: First sample note
description: A space for writing technical learnings in Markdown.
date: 2026-02-01
tags: [astro, architecture]
---

This is a sample note. You can edit or delete it once you start publishing your own content.

## Why write notes

Documenting technical decisions helps your future self and shows how you think. They do not need to be long: one clear idea per note is enough.

## How to add a note

Create a `.md` file in `src/content/notas/en/` with this front matter:

```yaml
---
locale: en
title: Note title
description: Short summary for listings and SEO
date: 2026-02-01
tags: [topic, topic]
draft: false
---
```

The file automatically appears at `/notes/`.
