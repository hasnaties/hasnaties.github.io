import type { APIRoute } from 'astro';
import { iconPng } from '../lib/og';

export const GET: APIRoute = () =>
  new Response(new Uint8Array(iconPng(180)), { headers: { 'Content-Type': 'image/png' } });
