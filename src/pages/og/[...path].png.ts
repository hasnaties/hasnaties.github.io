/** Open Graph images (1200×630 PNG) for every page, generated at build time. Drafts get none. */
import type { APIRoute } from 'astro';
import { renderOg, type OgSpec } from '../../lib/og';
import { getWork, getWins, getPosts } from '../../lib/content';
import { site } from '../../site.config';

export async function getStaticPaths() {
  const [work, wins, posts] = await Promise.all([getWork(), getWins(), getPosts()]);
  const pages: { path: string; spec: OgSpec }[] = [
    {
      path: 'home',
      spec: { eyebrow: site.eyebrow, title: site.headline },
    },
    {
      path: 'work',
      spec: { eyebrow: 'Work', title: 'Case studies and Wins: voice, speech-to-text and Claude agents' },
    },
    { path: 'about', spec: { eyebrow: 'About', title: `${site.name}, ${site.role}` } },
    { path: 'writing', spec: { eyebrow: 'Writing', title: 'Notes on backend and AI engineering' } },
    { path: 'privacy', spec: { eyebrow: 'Privacy', title: 'No cookies, no ads, no other trackers' } },
    ...work.map((w) => {
      const m = w.data.metrics[0];
      return {
        path: `work/${w.id}`,
        spec: {
          eyebrow: w.data.eyebrow,
          title: w.data.title,
          metric: m ? { value: `${m.value} ${m.label}`, badge: m.badge, size: 40 } : undefined,
        },
      };
    }),
    ...wins.map((w) => ({
      path: `wins/${w.id}`,
      spec: { eyebrow: 'Win', title: w.data.title, metric: { value: w.data.result, badge: w.data.badge, size: 32 } },
    })),
    ...posts.map((p) => ({
      path: `writing/${p.id}`,
      spec: { eyebrow: 'Writing', title: p.data.title, metric: { value: '0.3 s median, English captions', badge: 'Benchmark', size: 36 } },
    })),
  ];
  return pages.map((p) => ({ params: { path: p.path }, props: { spec: p.spec } }));
}

export const GET: APIRoute = async ({ props }) => {
  const png = await renderOg((props as { spec: OgSpec }).spec);
  return new Response(new Uint8Array(png), { headers: { 'Content-Type': 'image/png' } });
};
