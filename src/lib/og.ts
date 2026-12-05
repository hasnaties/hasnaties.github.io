/**
 * Build-time image helpers: Open Graph PNGs (satori → resvg), favicon and touch icon.
 * Colors are read from tokens.css so hex values still live in one place.
 */
import fs from 'node:fs';
import path from 'node:path';
import satori from 'satori';
import { Resvg } from '@resvg/resvg-js';

const root = process.cwd();

export const tokens: Record<string, string> = Object.fromEntries(
  [...fs.readFileSync(path.join(root, 'src/styles/tokens.css'), 'utf8').matchAll(/--([\w-]+):\s*(#[0-9a-fA-F]{3,8})\b/g)].map(
    (m) => [m[1], m[2]],
  ),
);

const font = (rel: string) => fs.readFileSync(path.join(root, 'node_modules', rel));
const fonts = [
  { name: 'Plex Sans', data: font('@fontsource/ibm-plex-sans/files/ibm-plex-sans-latin-600-normal.woff'), weight: 600 as const, style: 'normal' as const },
  { name: 'Plex Mono', data: font('@fontsource/ibm-plex-mono/files/ibm-plex-mono-latin-500-normal.woff'), weight: 500 as const, style: 'normal' as const },
];

type El = { type: string; props: Record<string, unknown> };
const h = (type: string, style: Record<string, unknown>, children?: unknown): El => ({
  type,
  props: { style, children },
});

export type OgSpec = {
  eyebrow: string;
  title: string;
  metric?: { value: string; badge?: string; size?: number };
};

export async function renderOg({ eyebrow, title, metric }: OgSpec): Promise<Buffer> {
  const t = tokens;
  const titleSize = title.length > 70 ? 52 : 64;
  const tree = h(
    'div',
    {
      width: '100%',
      height: '100%',
      boxSizing: 'border-box',
      display: 'flex',
      flexDirection: 'column',
      justifyContent: 'space-between',
      padding: 64,
      backgroundColor: t.bg,
      backgroundImage: `linear-gradient(to right, ${t.grid} 1px, transparent 1px), linear-gradient(to bottom, ${t.grid} 1px, transparent 1px)`,
      backgroundSize: '24px 24px',
      fontFamily: 'Plex Sans',
      color: t.text,
    },
    [
      h('div', { display: 'flex', flexDirection: 'column' }, [
        h('div', { fontFamily: 'Plex Mono', fontSize: 24, letterSpacing: '0.08em', color: t['text-2'], textTransform: 'uppercase' }, eyebrow),
        h('div', { marginTop: 24, fontSize: titleSize, fontWeight: 600, lineHeight: 1.15, letterSpacing: '-0.02em', maxWidth: 1072 }, title),
        ...(metric
          ? [
              h('div', { display: 'flex', alignItems: 'center', marginTop: 32, gap: 20 }, [
                h('div', { fontFamily: 'Plex Mono', fontSize: metric.size ?? 48, color: t.result, maxWidth: 820 }, metric.value),
                ...(metric.badge
                  ? [
                      h(
                        'div',
                        {
                          fontFamily: 'Plex Mono',
                          fontSize: 22,
                          letterSpacing: '0.08em',
                          padding: '6px 14px',
                          borderRadius: 8,
                          backgroundColor: t['caveat-bg'],
                          color: t['caveat-text'],
                        },
                        metric.badge.toUpperCase(),
                      ),
                    ]
                  : []),
              ]),
            ]
          : []),
      ]),
      h('div', { display: 'flex', justifyContent: 'space-between', alignItems: 'center' }, [
        h('div', { fontFamily: 'Plex Mono', fontSize: 26, color: t['text-2'] }, 'hasnaties.github.io'),
        h('div', { fontSize: 26, color: t.text }, 'Hasnat M.'),
      ]),
    ],
  );

  const svg = await satori(tree as never, { width: 1200, height: 630, fonts });
  return new Resvg(svg, { fitTo: { mode: 'width', value: 1200 } }).render().asPng();
}

/** Simple "H" monogram on the accent color. */
export function iconSvg(size = 64) {
  const t = tokens;
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${size}" height="${size}" viewBox="0 0 64 64"><rect width="64" height="64" rx="12" fill="${t.accent}"/><rect x="18" y="14" width="8" height="36" fill="${t.surface}"/><rect x="38" y="14" width="8" height="36" fill="${t.surface}"/><rect x="18" y="28" width="28" height="8" fill="${t.surface}"/></svg>`;
}

export function iconPng(size: number) {
  return new Resvg(iconSvg(size), { fitTo: { mode: 'width', value: size } }).render().asPng();
}
