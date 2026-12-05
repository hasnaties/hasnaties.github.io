import { site } from '../site.config';

/** Schema.org Person (Home and About). sameAs lists only links that are set. */
export function personLd() {
  const sameAs = [site.linkedin, site.github].filter(Boolean);
  return {
    '@context': 'https://schema.org',
    '@type': 'Person',
    name: site.name,
    jobTitle: site.role,
    url: site.url,
    ...(sameAs.length ? { sameAs } : {}),
    knowsLanguage: ['en', 'de'],
  };
}

/** Schema.org Article (posts and case studies). */
export function articleLd(opts: {
  title: string;
  description: string;
  path: string;
  date: Date;
  image: string;
}) {
  return {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: opts.title,
    description: opts.description,
    url: new URL(opts.path, site.url).href,
    datePublished: opts.date.toISOString(),
    image: new URL(opts.image, site.url).href,
    author: { '@type': 'Person', name: site.name, url: site.url },
  };
}
