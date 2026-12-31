import React from 'react';
import {H, TAU, W, wave} from '../lib';
import {Ctx, mod1} from '../ramadan/M201CompassConstruct';
import {at, E, P, Pg, R, Scene} from './K201ParcelFold';

/** Bauhaus ritma: dua sudip besi berentak bergilir atas tava; setiap ketukan memancar gelang dan serpihan. */
const K = '#161616', RD = '#e23b2a', YL = '#f6b91f', BL = '#1e5aa8', CR = '#f3ead8', CX = 960, TY = 800;
const st = (g: Ctx) => { g.fillStyle = CR; g.fillRect(0, 0, W, H); E(g, 330, 330, 250, 250, YL); g.fillStyle = K; g.fillRect(1400, 0, 520, 330); E(g, 1660, 330, 260, 260, RD, null, 0, 0, 0, Math.PI); Pg(g, [[0, 700], [0, H], [420, H]], BL); for (let i = 0; i < 9; i++) P(g, `M${1430 + i * 56} 0V330`, null, CR, 6); for (let i = 0; i < 6; i++) E(g, 330, 330, 210 - i * 36, 210 - i * 36, null, K, 6, 0, Math.PI * 0.5, Math.PI * 1.5); g.fillStyle = K; g.fillRect(0, 960, W, 14); };
const beat = (t: number, side: number) => mod1(t * 8 - side * 0.5); // 8 pukulan setiap sisi
const dr = (g: Ctx, t: number) => {
  // gelang bunyi
  for (const s of [0, 1]) for (let k = 0; k < 2; k++) { const u = (beat(t, s) + k) / 2, x = CX + (s ? 230 : -230), R0 = 60 + u * 520; E(g, x, TY, R0, R0, null, s ? RD : BL, 26 * (1 - u) ** 1.4, 0, Math.PI, TAU); }
  // bar irama di belakang
  for (let i = 0; i < 24; i++) { const b = beat(t, i % 2), h = 24 + 190 * Math.exp(-b * 3.2) * (0.5 + 0.5 * Math.abs(Math.sin(i * 1.7))), x = 640 + i * 27.8; R(g, x, 300 - h / 2, 15, h, 7, [K, RD, BL, YL][i % 4]); }
  // tava
  E(g, CX, TY + 44, 620, 78, K); P(g, `M${CX - 620} ${TY}H${CX + 620}V${TY + 44}H${CX - 620}Z`, K); E(g, CX, TY, 620, 78, '#3b3b3b'); E(g, CX, TY, 560, 62, K); for (const s of [-1, 1]) R(g, CX + s * 700 - 90, TY + 4, 180, 34, 17, K); for (let i = 0; i < 11; i++) { const x = CX - 430 + i * 86, h = 62 * (1 + 0.25 * wave(t, 8, i % 2 ? 0.5 : 0)); P(g, `M${x - 26} 960L${x} ${960 - h}L${x + 26} 960Z`, i % 2 ? RD : YL, null, 0, false); }
  // timbunan keema: bentuk asas
  for (let i = 0; i < 74; i++) { const u = ((i * 0.618) % 1) * 2 - 1, v = ((i * 0.37) % 1), jp = 26 * Math.exp(-beat(t, u > 0 ? 1 : 0) * 5) * (0.4 + v), x = CX + u * 430, y = TY + 16 - (1 - u * u) * 74 * v - jp, s = 13 + (i % 4) * 3; at(g, x, y, () => { i % 5 === 0 ? E(g, 0, 0, s * 0.8, s * 0.8, RD) : i % 5 === 1 ? Pg(g, [[-s, s * 0.7], [0, -s], [s, s * 0.7]], '#8d4a24') : i % 5 === 2 ? R(g, -s * 0.8, -s * 0.5, s * 1.6, s, 2, '#b5683a') : i % 5 === 3 ? R(g, -s * 0.7, -s * 0.7, s * 1.4, s * 1.4, 2, '#6d3417') : E(g, 0, 0, s, s, '#5f9a3c', null, 0, 0, 0, Math.PI); }, i + jp * 0.02); }
  for (const s of [0, 1]) for (let i = 0; i < 9; i++) { const b = beat(t, s), a = -Math.PI / 2 + (i - 4) * 0.24, v = 520, x = CX + (s ? 230 : -230) + Math.cos(a) * v * b * 0.9, y = TY - 20 + Math.sin(a) * v * b + 620 * b * b, q = 15 * (1 - b); if (y < TY + 10) at(g, x, y, () => (i % 3 ? R(g, -q, -q * 0.6, q * 2, q * 1.2, 2, [RD, YL, BL, K][(i + s) % 4]) : E(g, 0, 0, q, q, [YL, RD][s])), b * 9 + i); }
  // sudip
  for (const s of [0, 1]) { const b = beat(t, s), dn = b < 0.16 ? b / 0.16 : 1, h = b < 0.1 ? 14 * b : 200 * Math.sin(Math.min(1, (b - 0.1) / 0.9) * Math.PI) ** 0.8, d = s ? 1 : -1; void dn; at(g, CX + d * 230, TY - 6 - h, () => { R(g, -112, -150, 224, 150, 6, '#c9ced2'); Pg(g, [[-112, -150], [112, -150], [-112, 0]], '#e9ecee'); g.fillStyle = K; g.fillRect(-112, -14, 224, 14); for (let i = 0; i < 3; i++) E(g, -56 + i * 56, -92, 13, 13, K); R(g, -17, -430, 34, 290, 4, K); R(g, -30, -560, 60, 180, 30, s ? RD : BL); E(g, 0, -530, 10, 10, CR); }, d * (0.24 + 0.0016 * h)); }
};
export const K288TakaTak: React.FC = () => <Scene st={st} dr={dr} ph={0.03} grain={0.12} />;
