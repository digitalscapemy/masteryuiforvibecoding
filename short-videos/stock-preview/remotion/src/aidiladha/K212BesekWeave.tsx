import React from 'react';
import {H, mulberry32, TAU, W, wave} from '../lib';
import {Ctx, clamp, P2, seg} from '../ramadan/M201CompassConstruct';
import {at, E, lin, P, Pg, rad, Scene, shadow} from './K201ParcelFold';

/** Bakul besek buluh cat air: anyaman naik baris demi baris, daun pisang melapik, penutup turun. */
const X = 720, Y = 860, NU = 15, NV = 9, BW = 330, BH = 360;
const st = (g: Ctx) => {
  g.fillStyle = '#fbf6ea'; g.fillRect(0, 0, W, H); const r = mulberry32(5);
  const wash = (x: number, y: number, q: number, c: string, o: number) => { for (let i = 0; i < 9; i++) { const p: P2[] = []; const n = 26; for (let k = 0; k < n; k++) { const a = (k * TAU) / n, d = q * (0.72 + 0.34 * r()); p.push([x + Math.cos(a) * d * 1.5, y + Math.sin(a) * d * 0.72]); } g.beginPath(); p.forEach((_, k) => { const a = p[k], b = p[(k + 1) % n]; const m: P2 = [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2]; k ? g.quadraticCurveTo(a[0], a[1], m[0], m[1]) : g.moveTo(m[0], m[1]); }); g.closePath(); g.fillStyle = `rgba(${c},${o})`; g.fill(); } };
  wash(700, 520, 430, '170,205,150', 0.05); wash(1000, 300, 260, '240,210,130', 0.06); wash(420, 820, 250, '120,175,160', 0.06); wash(X, 905, 330, '110,120,80', 0.06);
  for (let i = 0; i < 60; i++) E(g, r() * 1500, r() * H, 1 + r() * 5, 1 + r() * 5, `rgba(120,160,100,${0.1 + r() * 0.2})`);
};
const rim = (v: number) => 1 - 0.14 * (1 - v);
const pt = (u: number, v: number): P2 => { const w = BW * rim(v); const a = u * Math.PI; return [X - Math.cos(a) * w, Y - v * BH + Math.sin(a) * 58]; };
const cell = (g: Ctx, i: number, j: number, a: number) => {
  const u0 = i / NU, u1 = (i + 1) / NU, v0 = j / NV, v1 = (j + 1) / NV, over = (i + j) % 2, m = 0.08 / NV, n = 0.07 / NU, q = over ? [pt(u0 - n, v0 + m), pt(u1 + n, v0 + m), pt(u1 + n, v1 - m), pt(u0 - n, v1 - m)] : [pt(u0 + n, v0 - m), pt(u1 - n, v0 - m), pt(u1 - n, v1 + m), pt(u0 + n, v1 + m)];
  const sh = 0.5 + 0.5 * Math.cos((u0 - 0.3) * Math.PI), h = (i * 31 + j * 17) % 7; g.globalAlpha = a;
  Pg(g, q, over ? `rgb(${214 + sh * 26 - h},${176 + sh * 40 - h},${98 + sh * 50})` : `rgb(${150 + sh * 38 + h},${152 + sh * 34},${78 + sh * 34})`, 'rgba(96,74,24,0.45)', 2);
  const [p, s] = over ? [q[0], q[1]] : [q[0], q[3]]; Pg(g, [[p[0] + 3, p[1] - 3], [s[0] - 3, s[1] + (over ? -3 : 3)]], null, 'rgba(90,64,14,0.35)', 5, false); const c = q.reduce((A, B) => [A[0] + B[0] / 4, A[1] + B[1] / 4], [0, 0]); Pg(g, [[c[0] - 10, c[1] - 5], [c[0] + 8, c[1] - 6]], null, 'rgba(255,250,215,0.5)', 5, false); g.globalAlpha = 1;
};
const leaf = (g: Ctx, x: number, y: number, a: number, s: number, i: number) => at(g, x, y, () => {
  P(g, 'M0 10C-52 -30 -70 -150 -40 -236C-28 -268 -8 -290 6 -300C30 -270 62 -200 58 -120C54 -60 30 -10 0 10Z', lin(g, -60, 0, 60, 0, i % 2 ? '#7fb36a' : '#5c9a63', i % 2 ? '#b8d58b' : '#8fc07a'), 'rgba(40,84,40,0.55)', 2.6);
  g.save(); g.clip(new Path2D('M0 10C-52 -30 -70 -150 -40 -236C-28 -268 -8 -290 6 -300C30 -270 62 -200 58 -120C54 -60 30 -10 0 10Z')); for (let k = 0; k < 12; k++) { const v = -20 - k * 22; P(g, `M2 ${v}C-20 ${v - 10} -38 ${v - 26} -52 ${v - 40}M2 ${v}C20 ${v - 8} 36 ${v - 22} 48 ${v - 34}`, null, 'rgba(40,90,50,0.22)', 2.4); } g.restore(); P(g, 'M0 10C4 -90 2 -200 6 -298', null, 'rgba(240,250,205,0.9)', 5);
}, a, s);
const dr = (g: Ctx, t: number) => {
  const k = seg(t, 0.02, 0.42) - seg(t, 0.74, 0.99), rows = k * (NV + 1.5), lid = seg(t, 0.46, 0.58) - seg(t, 0.66, 0.76), lv = seg(t, 0.2, 0.42) - seg(t, 0.74, 0.92);
  shadow(g, X + 30, Y + 60, 420, 66, 0.3, '70,80,40');
  // pasak menegak
  for (let i = 0; i <= NU; i++) { const [a, b] = pt(i / NU, 0), [c, d] = pt(i / NU, 1.06 + 0.03 * wave(t, 2, i / 6) * (1 - lid)); Pg(g, [[a, b], [c, d]], null, 'rgba(150,130,62,0.75)', 9, false); Pg(g, [[a - 2, b], [c - 2, d]], null, 'rgba(244,226,160,0.8)', 3, false); }
  [[-250, -0.62, 0.8], [-150, -0.3, 0.95], [250, 0.62, 0.8], [150, 0.3, 0.95], [-50, -0.1, 1.06], [60, 0.12, 1]].forEach(([dx, a, s], i) => { if (lv > 0.01) at(g, 0, 0, () => leaf(g, X + dx, Y - BH + 60, a * (1 + 0.35 * lid) + 0.03 * wave(t, 2, i / 6), s * lv * (1 - 0.32 * lid), i)); });
  for (let j = 0; j < NV; j++) for (let i = 0; i < NU; i++) { const a = clamp(rows - j - (j % 2 ? 1 - i / NU : i / NU) * 1.2, 0, 1); if (a > 0) cell(g, i, j, a); }
  if (k > 0.97) for (const [o, c, w] of [[0, '#9b7a34', 26], [-4, '#e8cb85', 16]] as const) { g.beginPath(); for (let i = 0; i <= 40; i++) { const [a, b] = pt(i / 40, 1.01); i ? g.lineTo(a, b + o) : g.moveTo(a, b + o); } g.strokeStyle = c; g.lineWidth = w; g.stroke(); }
  // penutup
  const ly = Y - BH - 26 - (1 - lid) * 900; if (lid > 0.001) at(g, X, ly, () => {
    P(g, 'M-352 0C-346 40 -200 72 0 72C200 72 346 40 352 0V-54C340 -110 190 -140 0 -140C-190 -140 -340 -110 -352 -54Z', '#dcbb74', 'rgba(96,74,24,0.6)', 3); E(g, 0, -56, 350, 84, '#ecd193', 'rgba(96,74,24,0.5)', 3);
    g.save(); g.beginPath(); g.ellipse(0, -56, 346, 81, 0, 0, TAU); g.clip(); for (let q = -12; q < 13; q++) { for (const s of [-1, 1]) Pg(g, [[q * 58 - 340 * s, -140], [q * 58 + 340 * s, 30]], null, s > 0 ? 'rgba(150,150,74,0.42)' : 'rgba(196,146,60,0.42)', 17, false); } g.restore();
    for (let i = 0; i < 24; i++) { const a = (i / 23) * Math.PI, x = -Math.cos(a) * 350, y = Math.sin(a) * 74; Pg(g, [[x, y - 50], [x, y - 4]], null, 'rgba(110,86,30,0.35)', 5, false); }
    P(g, 'M-352 0C-346 40 -200 72 0 72C200 72 346 40 352 0', null, '#b18e44', 14); P(g, 'M-352 -4C-346 36 -200 68 0 68C200 68 346 36 352 -4', null, '#f3dda2', 5);
    at(g, 0, -92, () => { P(g, 'M0 0C-60 -70 -120 -40 -84 -6C-60 14 -20 10 0 0C60 -70 120 -40 84 -6C60 14 20 10 0 0Z', 'rgba(201,80,58,0.25)', '#c9503a', 9); P(g, 'M0 0C-10 40 -50 60 -80 76M0 0C16 36 50 60 74 70', null, '#c9503a', 8); });
  }, 0.02 * wave(t, 2));
  for (let i = 0; i < 5; i++) { const u = (t + i / 5) % 1, a = Math.sin(u * Math.PI); at(g, 260 + i * 260 + 60 * wave(t, 2, i / 5), 120 + u * 640, () => P(g, 'M0 -26C12 -10 12 10 0 26C-12 10 -12 -10 0 -26Z', `rgba(110,160,90,${0.55 * a})`), u * TAU + i); }
};
export const K212BesekWeave: React.FC = () => <Scene st={st} dr={dr} ph={0.45} grain={0.16} />;
