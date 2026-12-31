import React from 'react';
import {AbsoluteFill} from 'remotion';
import {TAU, W, wave} from '../lib';
import {Ctx, Cv, Grain, P2, pol, poly, smooth} from './M201CompassConstruct';

/** Poster Bauhaus: lapan cakera lutsinar mengorbit, bertindih menjadi bunga kelopak kemudian berpisah. */
const C: P2 = [960, 432], COL = ['#e5322d', '#1e4fc2', '#f6b80c', '#12806f'];
const draw = (g: Ctx, t: number) => {
  g.fillStyle = '#f4ecd9'; g.fillRect(0, 0, W, 1080);
  // blok sudut tersusun grid
  const Q = 180, qd = (x: number, y: number, r: number, k: number, c: string) => { g.beginPath(); g.moveTo(x, y); g.arc(x, y, r, (k * TAU) / 4, ((k + 1) * TAU) / 4); g.closePath(); g.fillStyle = c; g.fill(); }, sp = (i: number) => (TAU / 4) * (smooth(((t * 4 + i * 0.13) % 1) / 0.5) + Math.floor(t * 4 + i * 0.13));
  const cell = (x: number, y: number, bg: string, i: number, d: () => void) => { g.save(); g.beginPath(); g.rect(x, y, Q, Q); g.clip(); g.fillStyle = bg; g.fillRect(x, y, Q, Q); g.translate(x + Q / 2, y + Q / 2); g.rotate(sp(i)); d(); g.restore(); };
  const quarter = (c: string, c2?: string) => () => { for (let r = 0; r < 1; r++) { qd(-Q / 2 - 40, -Q / 2 - 40, Q + 40, 0, c); if (c2) qd(-Q / 2 - 40, -Q / 2 - 40, Q * 0.6 + 30, 0, c2); } };
  const halves = (c: string, c2: string) => () => { g.fillStyle = c; g.beginPath(); g.arc(0, 0, Q * 0.42, 0, Math.PI); g.fill(); g.fillStyle = c2; g.beginPath(); g.arc(0, 0, Q * 0.42, Math.PI, TAU); g.fill(); };
  const bars = (c: string) => () => { g.fillStyle = c; for (let i = -4; i < 5; i += 2) g.fillRect(-Q, i * 20 - 10, 2 * Q, 20); };
  const L: [number, number, string, () => void][] = [[0, 0, '#17181c', quarter('#e5322d', '#f4ecd9')], [0, 1, '#f6b80c', bars('#17181c')], [0, 2, '#1e4fc2', halves('#f4ecd9', '#f6b80c')], [1, 0, '#1e4fc2', bars('#f4ecd9')], [1, 1, '#e5322d', quarter('#f6b80c', '#17181c')], [0, 3, '#12806f', quarter('#f4ecd9', '#e5322d')], [0, 4, '#17181c', bars('#e5322d')], [0, 5, '#f6b80c', quarter('#1e4fc2')]];
  L.forEach(([i, j, b, d], k) => { cell(i * Q, j * Q, b, k, d); cell(W - (i + 1) * Q, (5 - j) * Q, b, k + 3, d); });
  // rasuk hitam nipis
  g.fillStyle = '#17181c'; g.fillRect(470, 872, 980, 7); 
  // cakera
  g.globalCompositeOperation = 'multiply'; const d = 158 + 54 * wave(t, 1, 0.2), a0 = (t * TAU) / 2;
  for (let i = 0; i < 8; i++) { const p = pol(d, a0 + (i * TAU) / 8, ...C); g.beginPath(); g.arc(...p, 172, 0, TAU); g.fillStyle = COL[i % 4]; g.globalAlpha = 0.6; g.fill(); }
  g.globalAlpha = 1; g.globalCompositeOperation = 'source-over';
  const r = 42 + 14 * wave(t, 2); g.beginPath(); g.arc(...C, r + 13, 0, TAU); g.fillStyle = '#f4ecd9'; g.fill(); g.beginPath(); g.arc(...C, r, 0, TAU); g.fillStyle = '#17181c'; g.fill(); void poly;
};
export const M246BauhausCircles: React.FC = () => <AbsoluteFill><Cv draw={draw} /><Grain o={0.22} size={1.4} seed={6} /></AbsoluteFill>;
