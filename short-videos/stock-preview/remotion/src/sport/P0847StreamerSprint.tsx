import React from 'react';
import {H, TAU, W, wave} from '../lib';
import {bike3, cam, clipP, Ctx, Cv, draw3, lg, mod, P3, poly, rg, rnd, sh} from './kit1720';

/** Basikal menerobos ratusan pita kertas panjang yang melengkung mengikut angin. */
const ST = rnd(7, 74, (r, i) => ({a: r(), y: (r() - 0.5) * 1500, z: 40 + r() * 620, l: 420 + r() * 700, w: 9 + r() * 15, c: ['#ffc93c', '#ff6f61', '#ffffff', '#3ec1d3', '#ff9a8b', '#f2b134'][i % 6], k: 2 + Math.floor(r() * 2), p: r(), am: 30 + r() * 80}));
const draw = (c: Ctx, t: number) => {
  c.fillStyle = lg(c, 0, 0, 0, H, [[0, '#0a1230'], [0.6, '#1c2b5c'], [1, '#0a1026']]); c.fillRect(0, 0, W, H); const cm = cam([40, 0, 130], 0.62 + 0.1 * wave(t, 1), 0.13, 980, 1150, 1000, 620), g = (p: P3[]) => clipP(cm, p);
  rnd(3, 34, (r, i) => { const x = r() * W, y = 120 + r() * 380, q = 50 + r() * 90; c.fillStyle = rg(c, x, y, q, [[0, i % 2 ? '#ffc06a40' : '#7fa8ff33'], [0.8, i % 2 ? '#ffc06a22' : '#7fa8ff1c'], [1, '#ffffff00']]); c.fillRect(x - q, y - q, q * 2, q * 2); });
  poly(c, g([[-9000, -460, 0], [700, -460, 0], [700, 460, 0], [-9000, 460, 0]]), lg(c, 0, 560, 0, H, [[0, '#2b3764'], [1, '#151c3a']])); for (const y of [-440, 440]) poly(c, g([[-9000, y - 5, 1], [700, y - 5, 1], [700, y + 5, 1], [-9000, y + 5, 1]]), '#dfe6ff'); for (let i = 0; i < 30; i++) { const x = 700 - i * 260 - mod(t * 20) * 260; poly(c, g([[x, -5, 1], [x - 130, -5, 1], [x - 130, 5, 1], [x, 5, 1]]), '#dfe6ff99'); }
  const strm = (s: (typeof ST)[0]) => { const q = mod(s.a + t * s.k), X = 1000 - q * 3000, n = 26, pu = (u: number): P3 => { const x = X - u * s.l, near = Math.exp(-(((x - 60) / 330) ** 2)), sd = s.y >= 0 ? 1 : -1, y = s.y + sd * near * Math.max(0, 260 - Math.abs(s.y)) + s.am * 0.6 * Math.sin(TAU * (u * 1.6 + s.p - t * 4)), z = s.z * (1 - u * 0.15) + s.am * Math.sin(TAU * (u * 1.9 + s.p + 0.3 - t * 3)) + 20; return [x, y, Math.max(8, z)]; }; const fade = Math.min(1, q * 9, (1 - q) * 9);
    for (let i = 0; i < n; i++) { const a = pu(i / n), b = pu((i + 1) / n), tw = Math.sin(TAU * ((i / n) * 2.4 + s.p - t * 3)), h = s.w * (0.3 + 0.7 * Math.abs(tw)) * fade * (1 - (i / n) * 0.4), e = s.w * 0.6 * (1 - Math.abs(tw)) * fade; const p = g([[a[0], a[1] - e, a[2] - h], [b[0], b[1] - e, b[2] - h], [b[0], b[1] + e, b[2] + h], [a[0], a[1] + e, a[2] + h]]); if (p.length > 2) poly(c, p, sh(s.c, tw > 0 ? 0.08 : -0.3), sh(s.c, tw > 0 ? 0.08 : -0.3), 0.8); } };
  ST.filter((s) => s.y < 0).forEach(strm);
  poly(c, g([[-190, -50, 1], [260, -50, 1], [230, 90, 1], [-160, 90, 1]]), '#060a1cbb'); draw3(c, bike3({lean: 0.06 * wave(t, 3), a: t * 360 * 14, k: t * 360 * 6, c: {f: '#ff6f61', f2: '#ffffff', tire: '#0b0f20', rim: '#ffc93c', sp: '#e8ecff', seat: '#0b0f20', bar: '#ffffff'}, n: 14}), cm, {hi: 0.5});
  ST.filter((s) => s.y >= 0).forEach(strm);
};
export const P0847StreamerSprint: React.FC = () => <Cv draw={draw} />;
