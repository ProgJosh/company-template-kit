import { getCollection } from 'astro:content';

/** All news stories, newest first. */
export async function getSortedNews() {
  return (await getCollection('news')).sort((a, b) => b.data.date.getTime() - a.data.date.getTime());
}

export const newsHref = (id: string) => `/news/${id}`;

export const formatDate = (date: Date) =>
  date.toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric', timeZone: 'UTC' });
