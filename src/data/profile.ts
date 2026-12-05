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

export const bio =
  "I'm Hasnat, a backend and AI engineer. For 4 years I've built software for clients in the US and the Middle East. I started as a full-stack engineer on an AI-writing SaaS, where I shipped AI tools, billing and a Chrome extension for a US client over two and a half years. Today I'm a Forward Deployed Engineer: I join client teams at the first discovery call and build the AI system myself, through demos, rollout and handover. Most of my recent work is voice and agents: live captions in English, Urdu and Punjabi, call scoring, voice autopilots, and multi-agent Claude pipelines with hard cost limits. I'm looking for backend and AI roles with German teams, remote now and relocating later. I'm learning German (A2). Outside client work I build small tools, like an Android app that helps people who can't easily tap the screen skip YouTube ads.";

/** Newest first. `summary` is drawn from the bio; TODO where the spec gives nothing. */
export const experience = [
  {
    dates: 'May 2026 – now',
    role: 'Forward Deployed Engineer',
    company: 'Devsloop',
    summary:
      'I join client teams at the first discovery call and build the AI system myself, through demos, rollout and handover.',
    tags: ['Claude API', 'MCP', 'Asterisk', 'Speech-to-text'],
  },
  {
    dates: 'Feb 2025 – Apr 2026',
    role: 'Software Engineer',
    summary: 'Full-stack engineer on an AI-writing SaaS for a US client: AI tools, billing and a Chrome extension.',
    tags: ['TypeScript', 'Node.js', 'Google Cloud'],
  },
  {
    dates: 'Feb 2024 – Feb 2025',
    role: 'Associate Software Engineer',
    summary: 'Full-stack engineer on an AI-writing SaaS for a US client. TODO: owner to add a 2-line summary.',
    tags: ['TypeScript', 'Node.js'],
  },
  {
    dates: 'Sep – Nov 2022',
    role: 'Cloud Development Intern',
    company: 'RadicalX',
    summary: 'TODO: owner to add a 2-line summary.',
    tags: [],
  },
  {
    dates: 'Aug – Sep 2020',
    role: 'Web Intern',
    company: 'Interns Pakistan',
    summary: 'TODO: owner to add a 2-line summary.',
    tags: [],
  },
] as const;

export const education = {
  degree: 'BS Software Engineering',
  school: 'The Superior University',
  dates: '2018 – 2022',
};

export const sideProjects = [
  { name: 'git-ops', text: 'An open-source Claude Code plugin with 4 git slash commands.' },
  {
    name: 'Auto Skip',
    text: "An Android app (Kotlin, accessibility) that helps people who can't easily tap the screen skip YouTube ads.",
  },
] as const;
