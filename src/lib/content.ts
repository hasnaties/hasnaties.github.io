import { getCollection, type CollectionEntry } from 'astro:content';

/** Drafts show in `astro dev` only; production builds never include them. */
const visible = (e: { data: { draft: boolean } }) => !import.meta.env.PROD || !e.data.draft;

export async function getWork() {
  return (await getCollection('work', visible)).sort((a, b) => a.data.order - b.data.order);
}

export async function getWins() {
  return (await getCollection('wins', visible)).sort((a, b) => a.data.order - b.data.order);
}

export async function getPosts() {
  return (await getCollection('writing', visible)).sort(
    (a, b) => b.data.date.valueOf() - a.data.date.valueOf(),
  );
}

/** Parent label + link for a Win: case-study short name, or the plain label. */
export function winParent(win: CollectionEntry<'wins'>, work: CollectionEntry<'work'>[]) {
  const cs = work.find((w) => w.id === win.data.parent);
  return cs
    ? { label: cs.data.short, href: `/work/${cs.id}/` }
    : { label: win.data.parent, href: undefined };
}

export const formatMonth = (d: Date) =>
  d.toLocaleDateString('en-GB', { month: 'short', year: 'numeric', timeZone: 'UTC' });

export const formatDate = (d: Date) =>
  d.toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric', timeZone: 'UTC' });
