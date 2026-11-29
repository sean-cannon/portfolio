import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

/**
 * Case studies. One MDX file per study in src/content/work/.
 * The frontmatter is the 60-second version; the body is the depth.
 */
const work = defineCollection({
  loader: glob({ pattern: '**/*.mdx', base: './src/content/work' }),
  schema: z.object({
    title: z.string(),
    /** One sentence: what it was and who it was for. */
    summary: z.string(),
    role: z.string(),
    timeline: z.string(),
    /** One sentence: what changed because of the work. */
    outcome: z.string(),
    /** Extra title-block cells, e.g. scale or team. */
    facts: z.array(z.object({ label: z.string(), value: z.string(), todo: z.boolean().optional() })).default([]),
    tags: z.array(z.string()).default([]),
    /** Spot colours for this study's figures and index mark, one per theme. */
    spot: z.object({ light: z.string(), dark: z.string() }).optional(),
    order: z.number().default(99),
    /** Drafts build locally but are left out of production builds. */
    draft: z.boolean().default(false),
    /** Frontmatter fields that are still placeholders: 'summary' | 'outcome' | 'role' | 'timeline'. */
    todo: z.array(z.string()).default([]),
  }),
});

export const collections = { work };
