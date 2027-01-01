import React from 'react';
import {AbsoluteFill} from 'remotion';
import {TAU, useT} from '../lib';
import {arr, bike3, cam, Ctx, Cv, draw3, lg, mod, P3, rg, rnd} from './kit1720';

/** Armada basikal malam tanpa badan jelas: jejari LED melukis corak cahaya pada roda, pantulan lantai basah. */
const HU = [['#ff3d7f', '#ffb03d'], ['#39f0c0', '#3d8bff'], ['#c05bff', '#ff5bd0'], ['#ffe14d', '#ff6a3d'], ['#4dff7a', '#39d7ff'], ['#7a7bff', '#4dfff0']];
const pat = (k: number, u: number, a: number) => { const q = mod(a / TAU); switch (k % 6) { case 0: return mod(q * 5 + u * 1.4) < 0.5; case 1: return u > 0.35 + 0.28 * Math.sin(a * 6); case 2: return mod(u * 4) < 0.52; case 3: return Math.abs(u - (0.55 + 0.3 * Math.cos(a * 5))) < 0.16 || u > 0.92; case 4: return mod(q * 8 + Math.floor(u * 5) * 0.5) < 0.5; default: return mod(q * 3 - u * 1.6) < 0.34 || u < 0.2; } };
const wheel = (c: Ctx, t: number, k: number, cm: ReturnType<typeof cam>, o: P3, R: number, al: number, fl: number) => {
  const N = 30, M = 8, sp = t * TAU * (k % 2 ? -1 : 1);
  for (let j = 0; j < M; j++) { const u = (j + 0.5) / M, r = 0.16 * R + u * R * 0.74; c.lineWidth = Math.max(1.4, cm([o[0], o[1], o[2]])[2] * R * 0.064); let on = false; c.beginPath(); for (let i = 0; i <= N * 2; i++) { const a = (i / (N * 2)) * TAU, p = cm([o[0] + r * Math.cos(a), o[1], (o[2] + r * Math.sin(a)) * fl]), v = pat(k, u, a + sp); if (v) { if (on) c.lineTo(p[0], p[1]); else c.moveTo(p[0], p[1]); } on = v; } const col = HU[k % 6][j > 4 ? 0 : 1]; c.strokeStyle = col; c.globalAlpha = al * 0.95; c.stroke(); if (fl > 0) { c.globalAlpha = al * 0.16; c.lineWidth *= 3.2; c.stroke(); } }
  c.globalAlpha = 1; };
const draw = (c: Ctx, t: number) => {
  c.fillStyle = lg(c, 0, 0, 0, 1080, [[0, '#04040c'], [0.52, '#0d0b22'], [0.56, '#0a0916'], [1, '#030308']]); c.fillRect(0, 0, 1920, 1080);
  rnd(4, 60, (r) => { const x = r() * 1920, h = 40 + r() * 130; c.fillStyle = '#0a0a1a'; c.fillRect(x, 560 - h, 50 + r() * 60, h); if (r() > 0.4) { c.fillStyle = 'rgba(255,210,140,0.35)'; for (let k = 0; k < 4; k++) c.fillRect(x + 8 + (k % 2) * 16, 570 - h + Math.floor(k / 2) * 16, 5, 7); } });
  const cm = cam([0, 0, 190], -Math.PI / 2 - 0.3, 0.17, 1500, 1500, 960, 560);
  const all = arr(3, (row) => arr(4, (i) => ({x: mod(i / 4 + t * (row % 2 ? 0.5 : 1) + row * 0.07) * 3900 - 1950, y: 980 - row * 620, k: (i % 2) * 3 + row}))).flat();
  for (const b of all) {
    const s = 1.55, R = 155, fade = Math.min(1, (1950 - Math.abs(b.x)) / 240); if (fade <= 0) continue;
    const A: P3 = [b.x - 119 * s, b.y, R], B: P3 = [b.x + 122 * s, b.y, R], g = cm([b.x, b.y, 0]);
    c.save(); c.translate(g[0], g[1]); c.scale(1, 0.26); c.fillStyle = rg(c, 0, 0, 420 * g[2], [[0, HU[b.k % 6][0] + '4d'], [1, HU[b.k % 6][0] + '00']]); c.fillRect(-600, -600, 1200, 1200); c.restore();
    [A, B].forEach((w) => wheel(c, t, b.k, cm, w, R, 0.22 * fade, -1)); c.globalAlpha = fade;
    draw3(c, bike3({x: b.x, y: b.y, z: 0, s, a: t * 360, k: t * 720, n: 0, kind: 'city', c: {f: '#4a4974', tire: '#26243f', rim: '#3a3860', sp: '#26243f', seat: '#33314f', bar: '#5a5886', metal: '#4a4974'}}), cm, {min: 1.4});
    [A, B].forEach((w) => wheel(c, t, b.k, cm, w, R, fade, 1)); c.globalAlpha = 1;
  }
};
export const P0935GlowWheels: React.FC = () => { useT(); return <AbsoluteFill><Cv draw={draw} /></AbsoluteFill>; };
