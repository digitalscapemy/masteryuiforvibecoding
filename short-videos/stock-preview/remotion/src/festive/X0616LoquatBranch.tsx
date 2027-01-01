import React from 'react';
import {AbsoluteFill} from 'remotion';
import {mulberry32, wave} from '../lib';
import {bez, C2, Cv, Grain, ink, ring, rnd, TAU, Vig} from './k13';
/** sapuan gouache pendek mengikut bentuk */
const dab = (c: C2, x: number, y: number, l: number, w: number, a: number, col: string) => { c.save(); c.translate(x, y); c.rotate(a); c.fillStyle = col; c.beginPath(); c.moveTo(-l / 2, 0); c.bezierCurveTo(-l / 3, -w * 0.7, l / 3, -w * 0.6, l / 2, -w * 0.1); c.bezierCurveTo(l / 3, w * 0.6, -l / 4, w * 0.5, -l / 2, 0); c.fill(); c.restore(); };
const fruit = (c: C2, x: number, y: number, s: number, a: number, sd: number) => { const r = mulberry32(sd); c.save(); c.translate(x, y); c.rotate(a); const g = c.createRadialGradient(-s * 0.35, -s * 0.45, s * 0.1, 0, 0, s * 1.25); g.addColorStop(0, '#ffdc8c'); g.addColorStop(0.45, '#f9a437'); g.addColorStop(0.8, '#de6f1b'); g.addColorStop(1, '#a8481a'); c.fillStyle = g; c.beginPath(); c.ellipse(0, 0, s, s * 1.14, 0, 0, TAU); c.fill(); c.clip(); c.globalAlpha = 0.42;
  for (let i = 0; i < 150; i++) { const u = r() * 2 - 1, v = r() * 2 - 1; if (u * u + v * v > 1.05) continue; const li = 0.5 - 0.5 * (u * 0.6 + v * 0.75) + (r() - 0.5) * 0.09, k = li > 0.86 ? '#ffe7a6' : li > 0.66 ? '#fdbf55' : li > 0.44 ? '#f79a2c' : li > 0.24 ? '#e67a1e' : '#c55f1a'; dab(c, u * s, v * s * 1.14, s * 0.5, s * 0.2, Math.atan2(v, u) + 1.57, k); }
  c.globalAlpha = 1; c.fillStyle = '#5a2a12'; for (let i = 0; i < 5; i++) { c.save(); c.translate(0, s * 1.0); c.rotate((i - 2) * 0.5); c.beginPath(); c.moveTo(-s * 0.07, 0); c.lineTo(0, -s * 0.24); c.lineTo(s * 0.07, 0); c.fill(); c.restore(); } c.restore(); };
const lf = (c: C2, x: number, y: number, l: number, w: number, a: number, sd: number, dark: number) => { const r = mulberry32(sd); c.save(); c.translate(x, y); c.rotate(a); const P = new Path2D(`M0 0C${w * 0.9} ${-l * 0.2} ${w} ${-l * 0.75} 0 ${-l}C${-w} ${-l * 0.75} ${-w * 0.9} ${-l * 0.2} 0 0Z`); c.fillStyle = dark ? '#123a35' : '#1e5743'; c.fill(P); c.save(); c.clip(P);
  for (let i = 0; i < 13; i++) for (const s of [-1, 1]) { const y0 = -l * (0.04 + i * 0.073), q = r(); dab(c, s * w * 0.36, y0 - l * 0.055, w * 0.86, l * 0.05, s * -0.55 + (s < 0 ? 0 : 0), dark ? (s < 0 ? '#1b4f45' : '#17443e') : s < 0 ? (q > 0.4 ? '#5d9a5b' : '#3f8055') : q > 0.5 ? '#2f6f4c' : '#26624a'); }
  c.restore(); c.strokeStyle = dark ? '#3f7a62' : '#b9d48a'; c.lineWidth = 5; c.beginPath(); c.moveTo(0, 0); c.lineTo(0, -l * 0.96); c.stroke(); c.restore(); };
const r0 = rnd(14), BK = ring(14).map((i) => ({x: 40 + (i % 7) * 175 + r0(60), y: 120 + Math.floor(i / 7) * 560 + r0(190), l: r0(280, 420), a: r0(-2.4, 2.4), sd: i + 40, p: r0()}));
const FR = [[760, 560, 82], [600, 610, 86], [900, 640, 80], [690, 720, 92], [835, 765, 84], [540, 760, 76], [745, 880, 82], [615, 890, 72], [960, 800, 70]].map(([x, y, s], i) => ({x, y, s, p: r0(), sd: 200 + i, a: r0(-0.4, 0.4)}));
const LV = [[690, 440, 430, 92, -1.15], [720, 420, 470, 98, -0.35], [760, 430, 450, 96, 0.45], [790, 450, 440, 94, 1.15], [640, 450, 400, 84, -1.9], [830, 470, 400, 84, 1.85]];
const ST = ring(300).map(() => [r0(1920), r0(1080), r0(40, 190), r0(8, 26), r0(-0.5, 0.1), Math.floor(r0(4))]);
export const X0616LoquatBranch: React.FC = () => (
  <AbsoluteFill style={{background: '#16343c'}}><Cv draw={(c, t) => {
    for (const [x, y, l, w, a, k] of ST) dab(c, x + 6 * wave(t, 1, y / 900), y, l, w, a, ['rgba(38,84,88,.5)', 'rgba(22,52,62,.6)', 'rgba(56,104,98,.35)', 'rgba(28,66,70,.6)'][k]);
    for (const b of BK) lf(c, b.x, b.y, b.l, b.l * 0.2, b.a + 0.06 * wave(t, 1, b.p), b.sd, 1);
    const br = bez([-60, 150], [260, 210], [480, 330], [740, 440], 40); ink(c, br, (s) => 52 - 24 * s, 3, '92,58,40', 0.2); ink(c, br.map(([x, y]) => [x - 2, y - 9]), (s) => 16 - 8 * s, 4, '176,128,88', 0.4);
    LV.slice(0, 2).concat(LV.slice(4)).forEach(([x, y, l, w, a], i) => lf(c, x, y, l, w, a + 0.05 * wave(t, 1, i * 0.17) + 0.02 * wave(t, 3, i * 0.3), 90 + i, 0));
    const sw = 0.035 * wave(t, 1); c.save(); c.translate(740, 430); c.rotate(sw); c.translate(-740, -430);
    c.strokeStyle = '#8a6a44'; c.lineWidth = 13; c.lineCap = 'round'; for (const f of FR) { c.beginPath(); c.moveTo(742, 430); c.quadraticCurveTo((f.x + 742) / 2 + 20, (f.y + 430) / 2 - 40, f.x, f.y - f.s * 0.9); c.stroke(); }
    for (const f of [...FR].sort((a, b) => a.y - b.y)) fruit(c, f.x + 7 * wave(t, 2, f.p), f.y + 5 * wave(t, 2, f.p + 0.25), f.s, f.a + 0.07 * wave(t, 1, f.p), f.sd);
    c.restore(); LV.slice(2, 4).forEach(([x, y, l, w, a], i) => lf(c, x, y, l, w, a + 0.05 * wave(t, 1, 0.5 + i * 0.17), 99 + i, 0));
  }} /><Grain o={0.09} /><Vig o={0.35} x={40} /></AbsoluteFill>
);
