import React from 'react';
import {H, mulberry32, W, wave} from '../lib';
import {Ctx, mod1, seg} from '../ramadan/M201CompassConstruct';
import {E, glow, ibox, isoAt, lin, P, Pg, R, Scene, shadow} from './K201ParcelFold';

/** Hab agihan isometrik: tali sawat, lengan pelencong, tiga gelongsor berwarna ke bakul roda. */
const I = isoAt(800, 330, 100), CH = [2.2, 4.4, 6.6], COL = [['#f4c542', '#d79a1f', '#b57c12'], ['#ff7f61', '#d9573c', '#b43f28'], ['#7ad3c4', '#46a596', '#2f8276']] as [string, string, string][];
const st = (g: Ctx) => {
  g.fillStyle = lin(g, 0, 0, W, H, '#0f5a63', '#0b454f', '#072f39'); g.fillRect(0, 0, W, H);
  g.strokeStyle = 'rgba(160,230,225,0.09)'; for (let i = -14; i < 26; i++) { Pg(g, [I(i, -14), I(i, 26)], null, 'rgba(160,230,225,0.1)', 2, false); Pg(g, [I(-14, i), I(26, i)], null, 'rgba(160,230,225,0.1)', 2, false); }
  glow(g, 1050, 560, 900, '120,235,220', 0.22);
  Pg(g, [I(-9, 0.1), I(10, 0.1), I(10, 1.5), I(-9, 1.5)], 'rgba(0,20,28,0.35)');
  for (let x = -8; x < 10; x += 2) { ibox(g, I, x, -0.05, 0, 0.16, 0.16, 0.8, ['#cfe8e6', '#7fa9ad', '#5d868c']); ibox(g, I, x, 1.1, 0, 0.16, 0.16, 0.8, ['#cfe8e6', '#7fa9ad', '#5d868c']); }
  CH.forEach((c, i) => { Pg(g, [I(c, 1.3), I(c + 1.1, 1.3), I(c + 1.3, 5.3), I(c - 0.1, 5.3)], 'rgba(0,20,28,0.4)'); ibox(g, I, c - 0.05, 3.7, 0, 1.3, 1.3, 0.12, ['#123f49', '#0b2d35', '#09252c']); for (const [x, y] of [[c, 5], [c + 1.1, 5]]) E(g, ...I(x, y, 0), 9, 9, '#1b2b30'); });
};
const belt = (g: Ctx, t: number) => {
  ibox(g, I, -9, -0.1, 0.78, 19, 1.35, 0.2, ['#eaf6f4', '#8fb7ba', '#6a979c']); Pg(g, [I(-9, 0.02, 1), I(10, 0.02, 1), I(10, 1.13, 1), I(-9, 1.13, 1)], '#25383f');
  for (let i = 0; i < 39; i++) { const x = -9 + mod1(i / 38 + (t * 8) / 19 * 1) * 19; Pg(g, [I(x, 0.02, 1), I(x, 1.13, 1)], null, 'rgba(180,220,225,0.2)', 3, false); }
};
const chute = (g: Ctx, c: number, i: number) => {
  const K = COL[i]; Pg(g, [I(c, 1.2, 0.98), I(c + 1.1, 1.2, 0.98), I(c + 1.1, 3.7, 0.28), I(c, 3.7, 0.28)], lin(g, ...I(c, 1.2, 1), ...I(c, 3.7, 0.3), K[0], K[1]));
  Pg(g, [I(c, 1.2, 1.2), I(c, 3.7, 0.5), I(c, 3.7, 0.28), I(c, 1.2, 0.98)], K[2]); for (let q = 1; q < 5; q++) Pg(g, [I(c + q * 0.22, 1.25, 0.98), I(c + q * 0.22, 3.68, 0.29)], null, 'rgba(255,255,255,0.2)', 3, false);
};
const parcel = (g: Ctx, x: number, y: number, z: number, i: number, k = 1) => {
  const s = 0.62 * k, o = (0.62 - s) / 2, T = COL[i][0]; if (k <= 0.02) return; x += o; y += o;
  ibox(g, I, x, y, z, s, s, s * 0.7, ['#e7c08c', '#c4935a', '#9f7040']);
  const m = s * 0.4, n = s * 0.6; Pg(g, [I(x + m, y, z + s * 0.7), I(x + n, y, z + s * 0.7), I(x + n, y + s, z + s * 0.7), I(x + m, y + s, z + s * 0.7)], T); Pg(g, [I(x + m, y + s, z), I(x + n, y + s, z), I(x + n, y + s, z + s * 0.7), I(x + m, y + s, z + s * 0.7)], COL[i][1]);
  Pg(g, [I(x, y + m, z + s * 0.7), I(x + s, y + m, z + s * 0.7), I(x + s, y + n, z + s * 0.7), I(x, y + n, z + s * 0.7)], T); Pg(g, [I(x + s, y + m, z), I(x + s, y + n, z), I(x + s, y + n, z + s * 0.7), I(x + s, y + m, z + s * 0.7)], COL[i][2]);
};
const cart = (g: Ctx, c: number, i: number, fill: number, front: boolean) => {
  const K = COL[i], x = c - 0.05, y = 3.7, w = 1.3, h = 0.8;
  if (!front) { Pg(g, [I(x, y, 0.12), I(x + w, y, 0.12), I(x + w, y, h), I(x, y, h)], K[2]); Pg(g, [I(x, y, 0.12), I(x, y + w, 0.12), I(x, y + w, h), I(x, y, h)], K[2]); for (let q = 0; q < 4; q++) parcel(g, x + 0.05 + (q % 2) * 0.58, y + 0.05 + (q >> 1) * 0.58, 0.05 + 0.03 * fill, i, 0.95); return; }
  for (const [a, b, col] of [[[x, y + w], [x + w, y + w], K[1]], [[x + w, y], [x + w, y + w], K[2]]] as [number[], number[], string][]) { for (let q = 0; q <= 5; q++) { const u = q / 5, X = a[0] + (b[0] - a[0]) * u, Y = a[1] + (b[1] - a[1]) * u; Pg(g, [I(X, Y, 0.12), I(X, Y, h)], null, col, 9, false); } for (const z of [0.16, 0.48, h]) Pg(g, [I(a[0], a[1], z), I(b[0], b[1], z)], null, z === h ? K[0] : col, z === h ? 14 : 8, false); }
};
const N = 12, r0 = mulberry32(5), KIND = Array.from({length: N}, (_, i) => (i * 2 + (i > 5 ? 1 : 0)) % 3), JY = Array.from({length: N}, () => r0() * 0.2);
const dr = (g: Ctx, t: number) => {
  const items = KIND.map((k, i) => { const u = mod1(t + i / N) * 16 - 7.5, c = CH[k] + 0.2; let x = u, y = 0.18 + JY[i], z = 1, s = 1; if (u > c) { const d = u - c; x = c; y = 0.18 + JY[i] + d * 1.1; z = y < 1.2 ? 1 : Math.max(0.55, 1 - (y - 1.2) * 0.28); s = 1 - seg(d, 2.7, 3.5); if (d > 3.5) s = 0; } return {x, y, z, s, k, u}; });
  belt(g, t); cartBack(g, t); CH.forEach((c, i) => chute(g, c, i));
  items.sort((a, b) => a.x + a.y - b.x - b.y).forEach((p) => parcel(g, p.x, p.y, p.z, p.k, p.s));
  CH.forEach((c, i) => { cart(g, c, i, 0, true); const near = Math.max(...items.filter((p) => p.k === i).map((p) => Math.exp(-((p.u - c) ** 2) * 2))); const [lx, ly] = I(c + 1.25, -0.2, 2.1); Pg(g, [I(c + 1.25, -0.2, 0.9), [lx, ly]], null, '#a9cfd0', 7, false); glow(g, lx, ly, 74, i === 0 ? '255,210,80' : i === 1 ? '255,130,100' : '130,240,220', 0.25 + 0.7 * near); E(g, lx, ly, 15, 15, COL[i][0]);
    const w = near * 0.9; Pg(g, [I(c + 1.2, -0.05, 1.12), I(c + 1.2 - w * 0.4, -0.05 + 1.1 * near + 0.1, 1.12)], null, '#f5fffd', 11, false); });
  const [sx, sy] = I(0.6, 0.5, 2.2), sc = 0.5 + 0.5 * wave(t, 6); Pg(g, [I(0.5, -0.1, 0.9), I(0.5, -0.1, 2.3), I(0.5, 1.2, 2.3), I(0.5, 1.2, 0.9)], null, '#eaf6f4', 13, false); Pg(g, [[sx - 6, sy], I(0.5, 0.02 + sc, 1)], null, 'rgba(255,90,80,0.8)', 4, false);
};
const cartBack = (g: Ctx, t: number) => CH.forEach((c, i) => cart(g, c, i, wave(t, 3, i / 3), false));
export const K203SortingChutes: React.FC = () => <Scene st={st} dr={dr} grain={0.05} />;
