import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const diagramSchema = z
  .object({
    caption: z.string().optional(),
    layers: z
      .array(
        z.object({
          id: z.string().min(1),
          label: z.string().min(1),
          detail: z.string().optional(),
          highlight: z.boolean().optional(),
        })
      )
      .min(1),
    relations: z
      .array(
        z.object({
          from: z.string().min(1),
          to: z.string().min(1),
          label: z.string().optional(),
        })
      )
      .default([]),
  })
  .superRefine((diagram, ctx) => {
    const ids = new Set<string>();
    diagram.layers.forEach((layer, index) => {
      if (ids.has(layer.id)) {
        ctx.addIssue({
          code: 'custom',
          message: `Duplicate diagram layer id "${layer.id}"`,
          path: ['layers', index, 'id'],
        });
      }
      ids.add(layer.id);
    });
    diagram.relations.forEach((relation, index) => {
      if (!ids.has(relation.from)) {
        ctx.addIssue({
          code: 'custom',
          message: `Unknown diagram relation source "${relation.from}"`,
          path: ['relations', index, 'from'],
        });
      }
      if (!ids.has(relation.to)) {
        ctx.addIssue({
          code: 'custom',
          message: `Unknown diagram relation target "${relation.to}"`,
          path: ['relations', index, 'to'],
        });
      }
    });
  });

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
    diagram: diagramSchema.optional(),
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
