import rss from '@astrojs/rss';
import type { APIContext } from 'astro';
import { getPosts } from '../lib/content';
import { site } from '../site.config';

export async function GET(context: APIContext) {
  const posts = await getPosts(); // drafts excluded in production
  return rss({
    title: `Writing · ${site.titleSuffix}`,
    description: 'Notes on backend and AI engineering by Hasnat M.',
    site: context.site ?? site.url,
    items: posts.map((p) => ({
      title: p.data.title,
      description: p.data.description,
      pubDate: p.data.date,
      link: `/writing/${p.id}/`,
    })),
    customData: '<language>en</language>',
  });
}
