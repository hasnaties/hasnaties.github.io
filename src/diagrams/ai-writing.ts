import type { DiagramData } from './types';

const W = 168;
const H = 56;
const Y = 48;
const G = 208;

export const aiWriting: DiagramData = {
  id: 'dg-ai-writing',
  width: 1060,
  height: 320,
  title: 'AI-writing SaaS architecture (anonymized)',
  desc: 'Left to right: web app (Next.js) and Chrome extension, APIs on Cloud Run, intent router, AI tools, LLM providers. Billing: Chargebee, Stripe and PayPal webhooks to Pub/Sub to accounts and seats. Analytics: PostHog.',
  nodes: [
    { id: 'web', x: 16, y: Y, w: W, h: H, lines: ['Web app (Next.js)', '+ Chrome extension'], steps: [1] },
    { id: 'api', x: 16 + G, y: Y, w: W, h: H, lines: ['APIs', '(Cloud Run)'], steps: [2] },
    { id: 'router', x: 16 + 2 * G, y: Y, w: W, h: H, lines: ['Intent router'], steps: [3] },
    { id: 'tools', x: 16 + 3 * G, y: Y, w: W, h: H, lines: ['AI tools'], steps: [4] },
    { id: 'llm', x: 16 + 4 * G, y: Y, w: W, h: H, lines: ['LLM providers'], steps: [5] },
    { id: 'hooks', x: 32, y: 228, w: 236, h: H, lines: ['Chargebee / Stripe /', 'PayPal webhooks'], steps: [] },
    { id: 'pubsub', x: 316, y: 228, w: 140, h: H, lines: ['Pub/Sub'], steps: [] },
    { id: 'seats', x: 504, y: 228, w: 160, h: H, lines: ['Accounts & seats'], steps: [] },
    { id: 'posthog', x: 776, y: 228, w: 160, h: H, lines: ['PostHog'], steps: [] },
  ],
  edges: [
    { from: 'web', to: 'api', steps: [1, 2], flow: true },
    { from: 'api', to: 'router', steps: [2, 3], flow: true },
    { from: 'router', to: 'tools', steps: [3, 4], flow: true },
    { from: 'tools', to: 'llm', steps: [4, 5], flow: true },
    { from: 'hooks', to: 'pubsub', steps: [] },
    { from: 'pubsub', to: 'seats', steps: [] },
  ],
  groups: [
    { x: 16, y: 188, w: 664, h: 112, label: 'BILLING' },
    { x: 760, y: 188, w: 192, h: 112, label: 'ANALYTICS' },
  ],
  steps: [
    { n: 1, label: '1 Web app (Next.js) + Chrome extension' },
    { n: 2, label: '2 APIs (Cloud Run)' },
    { n: 3, label: '3 Intent router' },
    { n: 4, label: '4 AI tools' },
    { n: 5, label: '5 LLM providers' },
  ],
  notes: [
    'Billing: Chargebee / Stripe / PayPal webhooks → Pub/Sub → accounts & seats.',
    'Analytics: PostHog.',
  ],
  caption:
    'Requests from the web app and Chrome extension go through one API layer on Cloud Run; billing events flow through Pub/Sub.',
};
