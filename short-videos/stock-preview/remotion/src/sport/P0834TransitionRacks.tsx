import React from 'react';
import {H, W, wave} from '../lib';
import {al, arr, bike3, Cam, Ctx, Cv, draw3, lg, mod, P2, P3, poly, rnd} from './kit1720';

/** Corak isometrik: rak peralihan penuh basikal sebelum mula, bayang awan menyapu. */
const F = 0.62, cmI = (ox: number, oy: number): Cam => (p) => [960 + ox + (p[0] - p[1]) * 0.8 * F, 540 + oy + (p[0] + p[1]) * 0.42 * F - p[2] * F, F, 4000 - (p[0] + p[1]) - p[2] * 0.3];
const COL = ['#ff7f6b', '#ffffff', '#2a9d8f', '#ffd166', '#3d5a80'], RN = rnd(3, 200, (r) => r());
const draw = (c: Ctx, t: number) => {
  c.fillStyle = '#a5dcc6'; c.fillRect(0, 0, W, H); const sl = mod(t) , cm = cmI(0, 0), g = (p: P3[]) => p.map((q) => cm(q).slice(0, 2) as P2);
  const DX = 760, DY = 225;
  for (let i = -4; i <= 4; i++) { const x = i * DX + sl * DX; poly(c, g([[x - 200, -3200, 0], [x + 300, -3200, 0], [x + 300, 3200, 0], [x - 200, 3200, 0]]), '#f4b6a6'); poly(c, g([[x - 200, -3200, 0], [x - 190, -3200, 0], [x - 190, 3200, 0], [x - 200, 3200, 0]]), '#fff'); poly(c, g([[x + 290, -3200, 0], [x + 300, -3200, 0], [x + 300, 3200, 0], [x + 290, 3200, 0]]), '#fff'); for (let k = -16; k < 16; k++) { c.fillStyle = '#8fcdb5'; const q = cm([x + 530 + RN[k + 20] * 120 - 60, k * 190 + RN[k + 60] * 90, 0]); c.beginPath(); c.ellipse(q[0], q[1], 16, 7, 0, 0, 7); c.fill(); } }
  for (let i = -4; i <= 3; i++) { const x = i * DX + sl * DX; for (let k = -11; k <= 11; k++) { const y = k * DY; const o = cm([x, y, 0]); if (o[0] < -190 || o[0] > W + 190 || o[1] < -80 || o[1] > H + 260) continue; const n = mod(k * 7 + 3, 5);
      poly(c, g([[x - 200, y - 8, 0], [x + 270, y - 8, 0], [x + 320, y + 44, 0], [x - 150, y + 44, 0]]), '#3a6a5c44');
      draw3(c, bike3({x: x - 10, y, c: {f: COL[n], tire: '#22313f', rim: '#4b6070', sp: '#e7f3ee', seat: '#22313f', bar: '#22313f'}, a: 8 * wave(t, 1, RN[mod(k, 31)]), k: 20 + RN[mod(k, 31)] * 200, kind: n === 3 ? 'aero' : 'road', n: 8, lean: 0.03 * wave(t, 2, k * 0.05)}), cm, {hi: 0.4});
      if (k % 4 === 0) draw3(c, [{p: [[x - 60, y + 70, 0], [x - 60, y + 70, 205]], w: 12, c: '#3d5a80'}], cm); const a = cm([x - 60, y - DY / 2 - 5, 200]), b = cm([x - 60, y + DY / 2 + 5, 200]); c.strokeStyle = '#3d5a80'; c.lineWidth = 7; c.beginPath(); c.moveTo(a[0], a[1]); c.lineTo(b[0], b[1]); c.stroke(); const w = 7 * wave(t, 3, k * 0.13), q = cm([x - 60, y + 30, 196]); poly(c, [[q[0] - 9, q[1]], [q[0] + 9, q[1] + 3], [q[0] + 9 + w, q[1] + 36], [q[0] - 9 + w, q[1] + 33]], '#fff'); } }
  c.fillStyle = lg(c, 0, 0, W, H, [[0, al('#fff3cf', 0.35)], [0.5, al('#fff3cf', 0)], [1, al('#2b5f6b', 0.25)]]); c.fillRect(0, 0, W, H);
  const s = mod(t) * 3400 - 700; c.fillStyle = lg(c, s - 300, 0, s + 300, 300, [[0, '#ffffff00'], [0.5, '#fffbe055'], [1, '#ffffff00']]); c.fillRect(0, 0, W, H);
};
export const P0834TransitionRacks: React.FC = () => <Cv draw={draw} />;
