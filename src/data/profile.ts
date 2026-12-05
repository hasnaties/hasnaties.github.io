/** Copy from the spec (Sitemap & Content Plan), shared by Home and About. */

export const howIWork = [
  { step: 'Discovery', text: 'I join the first client call and turn the problem into a scoped plan.' },
  { step: 'Demo', text: 'A working slice within days, so decisions rest on something real.' },
  { step: 'Rollout', text: 'CI/CD, tests and cost limits before real users arrive.' },
  { step: 'Handover', text: 'Docs and walkthroughs so the team can run it without me.' },
] as const;

export const stack = [
  {
    group: 'AI',
    items: [
      'Claude API',
      'MCP',
      'multi-agent pipelines',
      'open-source speech-to-text (Moonshine, IndicConformer, faster-whisper, Vosk)',
      'self-hosted LLMs (Qwen via Ollama)',
      'Groq',
    ],
  },
  {
    group: 'Backend',
    items: ['TypeScript', 'Node.js', 'NestJS', 'Python', 'PHP', 'REST APIs', 'PostgreSQL', 'MongoDB'],
  },
  {
    group: 'Cloud & DevOps',
    items: [
      'Google Cloud (Cloud Run, Cloud Build, Pub/Sub, Secret Manager)',
      'Firebase',
      'Docker',
      'GitHub Actions',
    ],
  },
  { group: 'Telephony', items: ['Asterisk (AMI, AGI, PJSIP)', 'WebRTC'] },
] as const;
