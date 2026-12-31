import React from 'react';
import {AbsoluteFill} from 'remotion';
import {TAU} from '../lib';
import {Ctx, Cv, Grain, P2, pol} from './M201CompassConstruct';

/** Roda gear 60 gigi bergolek dalam gelang 96 gigi: tiga pen melukis bintang lapan serentak. */
const C: P2 = [735, 540], M = 4.45, NR = 96, NW = 60, R = NR * M, RW = NW * M;
const PENS = [{d: 0.86, c: '#ff2e88', w: 5}, {d: 0.58, c: '#1f6bff', w: 5}, {d: 0.3, c: '#ffb000', w: 5}];
const ctr = (u: number): P2 => pol(R - RW, u * TAU * 5 - 1, ...C), rot = (u: number) => -u * TAU * 3 + 0.3;
const at = (u: number, d: number): P2 => pol(RW * d, rot(u), ...ctr(u));
const teeth = (g: Ctx, n: number, r: number, h: number, a: number, c: P2) => { for (let i = 0; i < n; i++) for (const [q, rr] of [[-0.5, r - h], [-0.2, r + h], [0.2, r + h], [0.5, r - h]] as const) { const p = pol(rr, a + ((i + q) * TAU) / n, ...c); i || q > -0.5 ? g.lineTo(...p) : g.moveTo(...p); } g.closePath(); };
const draw = (g: Ctx, t: number) => {
  g.lineCap = 'butt'; g.lineJoin = 'round'; const N = 1200, B = 100;
  for (const p of PENS) for (let b = 0; b < B; b++) { // jejak: baru pekat, lama pudar
    const o = Math.min(1, ((b + 1) / B) ** 0.7), u0 = t + b / B; g.beginPath(); for (let k = 0; k <= N / B; k++) { const q = at(u0 + k / N, p.d); k ? g.lineTo(...q) : g.moveTo(...q); } g.strokeStyle = p.c; g.globalAlpha = o * 0.95; g.lineWidth = p.w; g.stroke();
  }
  g.globalAlpha = 1;
  // gelang
  const ring = (dx: number, dy: number, f: string, st?: string) => { const c: P2 = [C[0] + dx, C[1] + dy]; g.beginPath(); g.arc(...c, R + 62, 0, TAU); teeth(g, NR, R, 5.5, -1 + Math.PI / NR, c); g.fillStyle = f; g.fill('evenodd'); if (st) { g.strokeStyle = st; g.lineWidth = 2; g.stroke(); } };
  g.save(); g.filter = 'blur(7px)'; ring(12, 16, 'rgba(40,40,90,0.28)'); g.restore(); ring(0, 0, 'rgba(120,226,232,0.52)', 'rgba(16,120,140,0.75)');
  g.strokeStyle = 'rgba(255,255,255,0.85)'; g.lineWidth = 4; g.beginPath(); g.arc(...C, R + 54, 3.4, 5.1); g.stroke(); g.lineWidth = 2; g.beginPath(); g.arc(...C, R + 54, 5.3, 6.6); g.stroke();
  for (let i = 0; i < 48; i++) { const a = (i * TAU) / 48; g.beginPath(); g.moveTo(...pol(R + 22, a, ...C)); g.lineTo(...pol(R + (i % 6 ? 32 : 44), a, ...C)); g.strokeStyle = 'rgba(10,90,110,0.55)'; g.lineWidth = i % 6 ? 1.6 : 3; g.stroke(); }
  for (let i = 0; i < 4; i++) { const p = pol(R + 36, (i * TAU) / 4 + 0.39, ...C); g.beginPath(); g.arc(...p, 11, 0, TAU); g.fillStyle = '#e8483a'; g.fill(); g.beginPath(); g.arc(p[0] - 3, p[1] - 4, 4, 0, TAU); g.fillStyle = 'rgba(255,255,255,0.8)'; g.fill(); }
  // roda
  const c = ctr(t), a = rot(t);
  const wheel = (dx: number, dy: number, f: string, st?: string) => { const k: P2 = [c[0] + dx, c[1] + dy]; g.beginPath(); teeth(g, NW, RW - 1, 5.5, a, k); for (let i = 0; i < 22; i++) { const p = pol(RW * (0.12 + 0.034 * i), a + 0.55 + i * 0.82, ...k); g.moveTo(p[0] + 8, p[1]); g.arc(...p, 8, 0, TAU); } g.fillStyle = f; g.fill('evenodd'); if (st) { g.strokeStyle = st; g.lineWidth = 2; g.stroke(); } };
  g.save(); g.filter = 'blur(6px)'; wheel(9, 12, 'rgba(50,30,90,0.24)'); g.restore(); wheel(0, 0, 'rgba(196,150,255,0.36)', 'rgba(96,48,176,0.7)');
  g.strokeStyle = 'rgba(255,255,255,0.8)'; g.lineWidth = 4; g.beginPath(); g.arc(...c, RW - 16, 3.5, 4.9); g.stroke();
  for (const p of PENS) { const q = at(t, p.d); g.fillStyle = 'rgba(40,30,80,0.25)'; g.beginPath(); g.arc(q[0] + 8, q[1] + 10, 15, 0, TAU); g.fill(); g.fillStyle = '#fff'; g.beginPath(); g.arc(...q, 14, 0, TAU); g.fill(); g.fillStyle = p.c; g.beginPath(); g.arc(...q, 10.5, 0, TAU); g.fill(); g.fillStyle = 'rgba(255,255,255,0.85)'; g.beginPath(); g.arc(q[0] - 3.4, q[1] - 3.6, 3.2, 0, TAU); g.fill(); }
};
export const M212SpirographWheel: React.FC = () => (
  <AbsoluteFill style={{background: 'linear-gradient(135deg, #ffffff 0%, #f6f3fb 50%, #e3def0 100%)'}}>
    <svg width={1920} height={1080} style={{position: 'absolute'}}><path d={Array.from({length: 49}, (_, i) => `M${i * 40} 0V1080`).join('') + Array.from({length: 28}, (_, i) => `M0 ${i * 40}H1920`).join('')} stroke="#8d86c8" strokeOpacity={0.13} strokeWidth={1.2} /></svg>
    <Cv draw={draw} /><Grain o={0.07} />
  </AbsoluteFill>
);
