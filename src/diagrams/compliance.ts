import type { DiagramData } from './types';

const W = 140;
const H = 56;
const Y = 104;
const G = 172;

export const compliance: DiagramData = {
  id: 'dg-compliance',
  width: 1060,
  height: 220,
  title: 'Compliance tool architecture (anonymized)',
  desc: 'Left to right: upload evidence in Arabic or English, evidence extraction with Haiku, policy matching with Sonnet, comparison, blind evaluation, and a bilingual report. A budget guard (per-call budget, 150k-token input cap, daily cap) wraps the four agent steps.',
  nodes: [
    { id: 'upload', x: 16, y: Y, w: W, h: H, lines: ['Upload evidence', '(AR/EN)'], steps: [1] },
    { id: 'extract', x: 16 + G + 16, y: Y, w: W, h: H, lines: ['Evidence extraction', '(Haiku)'], steps: [2] },
    { id: 'match', x: 16 + 2 * G + 16, y: Y, w: W, h: H, lines: ['Policy matching', '(Sonnet)'], steps: [3] },
    { id: 'compare', x: 16 + 3 * G + 16, y: Y, w: W, h: H, lines: ['Comparison'], steps: [4] },
    { id: 'blind', x: 16 + 4 * G + 16, y: Y, w: W, h: H, lines: ['Blind evaluation'], steps: [5] },
    { id: 'report', x: 16 + 5 * G + 32, y: Y, w: W, h: H, lines: ['Bilingual report'], steps: [6] },
  ],
  edges: [
    { from: 'upload', to: 'extract', steps: [1, 2], flow: true },
    { from: 'extract', to: 'match', steps: [2, 3], flow: true },
    { from: 'match', to: 'compare', steps: [3, 4], flow: true },
    { from: 'compare', to: 'blind', steps: [4, 5], flow: true },
    { from: 'blind', to: 'report', steps: [5, 6], flow: true },
  ],
  groups: [
    {
      x: 16 + G,
      y: 56,
      w: 4 * G,
      h: 136,
      label: 'BUDGET GUARD: PER-CALL BUDGET · 150K-TOKEN INPUT CAP · DAILY CAP',
    },
  ],
  steps: [
    { n: 1, label: '1 Upload evidence (AR/EN)' },
    { n: 2, label: '2 Evidence extraction (Haiku)' },
    { n: 3, label: '3 Policy matching (Sonnet)' },
    { n: 4, label: '4 Comparison' },
    { n: 5, label: '5 Blind evaluation' },
    { n: 6, label: '6 Bilingual report' },
  ],
  notes: ['Budget guard around steps 2–5: per-call budget · 150k-token input cap · daily cap.'],
  caption: 'Four Claude agents between upload and report, all inside one budget guard.',
};
