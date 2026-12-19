import { getCollection } from 'astro:content';

/** All projects in Projects page order: `order` first, then newest, then by title. */
export async function getSortedProjects() {
  return (await getCollection('projects')).sort(
    (a, b) =>
      (a.data.order ?? Infinity) - (b.data.order ?? Infinity) ||
      b.data.year - a.data.year ||
      a.data.title.localeCompare(b.data.title),
  );
}

export const projectHref = (id: string) => `/projects/${id}`;
