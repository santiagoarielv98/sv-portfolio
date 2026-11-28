import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

/**
 * Casos de estudio. El frontmatter sigue proyectos/plantillas/caso-de-estudio.md.
 */
const proyectos = defineCollection({
  loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/proyectos' }),
  schema: z.object({
    titulo: z.string(),
    resumen: z.string(),
    estado: z.enum(['en-curso', 'publicado', 'planificado']),
    fecha: z.coerce.date(),
    stack: z.array(z.string()).default([]),
    conceptos: z.array(z.string()).default([]),
    repo: z.url().optional(),
    demo: z.url().optional(),
    destacado: z.boolean().default(false),
  }),
});

export const collections = { proyectos };
