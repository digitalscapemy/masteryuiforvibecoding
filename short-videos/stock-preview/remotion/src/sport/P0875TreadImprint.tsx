import React from 'react';
import {H, TAU, W} from '../lib';
import {arr, Ctx, Cv, lg, mix, mod, P2, poly, rg, rnd} from './kit1720';

/** Relief: tayar berbunga bergolek ke bawah, meninggalkan corak timbul pada tanah liat. */
const PAT = 120, RR = 420, GR = rnd(4, 1500, (r) => [r() * W, r() * 1200, 0.6 + r() * 2.4, r()] as const);
const kn = (o: number): [P2[], number][] => [[[[-34, 8], [0, -20], [34, 8], [34, 40], [0, 12], [-34, 40]], 0], [[[-110, 20], [-62, -6], [-52, 24], [-100, 50]], 1], [[[110, 20], [62, -6], [52, 24], [100, 50]], 1], [[[-146, -24], [-122, -30], [-118, 20], [-146, 26]], 2], [[[146, -24], [122, -30], [118, 20], [146, 26]], 2], [[[-84, 66], [-56, 54], [-52, 84], [-80, 96]], 1], [[[84, 66], [56, 54], [52, 84], [80, 96]], 1]].map(([p, k]) => [(p as P2[]).map(([x, y]) => [x, y + o] as P2), k as number]);
const draw = (c: Ctx, t: number) => {
  c.fillStyle = lg(c, 0, 0, W, H, [[0, '#d07a4e'], [1, '#a9532f']]); c.fillRect(0, 0, W, H); const D = PAT * 10, sc = t * D;
  GR.forEach(([x, y, s, k]) => { const yy = mod(y - sc, 1200) - 60; c.fillStyle = k > 0.5 ? '#e9a077' : '#8a3f22'; c.globalAlpha = 0.5; c.beginPath(); c.arc(x, yy, s, 0, TAU); c.fill(); }); c.globalAlpha = 1;
  for (let i = 0; i < 9; i++) { const y = mod(i * 133.3 - sc, 1200) - 100; c.strokeStyle = '#8a3f2244'; c.lineWidth = 5; c.beginPath(); const x0 = i % 2 ? 60 : 1320; c.moveTo(x0, y); c.quadraticCurveTo(x0 + 130, y + 40, x0 + 300 + (i % 3) * 60, y - 10); c.stroke(); }
  const CX = 960, TY = 690; // tayar di bawah, jejak di atas
  c.save(); c.beginPath(); c.rect(CX - 190, 0, 380, TY); c.clip(); c.fillStyle = lg(c, CX - 180, 0, CX + 180, 0, [[0, '#6f2f1900'], [0.1, '#7a351d99'], [0.5, '#9c4a2b55'], [0.9, '#7a351d99'], [1, '#6f2f1900']]); c.fillRect(CX - 190, 0, 380, TY);
  for (let j = -1; j < 8; j++) { const y = TY - (mod(sc, PAT) + j * PAT) - 40; for (const [p, k] of kn(0)) { const q = p.map(([x, yy]) => [CX + x, y + yy] as P2), of = (dx: number, dy: number) => q.map(([a, b]) => [a + dx, b + dy] as P2); poly(c, of(4, 6), '#eab08c'); poly(c, of(-4, -5), '#5d2513'); poly(c, q, k ? '#84391f' : '#7a341b'); } } c.restore();
  for (const s of [-1, 1]) { const e = arr(40, (i) => [CX + s * (176 + 10 * Math.sin(i * 1.9) + 7 * Math.sin(((i * 30 + sc) * TAU * 5) / 1200)), i * 30 - 40] as P2).filter((p) => p[1] < TY + 30); poly(c, [...e, ...e.slice().reverse().map(([x, y]) => [x + s * 24, y] as P2)], '#dd9268'); poly(c, [...e, ...e.slice().reverse().map(([x, y]) => [x + s * 8, y] as P2)], '#7a351d'); }
  // tayar (silinder dari atas)
  c.fillStyle = rg(c, CX + 50, TY + 190, 520, [[0, '#3b170a'], [0.5, '#3b170a88'], [1, '#3b170a00']]); c.fillRect(CX - 500, TY - 240, 1100, 800);
  const top = TY - 20, cyl = (a: number) => top + 40 + (RR * 1.15) * (1 - Math.cos(a)) * 0.9;
  c.save(); c.beginPath(); c.roundRect(CX - 168, top - 16, 336, 560, 40); c.clip(); c.fillStyle = lg(c, CX - 168, 0, CX + 168, 0, [[0, '#08090a'], [0.2, '#23272b'], [0.5, '#30353a'], [0.8, '#1c1f23'], [1, '#050606']]); c.fillRect(CX - 170, top - 20, 340, 600);
  const NA = 22, dA = PAT / RR; for (let j = -2; j < NA; j++) { const a = (j + 1 - mod(sc, PAT) / PAT) * dA; for (const [p, k] of kn(0)) { const q = p.map(([x, yy]) => { const aa = a + yy / RR; return [CX + x * 0.98, cyl(Math.max(-0.2, Math.min(1.5, aa)))] as P2; }); const sh = Math.max(0, Math.min(1, Math.cos(a - 0.5))); poly(c, q.map(([x, y]) => [x + 5, y + 6] as P2), '#030404'); poly(c, q, mix('#14171a', k === 2 ? '#5b646c' : '#727c85', sh * 0.8)); poly(c, [q[0], q[1]], undefined, mix('#2a2f34', '#b9c3cb', sh), 2.5, false); } }
  c.fillStyle = lg(c, 0, top - 16, 0, top + 120, [[0, '#000000cc'], [1, '#00000000']]); c.fillRect(CX - 170, top - 20, 340, 150); c.restore();
  for (let i = 0; i < 26; i++) { const s = mod(Math.sin(i * 43.7) * 97), q = mod(s + t * (6 + (i % 4))), a = Math.PI * (1.15 + 0.7 * mod(i * 0.618)), v = 110 + 150 * s; c.fillStyle = i % 2 ? '#8a3f22' : '#e0946a'; c.globalAlpha = 1 - q; c.beginPath(); c.arc(CX + Math.cos(a) * (150 + v * q), TY + Math.sin(a) * v * q * 0.9, (3 + 7 * s) * (1 - q * 0.5), 0, TAU); c.fill(); } c.globalAlpha = 1;
  c.fillStyle = lg(c, 0, 0, W, H, [[0, '#fff0d022'], [0.5, '#00000000'], [1, '#2a0d0044']]); c.fillRect(0, 0, W, H);
};
export const P0875TreadImprint: React.FC = () => <Cv draw={draw} />;
