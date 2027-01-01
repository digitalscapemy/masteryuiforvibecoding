import React from 'react';
import {H, TAU, W} from '../lib';
import {Cv, el, fillAll, mix, mk, mod, put, sh, sm} from './C0001TissueSquares';

/** Pointilisme: kek atas meja putar; butir gula melekat pada sisi ketika berputar, kemudian licin semula. */
const CX = 1180, TY = 400, R = 330, E = 0.24, HT = 350, K = ['#ff5d73', '#ffc83d', '#3fb8d6', '#6fce7a', '#b07bea', '#ff9a4a'];
const SD = mk(1500, 1311, (r) => ({a: r() * TAU, y: 12 + r() * (HT - 24), c: K[Math.floor(r() * 6)], s: 5 + r() * 5, o: r()})), TP = mk(420, 1312, (r) => { const a = r() * TAU, d = Math.sqrt(r()); return {a, d, c: d > 0.72 ? K[Math.floor(r() * 6)] : ['#ffffff', '#fff3ea', '#ffe6ea'][Math.floor(r() * 3)], s: 5 + r() * 5}; }), FL = mk(150, 1313, (r) => ({p: r(), x: (r() - 0.5) * 150, c: K[Math.floor(r() * 6)], s: 5 + r() * 5, d: r() * 120}));
export const C0131SprinkleSides: React.FC = () => <Cv d={(c, tt) => {
  const t = mod(tt + 0.5);
  put(c, 'b', (k) => { fillAll(k, '#fdf6ee'); mk(1, 5, (r) => { for (let i = 0; i < 24000; i++) { const x = r() * W, y = r() * H, fl = y > 850, d = Math.hypot((x - CX) / 470, (y - 900) / 60); el(k, x, y, 4 + r() * 5, 4 + r() * 5, fl ? mix(['#d8c6e8', '#e8d4e6', '#c4cdea', '#f3dfe6'][i % 4], '#8a78b8', d < 1 ? 0.5 * (1 - d) : 0) : mix(['#fff8ee', '#fdeadf', '#f4f0fb', '#e9f3f5'][i % 4], '#ffd9b0', Math.max(0, 0.5 - Math.hypot(x - 300, y - 200) / 1400))); } // meja putar
      for (let i = 0; i < 5200; i++) { const a = r() * TAU, q = Math.sqrt(r()); const y0 = 792; if (i % 3) el(k, CX + 440 * q * Math.cos(a), y0 + 440 * 0.24 * q * Math.sin(a), 5, 5, mix(['#dfe8ee', '#ffffff', '#c6d3de'][i % 3], '#7f93a8', 0.3 * (0.5 + 0.5 * Math.cos(a)))); else { const u = r() * 2 - 1; el(k, CX + u * 440, y0 + 105 * Math.sqrt(1 - u * u) + r() * 24, 5, 5, mix('#a9b9c8', '#5f7488', Math.abs(u) * 0.7)); } } for (let i = 0; i < 1000; i++) { const u = r() * 2 - 1, v = r(); el(k, CX + u * (70 + 70 * v), 896 + v * 80, 5, 5, mix('#b7c5d2', '#5f7488', Math.abs(u) * 0.6 + 0.2)); } }); });
  // sisi licin krim: titik pegun mengikut putaran
  const ro = TAU * 2 * t; el(c, CX, TY + HT, R, R * E, '#f0dfe0'); c.fillStyle = '#fbeeea'; c.fillRect(CX - R, TY, R * 2, HT); const cr = mkC(); for (const o of cr) { const a = o.a + ro, s = Math.sin(a); if (s < 0) continue; const x = CX + R * Math.cos(a), y = TY + o.y + R * E * s; el(c, x, y, o.s * (0.35 + 0.65 * s), o.s, mix(o.c, '#b58fb0', 0.45 * (1 - s) + (Math.cos(a) > 0 ? 0.15 * Math.cos(a) : 0))); }
  // kepekatan: naik apabila sudut melepasi semburan (hadapan kanan)
  const cv = sm(0.08, 0.52, t), of = sm(0.8, 0.97, t); for (const o of SD) { const a = o.a + ro, s = Math.sin(a); const on = o.o < cv ? 1 : 0, g = on * (1 - sm(o.o * 0.1, o.o * 0.1 + 0.9, of * 1.0)); if (g <= 0) continue; const sl = of > 0 ? of * of * 300 * (0.5 + o.o) : 0; if (s < -0.02) continue; const x = CX + (R + 4) * Math.cos(a), y = TY + o.y + R * E * s + sl; if (y > TY + HT + R * E * s + 10) continue; el(c, x, y, o.s * (0.4 + 0.6 * Math.max(0, s)), o.s, sh(o.c, 0.12 - 0.3 * (1 - s))); }
  el(c, CX, TY, R, R * E, '#fff6f0'); for (const o of TP) { const a = o.a + ro; el(c, CX + R * 0.97 * o.d * Math.cos(a), TY + R * E * 0.97 * o.d * Math.sin(a), o.s, o.s * 0.62, o.c); }
  const pr = sm(0.02, 0.1, t) * (1 - sm(0.5, 0.58, t)); for (const o of FL) { const q = mod(o.p + t * 5); if (o.p > pr * 1.01) continue; const x = CX + 190 + o.x + 20 * q, y = -20 + q * (TY + 90 + o.d); el(c, x, y, o.s, o.s * 1.3, o.c); } void H;
}} />;
let CC: {a: number; y: number; s: number; c: string}[] | null = null; const mkC = () => (CC ??= mk(1500, 9, (r) => ({a: r() * TAU, y: 4 + r() * (HT - 4), s: 6 + r() * 4, c: ['#fff8f2', '#ffeae4', '#fff0f4', '#fde6da'][Math.floor(r() * 4)]})));
