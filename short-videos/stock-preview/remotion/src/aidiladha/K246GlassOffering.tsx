import React from 'react';
import {H, mulberry32, TAU, W, wave} from '../lib';
import {Ctx, P2, pol} from '../ramadan/M201CompassConstruct';
import {at, E, glow, lin, P, Pg, rad, Scene} from './K201ParcelFold';

/** Kaca warna: mangkuk sedekah, gandum dan roti di bawah sinaran; cahaya merentas panel, bayang berwarna di lantai. */
const LEAD = '#17120f', CX = 960, CY = 590;
type Pc = {d: string; c: [number, number, number]; k: number; p: number; x: number; y: number}; const PCS: Pc[] = [];
const add = (p: P2[], c: [number, number, number], k = 1, ph = 0) => { const x = p.reduce((a, b) => a + b[0], 0) / p.length, y = p.reduce((a, b) => a + b[1], 0) / p.length; PCS.push({d: 'M' + p.map(([a, b]) => `${a.toFixed(1)} ${b.toFixed(1)}`).join('L') + 'Z', c, k, p: ph, x, y}); };
const addD = (d: string, c: [number, number, number], x: number, y: number, k = 1, ph = 0) => PCS.push({d, c, k, p: ph, x, y});
(() => {
  const r = mulberry32(12), j = (c: [number, number, number]): [number, number, number] => { const q = (r() - 0.5) * 34; return [c[0] + q, c[1] + q, c[2] + q]; }; const N = 20, SKY: [number, number, number][] = [[28, 78, 156], [44, 118, 178], [24, 60, 128], [76, 150, 190]], GO: [number, number, number][] = [[250, 190, 70], [240, 150, 50], [255, 214, 110]];
  for (let i = 0; i < N; i++) { const a0 = Math.PI + (i / N) * Math.PI, a1 = Math.PI + ((i + 1) / N) * Math.PI, RR = [150, 290, 430, 590, 780, 1180]; for (let q = 0; q < RR.length - 1; q++) { const s = q % 2 ? 0.5 * (a1 - a0) : 0; const A = a0 + s * 0, B = a1 + s * 0; add([pol(RR[q], A, CX, CY), pol(RR[q], B, CX, CY), pol(RR[q + 1], B, CX, CY), pol(RR[q + 1], A, CX, CY)], j(i % 2 ? (q < 2 ? GO[(i + q) % 3] : SKY[(i + q) % 4]) : q < 3 ? GO[(i + q) % 3] : [196, 52, 62]), 1, i / N); } }
  const hills: [number, number, number][] = [[38, 128, 84], [64, 158, 92], [28, 100, 78], [110, 176, 86]]; for (let q = 0; q < 4; q++) for (let i = 0; i < 13; i++) { const y = (v: number, u: number) => CY + v * 126 + 26 * Math.sin(u * 1.1 + v * 1.7) * (v > 0 ? 1 : 0), x0 = i * 160, x1 = (i + 1) * 160, s = q % 2 ? 80 : 0; add([[x0 - s, y(q, i - s / 160)], [x1 - s, y(q, i + 1 - s / 160)], [x1 - (q % 2 ? 0 : -0) - (s ? 0 : 0) - s, y(q + 1, i + 1 - s / 160)], [x0 - s, y(q + 1, i - s / 160)]], j(hills[(q + i) % 4]), 1, i / 12); }
})();
const FG: Pc[] = (() => { const keep = PCS.length; const am: [number, number, number][] = [[214, 120, 52], [232, 150, 66], [190, 92, 44]];
  add([[CX - 90, CY - 60], [CX + 90, CY - 60], [CX + 60, CY], [CX - 60, CY]], am[2], 1, 0.5);
  // roti bulat tiga
  for (const [x, y, s] of [[-150, -70, 1], [150, -70, 1], [0, -124, 1.12]] as const) for (let i = 0; i < 4; i++) { const w = 124 * s, u0 = -w + (i * w) / 2, u1 = u0 + w / 2, h = (u: number) => -Math.sqrt(Math.max(0, 1 - (u / w) ** 2)) * 92 * s; add([[CX + x + u0, CY + y + 76], [CX + x + u0, CY + y + 76 + h(u0)], [CX + x + (u0 + u1) / 2, CY + y + 76 + h((u0 + u1) / 2)], [CX + x + u1, CY + y + 76 + h(u1)], [CX + x + u1, CY + y + 76]], am[(i + (x > 0 ? 1 : 0)) % 3], 1.1, i / 4); }
  // mangkuk
  const rb: [number, number, number][] = [[176, 28, 48], [208, 44, 58], [148, 20, 44]]; for (let q = 0; q < 3; q++) for (let i = 0; i < 6; i++) { const w = [360, 330, 236, 110][q], w2 = [360, 330, 236, 110][q + 1], y0 = [0, 46, 146, 226][q], y1 = [0, 46, 146, 226][q + 1]; add([[CX - w + (i * w) / 3, CY + y0], [CX - w + ((i + 1) * w) / 3, CY + y0], [CX - w2 + ((i + 1) * w2) / 3, CY + y1], [CX - w2 + (i * w2) / 3, CY + y1]], q === 0 ? [246, 186, 72] : rb[(q + i) % 3], 1.05, i / 6); } add([[CX - 130, CY + 226], [CX + 130, CY + 226], [CX + 170, CY + 270], [CX - 170, CY + 270]], [246, 186, 72], 1, 0.2);
  return PCS.splice(keep); })();
const wheat = (g: Ctx, s: number, t: number) => { for (let k = 0; k < 4; k++) at(g, CX + s * (450 + k * 62), CY + 330, () => { const L = 420 + k * 54 - (k % 2) * 60; P(g, `M0 0C${s * 14} ${-L * 0.4} ${-s * 10} ${-L * 0.7} 0 ${-L}`, null, LEAD, 13); P(g, `M0 0C${s * 14} ${-L * 0.4} ${-s * 10} ${-L * 0.7} 0 ${-L}`, null, '#d9a441', 5); for (let i = 0; i < 6; i++) for (const q of [-1, 1]) at(g, 0, -L + 28 + i * 34, () => P(g, 'M0 0C8 -20 30 -32 46 -30C44 -12 24 4 0 0Z', i % 2 ? '#f6c253' : '#e59a35', LEAD, 6), 0, q, 1); P(g, `M0 ${-L}C-14 ${-L - 22} -10 ${-L - 46} 0 ${-L - 60}C10 ${-L - 46} 14 ${-L - 22} 0 ${-L}Z`, '#ffd67a', LEAD, 6); }, s * (0.05 + k * 0.05) + 0.018 * wave(t, 1, k / 5)); };
const dr = (g: Ctx, t: number) => {
  const sweep = (x: number, y: number) => Math.max(0, wave(t, 1, -(x + y * 0.4) / 2100)) ** 3 + 0.5 * Math.max(0, wave(t, 2, -(x - y) / 2600)) ** 4; const put = (q: Pc) => { const l = 0.72 + 0.62 * sweep(q.x, q.y) + 0.07 * wave(t, 2, q.p); const f = (m: number) => `rgb(${q.c.map((v) => Math.max(0, Math.min(255, v * l * m * q.k)).toFixed(0)).join(',')})`; P(g, q.d, lin(g, q.x - 90, q.y - 90, q.x + 90, q.y + 90, f(1.2), f(0.82)), LEAD, 7); };
  PCS.forEach(put); wheat(g, -1, t); wheat(g, 1, t); FG.forEach(put); const pulse = 0.5 + 0.5 * wave(t, 2); at(g, CX, CY - 330, () => { glow(g, 0, 0, 300, '255,236,170', 0.4 + 0.25 * pulse); P(g, 'M0 66C-98 -4 -66 -76 0 -36C66 -76 98 -4 0 66Z', `rgb(${206 + 40 * pulse},${46 + 30 * pulse},62)`, LEAD, 9, false); P(g, 'M0 -36V66M-62 -10L62 -10', null, LEAD, 6); }, 0, 1.25);
  glow(g, CX, CY - 60, 900, '255,226,150', 0.12 + 0.05 * wave(t, 1)); g.strokeStyle = LEAD; g.lineWidth = 44; g.strokeRect(0, 0, W, H); g.strokeStyle = '#4a3b30'; g.lineWidth = 6; g.strokeRect(24, 24, W - 48, H - 48); for (let i = 0; i < 40; i++) { const u = (t + i / 40) % 1, x = 80 + ((i * 263) % 1760); E(g, x + 40 * u, 1000 - u * 900, 2.4, 2.4, `rgba(255,240,200,${0.55 * Math.sin(u * Math.PI)})`); }
};
export const K246GlassOffering: React.FC = () => <Scene bg={LEAD} dr={dr} grain={0.12} />;
