import React from 'react';
import {H, mulberry32, TAU, W, wave} from '../lib';
import {arr, bike3, cam, Ctx, Cv, draw3, lg, mix, mod} from './kit1720';

/** Pointillism: lebuh pokok rindang menuju gerbang batu, basikal menghala ke sana. */
const R = mulberry32(5), N = 15000, D = arr(N, () => [R() * W, R() * H, R(), R(), R()] as const), cm = cam([0, 0, 210], Math.PI, 0.07, 800, 900, 960, 600);
const col = (x: number, y: number, r: number): string => {
  const pick = (a: string[]) => a[Math.floor(r * a.length)], k = y < 560 ? 0 : (y - 560) / 520, rw = 70 + k * 760, dx = Math.abs(x - 960);
  if (y > 560) { if (dx < rw) return pick(['#c9b6d9', '#d9c4b8', '#b49ccb', '#e6d3b0', '#a88fc4', '#ead9c6']); return pick(['#9cc26a', '#c6d873', '#7aa85a', '#e2dd86', '#6a9a70']); }
  const ax = x - 960; if (Math.abs(ax) < 165 && y > 262) { const hole = Math.abs(ax) < 66 && y > 350 && (y > 416 || Math.hypot(ax, y - 416) < 66); return hole ? pick(['#ffe3b0', '#f6c9a8', '#ffd9c9']) : y < 300 ? pick(['#a58fb8', '#8f7aa8']) : pick(['#e9dcc3', '#d3bfae', '#c4afc4', '#f4e8cf', '#b8a2b8']); }
  const env = 560 - (dx - 165) * 1.15 - 60 * Math.sin(dx * 0.02); if (dx > 170 && y > Math.max(-20, env - 40)) { const trunk = Math.abs(mod(Math.log(dx / 90) * 2.1) - 0.5) < 0.075 && y > 560 - (dx - 60) * 0.34; return trunk ? pick(['#8b6a8a', '#6f5478', '#a5826f']) : x > 960 ? pick(['#7fb04f', '#a9cf5a', '#5d9457', '#d6e06b', '#4c7f63', '#e9d65c']) : pick(['#5f9a54', '#86b552', '#3f7560', '#b4cf5c', '#4f6f86', '#d9cf5a']); }
  return y < 200 ? pick(['#9fc3ea', '#b8d2f0', '#8ab0e0', '#d6d6f2']) : pick(['#f4d9c9', '#f8e6c0', '#d5d3ee', '#f6cfc0', '#fbeed2']);
};
const CO = D.map(([x, y, a]) => col(x, y, a));
const draw = (c: Ctx, t: number) => {
  c.fillStyle = '#efe3d0'; c.fillRect(0, 0, W, H);
  D.forEach(([x, y, a, b, e], i) => { const k = y > 560 ? 1 + (y - 560) / 520 : 1, s = (5.2 + b * 3.4) * k, lf = y < 540 && Math.abs(x - 960) > 110, o = lf ? 3.2 * wave(t, 2, x / 900 + e * 0.3) : 1.2 * wave(t, 1, e), sz = s * (1 + 0.16 * wave(t, 2, a)); c.fillStyle = CO[i]; c.beginPath(); c.arc(x + o, y + o * 0.6, sz, 0, TAU); c.fill(); });
  c.fillStyle = lg(c, 0, 560, 0, H, [[0, '#ffe9c200'], [1, '#6a4f9a33']]); c.fillRect(0, 560, W, 520);
  const bs = [[1500, -230, '#e4572e'], [900, 210, '#2f6fb0'], [330, -150, '#f0b429']] as const; bs.forEach(([x, y, f], i) => { const X = x + 70 * wave(t, 1, i * 0.3), Y = y + 40 * wave(t, 1, i * 0.37), q = cm([X, Y, 0]), w = 190 * q[2]; for (let k = 0; k < 90; k++) { const a = k * 2.399, r = Math.sqrt(k / 90); c.fillStyle = k % 3 ? '#6f5a94' : '#4b4378'; c.globalAlpha = 0.6; c.beginPath(); c.arc(q[0] + Math.cos(a) * r * w * 0.55, q[1] + Math.sin(a) * r * w * 0.13, 6 * q[2] + 1.4, 0, TAU); c.fill(); } c.globalAlpha = 1; draw3(c, bike3({x: X, y: Y, s: 1.3, lean: 0.05 * wave(t, 2, i * 0.37), a: t * 360 * 12, k: t * 360 * 5 + i * 80, c: {f, tire: '#3a3160', rim: '#8f7ab8', sp: '#efe3d0', seat: '#6b3f4a', bar: '#6b3f4a', metal: '#b9a5cf'}, n: 10}), cm, {hi: 0.5}); });
  for (let i = 0; i < 70; i++) { const s = mod(Math.sin(i * 17.3) * 981), q = mod(s + t * (1 + (i % 2))), x = mod(i * 0.618) * W + 70 * wave(t, 2, s), y = q * 1160 - 40; c.fillStyle = mix('#e9b93a', '#8bb04a', mod(i * 0.37)); c.save(); c.translate(x, y); c.rotate(TAU * (t * 2 + s)); c.beginPath(); c.ellipse(0, 0, 11, 6 * Math.abs(wave(t, 4, s)) + 2, 0, 0, TAU); c.fill(); c.restore(); }
};
export const P0840PlaneTreeAvenue: React.FC = () => <Cv draw={draw} />;
