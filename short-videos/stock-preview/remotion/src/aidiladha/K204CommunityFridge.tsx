import React from 'react';
import {H, mulberry32, W, wave} from '../lib';
import {Ctx, seg, smooth} from '../ramadan/M201CompassConstruct';
import {at, E, glow, lin, P, Pg, R, Scene, shadow} from './K201ParcelFold';

/** Peti sejuk komuniti di kaki lima: pintu terbuka, rak terisi makanan perkongsian. */
const FX = 1060, FY = 236, FW = 400, FH = 640;
const st = (g: Ctx) => {
  g.fillStyle = '#c5654a'; g.fillRect(0, 0, W, 860); const r = mulberry32(6);
  for (let j = 0; j < 27; j++) for (let i = -1; i < 26; i++) { const x = i * 80 + (j % 2) * 40, y = j * 32, v = r(); R(g, x + 2, y + 2, 76, 28, 3, v > 0.8 ? '#d97f5e' : v > 0.55 ? '#bf5c42' : v > 0.3 ? '#b3533c' : '#cb6e50'); }
  g.fillStyle = lin(g, 0, 0, W, 860, 'rgba(60,20,60,0.62)', 'rgba(255,170,90,0.12)', 'rgba(60,20,50,0.4)'); g.fillRect(0, 0, W, 860);
  g.fillStyle = '#5b4a58'; g.fillRect(0, 860, W, 220); g.fillStyle = lin(g, 0, 860, 0, 1080, 'rgba(255,190,130,0.45)', 'rgba(30,18,40,0.55)'); g.fillRect(0, 860, W, 220); for (let i = -3; i < 14; i++) Pg(g, [[i * 190 + 160, 860], [i * 260 - 160, 1080]], null, 'rgba(30,16,34,0.35)', 4, false); Pg(g, [[0, 946], [W, 946]], null, 'rgba(30,16,34,0.35)', 4, false);
  // awning
  for (let i = 0; i < 10; i++) { const x = 900 + i * 78; P(g, `M${x + 16} 96H${x + 94}L${x + 78} 196Q${x + 39} 236 ${x} 196Z`, i % 2 ? '#fff3df' : '#2f8f8a'); } g.fillStyle = 'rgba(40,10,30,0.3)'; g.fillRect(916, 90, 780, 14);
  // bangku + pasu
  for (const x of [1560, 1770]) R(g, x, 760, 18, 118, 4, '#3a2733'); R(g, 1530, 742, 290, 24, 8, '#e0a45c'); R(g, 1530, 660, 290, 20, 8, '#e0a45c'); R(g, 1530, 696, 290, 20, 8, '#d3934b'); shadow(g, 1675, 880, 190, 18, 0.5);
};
const plant = (g: Ctx, t: number) => at(g, 930, 872, () => { shadow(g, 0, 2, 90, 14, 0.5); for (let i = 0; i < 11; i++) at(g, 0, -86, () => P(g, 'M0 0C-26 -60 -16 -130 0 -168C16 -130 26 -60 0 0Z', i % 2 ? '#3c8d63' : '#2c6f51', '#8cd19d', 2), (i - 5) * 0.24 + 0.04 * wave(t, 1 + (i % 2), i / 7)); P(g, 'M-58 -92H58L44 0H-44Z', lin(g, -58, 0, 58, 0, '#ffd9a0', '#c98849')); R(g, -64, -104, 128, 22, 6, '#ffe6bd'); });
type It = {x: number; s: number; f: (g: Ctx) => void};
const wrap = (c: string, d: string) => (g: Ctx) => { R(g, -44, -58, 88, 58, 10, c); P(g, 'M0 -58V0M-44 -30H44', null, d, 6); P(g, 'M0 -58C-24 -84 -34 -60 0 -58C34 -60 24 -84 0 -58', null, d, 5); };
const jar = (c: string) => (g: Ctx) => { R(g, -27, -66, 54, 66, 9, 'rgba(255,255,255,0.65)'); R(g, -23, -48, 46, 44, 7, c); R(g, -29, -76, 58, 15, 5, '#f4a340'); };
const milk = (g: Ctx) => { P(g, 'M-24 0V-66L-10 -90H10L24 -66V0Z', '#fff'); g.fillStyle = '#4fa8c9'; g.fillRect(-24, -44, 48, 24); };
const fruit = (g: Ctx) => { for (const [x, y, c] of [[-34, -20, '#e6473f'], [0, -20, '#f6a02c'], [34, -20, '#77b84a'], [-17, -48, '#f6c12c'], [17, -48, '#e6473f']] as const) { E(g, x, y, 20, 20, c); E(g, x - 6, y - 7, 5, 5, 'rgba(255,255,255,0.6)'); } };
const pot = (g: Ctx) => { R(g, -46, -46, 92, 46, 12, '#3f8f8a'); R(g, -52, -58, 104, 15, 7, '#2b6d69'); E(g, 0, -62, 10, 7, '#f4c542'); };
const SH: [number, It[]][] = [[395, [{x: 82, s: 0, f: wrap('#e8c18d', '#b04a36')}, {x: 200, s: 1, f: jar('#e8653f')}, {x: 268, s: 2, f: jar('#7fae45')}, {x: 338, s: 3, f: milk}]], [535, [{x: 84, s: 4, f: pot}, {x: 204, s: 5, f: wrap('#f6efe0', '#2f8f8a')}, {x: 316, s: 6, f: wrap('#e8c18d', '#e0a33c')}]], [675, [{x: 90, s: 7, f: fruit}, {x: 200, s: 8, f: milk}, {x: 300, s: 9, f: pot}]], [822, [{x: 110, s: 10, f: wrap('#e8c18d', '#2f8f8a')}, {x: 268, s: 11, f: fruit}]]];
const dr = (g: Ctx, t: number) => {
  const open = seg(t, 0.02, 0.14) - seg(t, 0.84, 0.97);
  plant(g, t); shadow(g, FX + 200, 884, 300, 26, 0.6);
  R(g, FX - 14, FY - 14, FW + 28, FH + 34, 34, lin(g, FX, 0, FX + FW, 0, '#bfe6ea', '#83c3cf', '#5fa2b3')); for (const x of [FX + 20, FX + FW - 60]) R(g, x, FY + FH + 12, 40, 22, 5, '#2b3a48');
  R(g, FX + 14, FY + 14, FW - 28, FH - 20, 18, lin(g, 0, FY, 0, FY + FH, '#fffdf0', '#d9f2f4', '#aad5de'));
  for (const [y, its] of SH) { its.forEach((o) => { const a = 0.13 + o.s * 0.035, k = seg(t, a, a + 0.05) - seg(t, 0.72 + o.s * 0.008, 0.77 + o.s * 0.008); if (k > 0) at(g, FX + o.x, y, () => o.f(g), 0, k * (1 + 0.18 * Math.sin(k * Math.PI)), k); }); g.fillStyle = 'rgba(60,120,140,0.5)'; g.fillRect(FX + 16, y, FW - 32, 5); g.fillStyle = 'rgba(255,255,255,0.8)'; g.fillRect(FX + 16, y - 2, FW - 32, 3); }
  glow(g, FX + 200, FY + 50, 330, '255,250,215', 0.35 + 0.35 * open);
  Pg(g, [[FX + 10, 880], [FX + FW, 880], [FX + FW - 120, 1080], [FX - 330 * open, 1080]], lin(g, 0, 880, 0, 1080, `rgba(255,248,210,${0.5 * open})`, 'rgba(255,248,210,0)'));
  // pintu: engsel kiri, unjuran sendiri
  const a = open * 1.95, c = Math.cos(a), s = Math.sin(a), dx = FW * c, k = 1 + 0.17 * s, X = FX + dx, y0 = FY - 14, y1 = FY + FH + 8, m = (y0 + y1) / 2, q = (u: number, v: number): [number, number] => { const kk = 1 + 0.17 * s * u; return [FX + dx * u, m + (y0 + (y1 - y0) * v - m) * kk]; };
  const back = c < 0; Pg(g, [q(0, 0), q(1, 0), q(1, 1), q(0, 1)], lin(g, FX, 0, X, 0, back ? '#d5eef0' : '#a9dbe2', back ? '#f7fdfb' : '#77b9c7'), '#4f8fa0', 4);
  if (!back) { Pg(g, [q(0.12, 0.08), q(0.88, 0.08), q(0.88, 0.92), q(0.12, 0.92)], 'rgba(235,255,255,0.35)', '#4f8fa0', 4); Pg(g, [q(0.2, 0.1), q(0.42, 0.1), q(0.3, 0.9), q(0.2, 0.9)], 'rgba(255,255,255,0.35)'); Pg(g, [q(0.94, 0.4), q(0.94, 0.6)], null, '#fff', 13, false); }
  else for (const v of [0.2, 0.42, 0.66]) { Pg(g, [q(0.1, v), q(0.9, v), q(0.9, v + 0.05), q(0.1, v + 0.05)], '#8cc3cf'); for (const u of [0.25, 0.5, 0.75]) { const [x, y] = q(u, v); at(g, x, y, () => R(g, -17, -56, 34, 56, 8, ['#f4a340', '#e8653f', '#77b84a'][Math.round(u * 4 + v * 5) % 3]), 0, Math.abs(c) + 0.15, 1); } }
  at(g, FX + 200, FY - 14, () => { for (let i = 0; i < 9; i++) at(g, -160 + i * 40, 0, () => P(g, 'M0 0C-14 -20 -8 -40 0 -50C8 -40 14 -20 0 0Z', '#4fa86a'), (i - 4) * 0.12 + 0.07 * wave(t, 2, i / 5)); R(g, -180, -14, 360, 22, 8, '#e0a45c'); });
  for (let i = 0; i < 9; i++) { const x = 240 + i * 200, y = 40 + Math.sin(((i % 4) / 4) * Math.PI) * 34; if (i < 8) P(g, `M${x} ${y}Q${x + 100} ${y + 48} ${x + 200} ${40 + Math.sin((((i + 1) % 4) / 4) * Math.PI) * 34}`, null, '#2a1428', 4); glow(g, x, y + 14, 90, '255,205,120', 0.5 + 0.2 * wave(t, 2 + (i % 3), i / 9)); E(g, x, y + 14, 12, 15, '#fff2c4'); }
};
export const K204CommunityFridge: React.FC = () => <Scene st={st} dr={dr} />;
