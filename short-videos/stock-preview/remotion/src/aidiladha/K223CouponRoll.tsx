import React from 'react';
import {H, mulberry32, TAU, W, wave} from '../lib';
import {Ctx, P2, mod1} from '../ramadan/M201CompassConstruct';
import {at, clip, E, lin, P, Pg, R, Scene} from './K201ParcelFold';

/** Memphis: gulungan kupon tebuk bentuk lembu, kambing, unta mengalir keluar dari gulungan besar. */
const BG = '#7b4fd0', Y = '#ffd23f', T = '#2ec4b6', PK = '#ff6b8b', INK = '#1d1238', CR = '#fff6e0';
const COW = 'M-64 -8C-66 -30 -50 -38 -30 -36H30L44 -52L40 -64L54 -56H66L80 -64L76 -50C88 -44 90 -28 80 -22L58 -18C56 0 52 10 48 16V50H32V20H-36V50H-52V16C-60 10 -64 4 -64 -8ZM-64 -20C-78 -8 -74 14 -80 26L-72 26C-66 10 -70 0 -60 -8Z';
const GOAT = 'M-56 4C-58 -22 -44 -30 -24 -28H18C30 -30 36 -44 42 -56C30 -74 14 -76 6 -70C16 -86 40 -84 50 -64C62 -64 74 -52 82 -40C82 -32 74 -30 64 -32L54 -28C52 -6 48 6 42 14V50H28V18H-32V50H-46V16C-52 14 -56 10 -56 4ZM66 -30L62 -12L58 -28Z';
const CAMEL = 'M-62 6C-64 -20 -50 -24 -38 -30C-26 -66 -6 -66 4 -34C18 -28 32 -28 40 -40L46 -66C48 -78 70 -80 84 -66C84 -58 74 -58 62 -58C58 -36 52 -10 38 4V50H26V12H-34V50H-46V14C-56 14 -60 12 -62 6Z';
const AN = [COW, GOAT, CAMEL], COL = [Y, CR, T], CW = 300, CH = 210;
const st = (g: Ctx) => { g.fillStyle = BG; g.fillRect(0, 0, W, H); for (let i = 0; i < 22; i++) for (let j = 0; j < 9; j++) if (i * 40 + j * 20 < 900) E(g, 1240 + i * 32, 60 + j * 32, 5, 5, 'rgba(255,210,63,0.75)'); P(g, 'M0 1080V850L200 1080Z', PK); P(g, 'M1920 0V260L1700 0Z', T); };
const deco = (g: Ctx, t: number) => {
  const z = (x: number, y: number, c: string, s: number, k: number) => at(g, x, y, () => { P(g, 'M-90 0L-60 -34L-30 0L0 -34L30 0L60 -34L90 0', null, INK, 17); P(g, 'M-90 0L-60 -34L-30 0L0 -34L30 0L60 -34L90 0', null, c, 10); }, 0.12 * wave(t, k), s); z(330, 180, Y, 1.1, 1); z(1540, 960, PK, 1, 2); z(860, 1000, T, 0.8, 1);
  at(g, 690, 240, () => { P(g, 'M-54 46L0 -54L54 46Z', PK, INK, 7); for (let i = 0; i < 4; i++) Pg(g, [[-34 + i * 10, 34 - i * 20], [34 - i * 10, 34 - i * 20]], null, INK, 4, false); }, t * TAU); at(g, 120, 400, () => { E(g, 0, 0, 52, 52, T, INK, 7, 0, 0, Math.PI); P(g, 'M-52 0H52', null, INK, 7); }, -t * TAU); at(g, 1730, 420 + 16 * wave(t, 1), () => { E(g, 0, 0, 58, 58, null, INK, 32); E(g, 0, 0, 58, 58, null, Y, 20); }); at(g, 1180, 1010, () => { R(g, -40, -40, 80, 80, 6, Y, INK, 7); for (let i = -1; i < 2; i++) for (let j = -1; j < 2; j++) E(g, i * 22, j * 22, 5, 5, INK); }, t * TAU);
};
const dr = (g: Ctx, t: number) => {
  deco(g, t); const RX = 470, RY = 560, R0 = 236, s0 = mod1(t) * CW * 3; // jalur: berpunca dari atas gulungan, beralun ke kanan
  const f = (s: number): [number, number, number] => { const x = RX + s, y = RY - R0 + 130 * (1 - Math.exp(-s / 330)) * 1.6 + 62 * Math.min(1, s / 500) * Math.sin((s / 900) * TAU - t * TAU); return [x, y, 0]; }; const N = 6, slice = 10;
  g.save(); g.translate(16, 26); for (let s = 0; s < W; s += slice) { const [x, y] = f(s), [x2, y2] = f(s + slice + 1); Pg(g, [[x, y], [x2, y2], [x2, y2 + CH], [x, y + CH]], 'rgba(29,18,56,0.3)'); } g.restore();
  for (let s = 0; s < W; s += slice) { const [x, y] = f(s), [x2, y2] = f(s + slice + 1.2), u = mod1((s - s0) / CW / 3 + 4), i = Math.floor(u * 3), sl = (y2 - y) / slice, c = COL[i]; Pg(g, [[x, y], [x2, y2], [x2, y2 + CH], [x, y + CH]], c); if (sl > 0) Pg(g, [[x, y], [x2, y2], [x2, y2 + CH], [x, y + CH]], `rgba(29,18,56,${Math.min(0.3, sl * 0.32)})`); else Pg(g, [[x, y], [x2, y2], [x2, y2 + CH], [x, y + CH]], `rgba(255,255,255,${Math.min(0.3, -sl * 0.3)})`); }
  for (const o of [0, CH]) { const e: P2[] = []; for (let s = 0; s <= W; s += slice) { const [x, y] = f(s); e.push([x, y + o]); } Pg(g, e, null, INK, 8, false); }
  for (let q = -1; q < N + 3; q++) { const s = q * CW + (s0 % CW) + CW / 2, i = ((q - Math.floor(s0 / CW)) % 3 + 6) % 3; if (s < 30 || s > W) continue; const [x, y] = f(s), [x2, y2] = f(s + 20), a = Math.atan2(y2 - y, x2 - x); at(g, x, y + CH / 2, () => { P(g, AN[i], BG); P(g, AN[i], null, INK, 6); at(g, 6, 8, () => {}); }, a, 1.12); const se = s + CW / 2, [ex, ey] = f(se); if (se < W) { for (let k = 0; k < 8; k++) E(g, ex, ey + 18 + k * 25, 5.5, 5.5, INK); E(g, ex, ey, 17, 17, BG, INK, 6); E(g, ex, ey + CH, 17, 17, BG, INK, 6); } }
  // gulungan
  E(g, RX + 18, RY + 28 + 30, R0, R0, 'rgba(29,18,56,0.3)'); const roll = [[0, CH * 0.0]]; void roll; Pg(g, [[RX - R0, RY], [RX + R0, RY], [RX + R0, RY], [RX - R0, RY]], INK); E(g, RX, RY, R0, R0, CR, INK, 9); for (let i = 1; i < 11; i++) E(g, RX, RY, R0 - i * 14, R0 - i * 14, null, i % 3 ? 'rgba(29,18,56,0.35)' : [Y, T, PK][(i / 3) % 3 | 0], i % 3 ? 3 : 7); at(g, RX, RY, () => { E(g, 0, 0, 76, 76, PK, INK, 9); for (let i = 0; i < 3; i++) at(g, 0, 0, () => R(g, -9, -62, 18, 40, 9, Y, INK, 5), (i * TAU) / 3); E(g, 0, 0, 18, 18, INK); for (let i = 0; i < 3; i++) at(g, 0, 0, () => P(g, `M0 ${-R0 + 6}V${-R0 + 40}`, null, INK, 7), (i * TAU) / 3 + 0.5); }, t * TAU);
  P(g, `M${RX - 150} 960L${RX} ${RY + 40}L${RX + 150} 960`, null, INK, 38); P(g, `M${RX - 150} 960L${RX} ${RY + 40}L${RX + 150} 960`, null, T, 22); P(g, `M${RX - 230} 966H${RX + 230}`, null, INK, 44); P(g, `M${RX - 230} 966H${RX + 230}`, null, Y, 28); E(g, RX, RY + 10, 24, 24, Y, INK, 8);
};
export const K223CouponRoll: React.FC = () => <Scene st={st} dr={dr} grain={0.05} />;
