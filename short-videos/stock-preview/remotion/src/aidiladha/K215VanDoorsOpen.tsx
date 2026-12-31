import React from 'react';
import {H, mulberry32, TAU, W, wave} from '../lib';
import {Ctx, P2, mod1, mix} from '../ramadan/M201CompassConstruct';
import {at, E, glow, lin, P, Pg, R, rad, Scene} from './K201ParcelFold';

/** Dari dalam van penuh kotak: jalan bukit berundur ke arah matahari pagi. */
const VX = 960, VY = 440, r0 = mulberry32(9), K = Array.from({length: 200}, () => r0());
const st = (g: Ctx) => {
  g.fillStyle = lin(g, 0, 60, 0, 520, '#5b78b8', '#f3a487', '#ffd98a'); g.fillRect(0, 0, W, 560); E(g, 1080, 372, 92, 92, '#fff6cf'); glow(g, 1080, 372, 620, '255,220,140', 0.85);
  const hill = (y: number, a: number, s: number, c: string) => { let d = `M0 ${H}`; for (let x = 0; x <= W; x += 20) d += `L${x} ${y - a * (0.5 + 0.5 * Math.sin(x / 170 + s) * Math.cos(x / 97 + s * 2)) - a * 0.4 * Math.sin(x / 53 + s)}`; P(g, d + `L${W} ${H}Z`, c); };
  hill(420, 110, 1, '#c98ba0'); hill(450, 84, 3.1, '#9a6d92'); hill(474, 56, 5.4, '#6b5480'); g.fillStyle = lin(g, 0, 400, 0, 520, 'rgba(255,214,150,0)', 'rgba(255,214,150,0.6)'); g.fillRect(0, 400, W, 120);
};
const x3 = (x: number, y: number, z: number): P2 => [VX + (x * 700) / z, VY + (y * 700) / z];
const road = (g: Ctx, t: number) => {
  g.fillStyle = lin(g, 0, VY + 20, 0, H, '#c9a567', '#7d9150', '#3d5f3f'); g.fillRect(0, VY + 22, W, H); Pg(g, [x3(-1.5, 0.72, 0.7), x3(1.5, 0.72, 0.7), x3(1.5, 0.72, 26), x3(-1.5, 0.72, 26)], lin(g, 0, VY, 0, 900, '#d8a68a', '#6d6480', '#3e3d58'));
  for (const s of [-1.36, 1.36]) Pg(g, [x3(s - 0.03, 0.72, 0.7), x3(s + 0.03, 0.72, 0.7), x3(s + 0.03, 0.72, 26), x3(s - 0.03, 0.72, 26)], '#fff1d0');
  const N = 14, Z = 1.8, o = mod1(t * 8) * Z; for (let i = 0; i < N; i++) { const z = 0.5 + i * Z + o; Pg(g, [x3(-0.035, 0.72, z), x3(0.035, 0.72, z), x3(0.035, 0.72, z + 0.8), x3(-0.035, 0.72, z + 0.8)], '#fff1d0'); }
  // pokok dan tiang berundur ke ufuk: 4 corak x 1 pusingan
  const T = 16, ZT = 1.8, all = [] as [number, number][]; for (let i = 0; i < T; i++) all.push([i, 0.8 + mod1(i / T + t) * T * ZT]); all.sort((a, b) => b[1] - a[1]);
  for (const [i, z] of all) for (const s of [-1, 1]) { const q = K[i + (s > 0 ? 50 : 0)], [x, y] = x3(s * (2 + q * 1.7), 0.72, z), k = 700 / z, f = Math.min(1, z / 26); g.globalAlpha = Math.min(1, (T * ZT + 0.8 - z) / 3); const c = (a: number[], b: number[]) => `rgb(${a.map((v, j) => mix(v, b[j], f).toFixed(0)).join(',')})`; const w = [205, 150, 130];
    if (i % 4 === 0) { Pg(g, [[x, y], [x, y - k * 1.5]], null, c([60, 44, 62], w), Math.max(1, k * 0.045), false); Pg(g, [[x - k * 0.3, y - k * 1.36], [x + k * 0.3, y - k * 1.36]], null, c([60, 44, 62], w), Math.max(1, k * 0.035), false); }
    else { E(g, x + k * 0.1, y, k * 0.42, k * 0.05, 'rgba(30,30,50,0.3)'); Pg(g, [[x - k * 0.035, y], [x + k * 0.035, y], [x, y - k * 0.5]], c([80, 50, 50], w)); for (let q2 = 0; q2 < 3; q2++) { const Y = y - k * (0.2 + q2 * 0.28), ww = k * (0.34 - q2 * 0.08); Pg(g, [[x - ww, Y], [x + ww, Y], [x, Y - k * 0.46]], c([40, 84, 76], w)); Pg(g, [[x, Y], [x + ww, Y], [x, Y - k * 0.46]], c([84, 122, 82], w)); } } g.globalAlpha = 1; }
};
const box = (g: Ctx, x: number, y: number, w: number, h: number, i: number, t: number, side: number) => at(g, x + w / 2, y + h, () => {
  const d = side * 34; Pg(g, [[side * w / 2, -h], [side * w / 2 + d, -h + 16], [side * w / 2 + d, -14], [side * w / 2, 0]], '#e79a5c'); R(g, -w / 2, -h, w, h, 5, lin(g, -side * w / 2, 0, side * w / 2, 0, '#3a2638', '#70434a', '#b46a4e')); g.fillStyle = 'rgba(20,12,30,0.35)'; g.fillRect(-w * 0.07, -h, w * 0.14, h); Pg(g, [[side * w / 2, -h + 3], [side * w / 2, -3]], null, '#ffcf8c', 5, false); Pg(g, [[-w / 2 + 4, -h + 2], [w / 2, -h + 2]], null, 'rgba(255,190,130,0.45)', 4, false);
  if (i % 3 === 0) at(g, w * 0.26, -h * 0.5, () => P(g, 'M0 22C-34 -4 -22 -30 0 -14C22 -30 34 -4 0 22Z', '#e8604c')); if (i % 3 === 1) { P(g, `M${-w / 2} ${-h * 0.55}H${w / 2}`, null, '#2d8a84', 9, false); } if (i % 3 === 2) R(g, w * 0.14, -h * 0.72, w * 0.26, h * 0.26, 4, '#e9c79a');
}, 0.012 * wave(t, 3 + (i % 3), i / 5));
const dr = (g: Ctx, t: number) => {
  road(g, t); const b = 5 * wave(t, 7) + 3 * wave(t, 11, 0.2); g.save(); g.translate(0, b);
  // rangka van
  g.fillStyle = '#1b1428'; g.beginPath(); g.rect(-20, -30, W + 40, H + 60); g.roundRect(330, 86, 1260, 806, 60); g.fill('evenodd'); g.strokeStyle = '#ffb27a'; g.lineWidth = 5; g.beginPath(); g.roundRect(330, 86, 1260, 806, 60); g.stroke();
  Pg(g, [[300, 892], [1620, 892], [1980, 1110], [-60, 1110]], lin(g, 0, 892, 0, 1080, '#8a5550', '#33213a')); for (let i = -7; i < 8; i++) Pg(g, [[960 + i * 90, 894], [960 + i * 170, 1100]], null, 'rgba(255,190,140,0.12)', 6, false);
  for (const s of [-1, 1]) { Pg(g, [[960 + s * 630, 96], [960 + s * 720, 40], [960 + s * 720, 980], [960 + s * 630, 886]], lin(g, 960 + s * 630, 0, 960 + s * 720, 0, '#6d4350', '#2a1c33')); }
  let i = 0; for (const [x, y, w, h] of [[70, 640, 290, 230], [20, 430, 250, 205], [110, 250, 200, 178], [250, 760, 230, 170], [-60, 850, 300, 240]]) box(g, x, y, w, h, i++, t, 1); for (const [x, y, w, h] of [[1570, 610, 290, 250], [1650, 420, 240, 186], [1600, 250, 180, 168], [1450, 780, 220, 160], [1690, 850, 300, 240]]) box(g, x, y, w, h, i++, t, -1);
  g.fillStyle = '#120d1e'; g.fillRect(-20, -30, W + 40, 96); R(g, 760, 40, 400, 26, 13, '#f7d9a4'); glow(g, 960, 60, 420, '255,215,150', 0.24); for (const s of [0, 1]) at(g, 560 + s * 800, 66, () => { P(g, 'M0 0C-10 60 10 90 0 128', null, '#c99a5c', 9); E(g, 0, 146, 17, 20, null, '#c99a5c', 8); }, 0.13 * wave(t, 3, s * 0.2)); g.restore();
};
export const K215VanDoorsOpen: React.FC = () => <Scene st={st} dr={dr} />;
