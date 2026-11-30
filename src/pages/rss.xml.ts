import rss from '@astrojs/rss';
import { getCollection } from 'astro:content';
import type { APIContext } from 'astro';
import { SITE } from '../data/site';

export async function GET(context: APIContext) {
  const notes = (await getCollection('notes')).sort((a, b) =>
    b.data.date.localeCompare(a.data.date),
  );
  return rss({
    title: SITE.title,
    description: SITE.description,
    site: context.site ?? SITE.url,
    items: notes.map((note) => ({
      title: note.data.title,
      description: note.data.summary,
      pubDate: new Date(note.data.date),
      link: `/notes/${note.id}/`,
    })),
  });
}
