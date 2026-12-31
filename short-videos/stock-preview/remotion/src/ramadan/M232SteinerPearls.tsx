import React from 'react';
import {AbsoluteFill} from 'remotion';
import {TAU, wave} from '../lib';
import {css, Ctx, Cv, Grain, P2, poly, starPts} from './M201CompassConstruct';

/** Rantai Steiner: 14 mutiara sentiasa bersentuhan, bergolek antara dua bulatan dan berubah saiz; lompangnya berbentuk sabit. */
const N = 14, s = Math.sin(Math.PI / N), RHO = (1 - s) / (1 + s), D = 2.35; // D = jarak pusat songsangan
type Ci = {c: P2; r: number};
const inv = (c: P2, r: number): Ci => { const x = c[0] - D, y = c[1], k = x * x + y * y - r * r; return {c: [x / k, y / k], r: r / Math.abs(k)}; };
const O = inv([0, 0], 1), RR = 452, CX = 745, CY = 540, SC = RR / O.r, RO = -2.45;
const map = (q: Ci): Ci => { const x = (q.c[0] - O.c[0]) * SC, y = (q.c[1] - O.c[1]) * SC; return {c: [CX + x * Math.cos(RO) - y * Math.sin(RO), CY + x * Math.sin(RO) + y * Math.cos(RO)], r: q.r * SC}; };
const IN = map(inv([0, 0], RHO));
const chain = (t: number) => Array.from({length: N}, (_, i) => { const a = ((i + 2 * t) * TAU) / N; return map(inv([((1 + RHO) / 2) * Math.cos(a), ((1 + RHO) / 2) * Math.sin(a)], (1 - RHO) / 2)); });
const ringG = (g: Ctx, c: P2, r: number, w: number) => { const l = g.createConicGradient(-2.2, ...c); ['#fff3bf', '#c98f2c', '#6f430c', '#d9a53f', '#fff0b4', '#a86f1c', '#5d380a', '#e6b651', '#fff3bf'].forEach((k, i) => l.addColorStop(i / 8, k)); g.beginPath(); g.arc(...c, r, 0, TAU); g.strokeStyle = l; g.lineWidth = w; g.stroke(); g.strokeStyle = 'rgba(255,248,214,0.7)'; g.lineWidth = 1.6; g.beginPath(); g.arc(...c, r - w * 0.3, 0, TAU); g.stroke(); };
const draw = (g: Ctx, t: number) => {
  // alas satin dalam sabit
  g.beginPath(); g.arc(CX, CY, RR, 0, TAU); g.arc(...IN.c, IN.r, 0, TAU); const b = g.createLinearGradient(CX - RR, CY - RR, CX + RR, CY + RR); b.addColorStop(0, '#8c1c3a'); b.addColorStop(1, '#3a0618'); g.fillStyle = b; g.fill('evenodd');
  const sh = chain(t); for (const q of sh) { const l = g.createRadialGradient(q.c[0] + q.r * 0.24, q.c[1] + q.r * 0.34, q.r * 0.3, q.c[0] + q.r * 0.24, q.c[1] + q.r * 0.34, q.r * 1.1); l.addColorStop(0, 'rgba(20,0,8,0.8)'); l.addColorStop(1, 'rgba(20,0,8,0)'); g.fillStyle = l; g.beginPath(); g.arc(q.c[0] + q.r * 0.24, q.c[1] + q.r * 0.34, q.r * 1.1, 0, TAU); g.fill(); }
  // cakera dalam
  const d = g.createRadialGradient(IN.c[0] - IN.r * 0.4, IN.c[1] - IN.r * 0.45, IN.r * 0.1, ...IN.c, IN.r); d.addColorStop(0, '#6b1230'); d.addColorStop(1, '#2a0412'); g.beginPath(); g.arc(...IN.c, IN.r, 0, TAU); g.fillStyle = d; g.fill();
  for (const [k, n, o] of [[0.82, 16, 0.42], [0.6, 16, 0.55], [0.36, 8, 0.75]]) poly(g, starPts(n, IN.r * k, IN.r * k * (n === 16 ? 0.84 : 0.7), (t * TAU) / n * (k === 0.6 ? -1 : 1), ...IN.c), undefined, `rgba(236,190,96,${o})`, 2.4);
  ringG(g, IN.c, IN.r - 5, 11); ringG(g, [CX, CY], RR + 7, 15);
  for (const [i, q] of sh.entries()) {
    const [x, y] = q.c, r = q.r - 0.6, l = g.createRadialGradient(x - r * 0.34, y - r * 0.38, r * 0.04, x, y, r); l.addColorStop(0, '#ffffff'); l.addColorStop(0.22, '#fff6ee'); l.addColorStop(0.5, '#ecd6d0'); l.addColorStop(0.78, '#b8959c'); l.addColorStop(1, '#6a3f52'); g.fillStyle = l; g.beginPath(); g.arc(x, y, r, 0, TAU); g.fill();
    const ir = g.createLinearGradient(x - r, y + r, x + r, y - r), h = 0.12 + 0.06 * wave(t, 1, i / N); ir.addColorStop(0, `rgba(120,220,220,${h})`); ir.addColorStop(0.5, `rgba(255,190,210,${h})`); ir.addColorStop(1, `rgba(190,170,255,${h})`); g.fillStyle = ir; g.fill();
    g.beginPath(); g.arc(x, y, r * 0.86, 0.5, 1.7); g.strokeStyle = css([255, 214, 190], 0.5); g.lineWidth = r * 0.07; g.lineCap = 'round'; g.stroke(); g.beginPath(); g.ellipse(x - r * 0.36, y - r * 0.42, r * 0.19, r * 0.12, -0.7, 0, TAU); g.fillStyle = 'rgba(255,255,255,0.95)'; g.fill();
  }
};
export const M232SteinerPearls: React.FC = () => (
  <AbsoluteFill style={{background: 'radial-gradient(circle at 38% 42%, #b0385a 0%, #7c1838 42%, #3f0a1e 100%)'}}>
    <Cv res={0.1} style={{opacity: 0.6}} draw={(g) => { g.beginPath(); g.arc(CX + 26, CY + 36, RR + 20, 0, TAU); g.fillStyle = '#16020a'; g.fill(); }} />
    <Cv draw={draw} /><Grain o={0.07} size={1.2} seed={4} />
  </AbsoluteFill>
);
