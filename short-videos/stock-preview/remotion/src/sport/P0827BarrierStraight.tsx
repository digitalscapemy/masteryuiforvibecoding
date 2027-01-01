import React from 'react';
import {H, W, wave} from '../lib';
import {arr, cam, clipP, Ctx, Cv, lg, mod, poly, P3, rg, sh} from './kit1720';

/** Lorong penghadang kosong menuju garisan penamat, kamera maju tanpa henti, palet pastel. */
const PA = ['#f7b7a3', '#a8dcc4', '#f6dd9b', '#c9b6e4', '#9fd3e6'];
const draw = (c: Ctx, t: number) => {
  const cm = cam([0, 0, 190], Math.PI + 0.03 * wave(t, 1), 0.07, 700, 1000, 960, 560), g = (p: P3[]) => clipP(cm, p, 30), G = 300, N = 30, sc = mod(t * 20) * G;
  c.fillStyle = lg(c, 0, 0, 0, 620, [[0, '#a9d8ea'], [0.6, '#f9e3d3'], [1, '#fff3dc']]); c.fillRect(0, 0, W, H); c.fillStyle = rg(c, 960, 500, 520, [[0, '#fffdf2'], [1, '#fff3dc00']]); c.fillRect(300, 0, 1320, 1000);
  for (let i = 0; i < 6; i++) { const x = mod(i / 6 + t) * 2500 - 300, y = 90 + ((i * 71) % 190); c.fillStyle = '#ffffffcc'; for (const [a, b, r] of [[0, 0, 40], [50, 8, 32], [-50, 10, 30], [14, -22, 34]]) { c.beginPath(); c.arc(x + a * 1.5, y + b, r, 0, 7); c.fill(); } }
  c.fillStyle = '#b9dfc2'; c.fillRect(0, 560, W, 520);
  for (const s of [-1, 1]) for (let i = 12; i >= 0; i--) { const x = i * 900 - mod(t * 7) * 900 + 300, y = s * 1180, q = cm([x, y, 0]); if (q[3] < 120) continue; const k = q[2]; c.fillStyle = '#8a7a6a'; c.fillRect(q[0] - 14 * k, q[1] - 260 * k, 28 * k, 260 * k); for (const [a, b, r, f] of [[0, -420, 210, '#8fcba0'], [-90, -330, 150, '#7dbb90'], [90, -340, 150, '#7dbb90'], [-30, -500, 130, '#a9dcb5']] as const) { c.fillStyle = f; c.beginPath(); c.arc(q[0] + a * k, q[1] + b * k, r * k, 0, 7); c.fill(); } }
  poly(c, g([[-900, -520, 0], [14000, -520, 0], [14000, 520, 0], [-900, 520, 0]]), lg(c, 0, 560, 0, H, [[0, '#c9ccd8'], [1, '#9a9fb3']])); for (const y of [-500, 500]) poly(c, g([[-900, y - 9, 0], [14000, y - 9, 0], [14000, y + 9, 0], [-900, y + 9, 0]]), '#fffdf2');
  for (let i = 0; i < N; i++) { const x = i * G - sc - 600; poly(c, g([[x, -7, 1], [x + 150, -7, 1], [x + 150, 7, 1], [x, 7, 1]]), '#fffdf2'); }
  // garisan petak berulang setiap 10 panel
  for (let m = 3; m >= 0; m--) { const X = m * 3000 - mod(t * 2) * 3000 - 400; for (let i = 0; i < 16; i++) for (let j = 0; j < 3; j++) poly(c, g([[X + j * 62, -496 + i * 62, 1], [X + j * 62 + 62, -496 + i * 62, 1], [X + j * 62 + 62, -434 + i * 62, 1], [X + j * 62, -434 + i * 62, 1]]), (i + j) % 2 ? '#fffdf2' : '#5b5f78'); }
  for (let i = N; i >= 0; i--) { const x = i * G - sc - 700, id = mod(i + Math.floor(mod(t * 20 + 1e-6, 20)), 5), A = mod(i + Math.floor(t * 20 + 1e-6), 10) === 0; if (A) { /* tiang melintang */ const X = x + 100; for (const s of [-1, 1]) poly(c, g([[X, s * 600 - 22, 0], [X, s * 600 + 22, 0], [X, s * 600 + 22, 720], [X, s * 600 - 22, 720]]), '#8f86b8'); const b = arr(13, (k) => [X, -600 + k * 100, 720 + 10 * wave(t, 4, k * 0.1)] as P3), d = arr(13, (k) => [X, 600 - k * 100, 540 + 14 * wave(t, 4, (12 - k) * 0.1)] as P3); poly(c, g([...b, ...d]), '#f7b7a3'); poly(c, g([...arr(13, (k) => [X, -600 + k * 100, 600 + 12 * wave(t, 4, k * 0.1)] as P3), ...arr(13, (k) => [X, 600 - k * 100, 540 + 14 * wave(t, 4, (12 - k) * 0.1)] as P3)]), '#fffdf2'); }
    for (const s of [-1, 1]) { const w = 14 * wave(t, 5, mod(i + Math.floor(t * 20 + 1e-6), 20) * 0.15), Y = s * 560, col = PA[id]; poly(c, g([[x + 8, Y, 24], [x + G - 8, Y, 24], [x + G - 8, Y + s * 0, 190], [x + 8, Y, 190]]), sh(col, s > 0 ? -0.06 : 0.1)); poly(c, g([[x + 8, Y - s * (6 + w * 0.3), 110], [x + G - 8, Y - s * (6 - w * 0.3), 110], [x + G - 8, Y - s * 4, 140], [x + 8, Y - s * 4, 140]]), '#fffdf2bb'); poly(c, g([[x, Y, 0], [x, Y, 200]]), undefined, '#8f93a8', Math.max(1, 9 * (cm([x, Y, 100])[2])), false); } }
};
export const P0827BarrierStraight: React.FC = () => <Cv draw={draw} />;
