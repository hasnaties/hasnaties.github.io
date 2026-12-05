import type { DiagramData } from './types';

const W = 124;
const H = 56;
const Y = 120;

export const callCenter: DiagramData = {
  id: 'dg-call-center',
  width: 1060,
  height: 420,
  title: 'Call-center AI architecture (anonymized)',
  desc: 'Left to right: caller over PSTN or WebRTC, Asterisk, audio stream, language router, then Moonshine v2 for English or IndicConformer for Urdu and Punjabi, live captions, and the agent screen. From live captions: live agent assist, a win-probability gauge on Groq, and a voice autopilot. After the call: call scoring with a self-hosted Qwen 2.5 7B.',
  nodes: [
    { id: 'caller', x: 16, y: Y, w: W, h: H, lines: ['Caller', '(PSTN / WebRTC)'], steps: [1] },
    { id: 'asterisk', x: 164, y: Y, w: W, h: H, lines: ['Asterisk', '(AMI/AGI/PJSIP)'], steps: [2] },
    { id: 'audio', x: 312, y: Y, w: W, h: H, lines: ['Audio stream'], steps: [3] },
    { id: 'router', x: 460, y: Y, w: W, h: H, lines: ['Language router'], steps: [4] },
    { id: 'moon', x: 608, y: Y - 72, w: W, h: H, lines: ['Moonshine v2', '(EN)'], steps: [5] },
    { id: 'indic', x: 608, y: Y + 72, w: W, h: H, lines: ['IndicConformer', '(UR, PA)'], steps: [5] },
    { id: 'captions', x: 756, y: Y, w: W, h: H, lines: ['Live captions'], steps: [6] },
    { id: 'screen', x: 920, y: Y, w: W, h: H, lines: ['Agent screen'], steps: [7] },
    { id: 'assist', x: 460, y: 340, w: 140, h: H, lines: ['Live agent assist'], steps: [6] },
    { id: 'gauge', x: 616, y: 340, w: 150, h: H, lines: ['Win-probability', 'gauge (Groq)'], steps: [6] },
    {
      id: 'autopilot',
      x: 782,
      y: 340,
      w: 262,
      h: H,
      lines: ['Voice autopilot', '(LLM persona → Groq TTS → caller)'],
      steps: [6],
    },
    { id: 'qwen', x: 32, y: 340, w: 236, h: H, lines: ['Qwen 2.5 7B call scoring', '(self-hosted)'], steps: [] },
  ],
  edges: [
    { from: 'caller', to: 'asterisk', steps: [1, 2], flow: true },
    { from: 'asterisk', to: 'audio', steps: [2, 3], flow: true },
    { from: 'audio', to: 'router', steps: [3, 4], flow: true },
    { from: 'router', to: 'moon', steps: [4, 5], flow: true },
    { from: 'router', to: 'indic', steps: [4, 5], flow: true },
    { from: 'moon', to: 'captions', steps: [5, 6], flow: true },
    { from: 'indic', to: 'captions', steps: [5, 6], flow: true },
    { from: 'captions', to: 'screen', steps: [6, 7], flow: true },
    { from: 'captions', to: 'assist', steps: [6] },
    { from: 'captions', to: 'gauge', steps: [6] },
    { from: 'captions', to: 'autopilot', steps: [6] },
  ],
  groups: [
    { x: 444, y: 300, w: 612, h: 112, label: 'FROM LIVE CAPTIONS' },
    { x: 16, y: 300, w: 268, h: 112, label: 'AFTER THE CALL' },
  ],
  steps: [
    { n: 1, label: '1 Caller (PSTN / WebRTC)' },
    { n: 2, label: '2 Asterisk (AMI/AGI/PJSIP)' },
    { n: 3, label: '3 Audio stream' },
    { n: 4, label: '4 Language router' },
    { n: 5, label: '5a Moonshine v2 (EN)' },
    { n: 5, label: '5b IndicConformer (UR, PA)' },
    { n: 6, label: '6 Live captions' },
    { n: 7, label: '7 Agent screen' },
  ],
  notes: [
    'From live captions: live agent assist; win-probability gauge (Groq); voice autopilot (LLM persona → Groq TTS → caller).',
    'After the call: Qwen 2.5 7B call scoring (self-hosted).',
  ],
  caption:
    'Live captions on CPU only: caller audio is routed by language to Moonshine v2 or IndicConformer, then shown on the agent screen.',
};
