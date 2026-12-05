import { callCenter } from './call-center';
import { compliance } from './compliance';
import { aiWriting } from './ai-writing';
import type { DiagramData } from './types';

/** Diagram per case study (`work` entry id) */
export const diagramsByWork: Record<string, DiagramData> = {
  'call-center-ai': callCenter,
  'compliance-agents': compliance,
  'ai-writing-saas': aiWriting,
};
