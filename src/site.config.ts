/**
 * Site-wide values. Anything left as an empty string is not in the spec yet:
 * the UI shows a visible "TODO:" marker in its place (form and analytics stay off).
 */
export const site = {
  name: 'Hasnat M.',
  role: 'Backend & AI Engineer',
  url: 'https://hasnaties.github.io',
  titleSuffix: 'Hasnat M., Backend & AI Engineer',

  eyebrow: 'BACKEND & AI ENGINEER',
  headline:
    'I build the backend behind AI products: voice agents, live speech-to-text and Claude agent pipelines.',
  subline:
    '4 years shipping software for US and Middle East clients, from the first discovery call to handover.',
  status: [
    'Gujranwala, Pakistan',
    'Open to remote roles with German teams, relocating later',
    'Notice ≤ 1 month',
    'German A2 (learning)',
  ],

  cv: '/cv.pdf',

  // TODO: owner to supply
  email: '',
  linkedin: '',
  github: '',
  booking: '', // Cal.com 20-min event
  web3formsKey: '', // public by design
  umamiWebsiteId: '',

  certificates: [
    { name: 'Claude API', url: '' },
    { name: 'Claude Code', url: '' },
    { name: 'MCP', url: '' },
    { name: 'Agent Skills', url: '' },
  ],
} as const;

export const nav = [
  { href: '/work/', label: 'Work' },
  { href: '/writing/', label: 'Writing' },
  { href: '/about/', label: 'About' },
] as const;
