import { getCollection } from 'astro:content';

/** Case studies in display order. Drafts show in dev and are left out of production builds. */
export async function getWork() {
  const all = await getCollection('work', ({ data }) => import.meta.env.DEV || !data.draft);
  return all.sort((a, b) => a.data.order - b.data.order);
}
