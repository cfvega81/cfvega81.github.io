import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const proyectos = defineCollection({
  loader: glob({ pattern: '**/[^_]*.md', base: './src/content/proyectos' }),
  schema: z.object({
    locale: z.enum(['en', 'es']),
    title: z.string(),
    description: z.string(),
    date: z.coerce.date(),
    role: z.string().optional(),
    stack: z.array(z.string()).default([]),
    aiAssisted: z.boolean().default(false),
    featured: z.boolean().default(false),
    link: z.string().url().optional(),
    repo: z.string().url().optional(),
  }),
});

const notas = defineCollection({
  loader: glob({ pattern: '**/[^_]*.md', base: './src/content/notas' }),
  schema: z.object({
    locale: z.enum(['en', 'es']),
    title: z.string(),
    description: z.string(),
    date: z.coerce.date(),
    tags: z.array(z.string()).default([]),
    draft: z.boolean().default(false),
  }),
});

export const collections = { proyectos, notas };
