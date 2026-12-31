import React from 'react';
import {H, mulberry32, TAU, W, wave} from '../lib';
import {Ctx, P2, mod1, seg} from '../ramadan/M201CompassConstruct';
import {at, E, lin, P, Pg, R, Scene, shadow} from './K201ParcelFold';

/** Pentas kertas: beg kraf berjalan dengan kaki kecil bersilih, mengembang dari rata lalu penuh. */
const N = 6, GAP = 400, PER = N * GAP, FY = 850, LG = ['#ff7f7a', '#4aa3df', '#ffc145'];
const st = (g: Ctx) => {
  g.fillStyle = lin(g, 0, 0, 0, 850, '#ffd9d6', '#ffe9df'); g.fillRect(0, 0, W, 860); const r = mulberry32(6);
  g.save(); g.shadowColor = 'rgba(120,50,60,0.28)'; g.shadowBlur = 24; g.shadowOffsetY = 12; for (const [y, c, a] of [[560, '#ffc3c0', 60], [640, '#ffaead', 44], [720, '#f79a9f', 30]] as const) { let d = `M-20 900V${y}`; for (let i = 0; i < 13; i++) d += `Q${i * 160 + 60} ${y - a * (1 + (i % 3) * 0.6)} ${i * 160 + 140} ${y}`; P(g, d + 'V900Z', c); } P(g, `M-20 ${FY - 6}H1940V1100H-20Z`, '#5fb7c9'); g.restore(); g.fillStyle = '#4ea3b6'; g.fillRect(0, 960, W, 120); for (let i = 0; i < 1300; i++) { g.fillStyle = r() > 0.5 ? 'rgba(255,255,255,0.09)' : 'rgba(80,40,40,0.05)'; g.fillRect(r() * W, r() * H, 2 + r() * 9, 1.6); }
  // tirai sisi
  g.save(); g.shadowColor = 'rgba(90,20,40,0.45)'; g.shadowBlur = 30; for (const s of [0, 1]) for (let i = 2; i >= 0; i--) { const x = s ? W - 50 - i * 46 : 50 + i * 46, q = s ? -1 : 1; P(g, `M${s ? W + 30 : -30} -20H${x}C${x + q * 24} 260 ${x - q * 26} 560 ${x + q * 8} 900H${s ? W + 30 : -30}Z`, ['#d8434e', '#c23542', '#ab2937'][i]); } g.restore();
};
const bag = (g: Ctx, k: number, full: number, i: number, st2: number) => {
  const w = 210, h = 250, d = 66 * k, c = [['#e9c48f', '#c79a61', '#a87c48'], ['#fff1dc', '#dcc6a6', '#bba382'], ['#f2b98b', '#cf8d60', '#ad7048']][i % 3];
  for (const s of [-1, 1]) { const lift = Math.max(0, s * st2) * 26, fx = s * 50 + st2 * s * 6 + d * 0.2; P(g, `M${fx} -14V${46 - lift}`, null, '#4b3340', 13, false); P(g, `M${fx - 10} ${52 - lift}H${fx + 34}C${fx + 36} ${34 - lift} ${fx + 8} ${32 - lift} ${fx - 10} ${38 - lift}Z`, LG[i % 3], null, 0, false); }
  if (full > 0) { at(g, d * 0.4, -h + 12, () => { for (const [x, q] of [[-66, 0], [-20, 1], [40, 2], [78, 1]] as const) at(g, x, 30 - 34 * full, () => { if (q === 0) { for (let j = -2; j < 3; j++) at(g, 0, 0, () => P(g, 'M0 0C-20 -50 -14 -96 0 -116C14 -96 20 -50 0 0Z', j % 2 ? '#4f9e68' : '#73bb74'), j * 0.3); } else if (q === 1) { R(g, -27, -86, 54, 110, 10, '#fff8ea'); R(g, -27, -52, 54, 26, 0, '#4aa3df'); P(g, 'M-27 -76L0 -108L27 -76Z', '#e6ddcb'); } else { P(g, 'M-30 24V-60C-30 -104 30 -104 30 -60V24Z', '#d98a3d'); for (const y of [-60, -34, -8]) P(g, `M-18 ${y}L18 ${y - 14}`, null, '#ffd592', 8); } }, 0.1 * (q - 1), 1, full); }); }
  if (k > 0.02) { Pg(g, [[w / 2, -h], [w / 2 + d, -h - d * 0.4], [w / 2 + d, -d * 0.4], [w / 2, 0]], c[1]); Pg(g, [[w / 2 + d * 0.5, -h - d * 0.2], [w / 2 + d, -h - d * 0.4], [w / 2 + d, -d * 0.4], [w / 2 + d * 0.5, -d * 0.2 - 40]], c[2]); }
  let z = `M${-w / 2} 0V${-h}`; for (let q = 0; q < 10; q++) z += `L${-w / 2 + (q + 0.5) * (w / 10)} ${-h - 13}L${-w / 2 + (q + 1) * (w / 10)} ${-h}`; P(g, z + 'V0Z', lin(g, -w / 2, 0, w / 2, 0, c[0], c[0], c[1])); P(g, `M${-w / 2 + 6} ${-h * 0.35}H${w / 2 - 6}`, null, `rgba(90,50,20,${0.28 * (1 - k * 0.6)})`, 3); at(g, 0, -h * 0.55, () => { [() => P(g, 'M0 40C-60 -4 -40 -52 0 -26C40 -52 60 -4 0 40Z', '#e2474f'), () => { P(g, 'M12 -46C-26 -44 -46 -20 -44 8C-40 36 -8 50 20 38C-6 34 -20 18 -20 -4C-20 -24 -6 -38 12 -46Z', '#f0a93a'); }, () => { P(g, 'M-44 -2L0 -42L44 -2V40H-44Z', '#fff1dc'); P(g, 'M-12 40V10H12V40Z', '#4aa3df'); }][i % 3](); });
};
const dr = (g: Ctx, t: number) => {
  const items = Array.from({length: N}, (_, i) => ({x: mod1(i / N + t) * PER - 260, i})).sort((a, b) => a.x - b.x);
  for (const {x, i} of items) { const u = (x + 260) / PER, k = seg(u, 0.12, 0.32), full = seg(u, 0.36, 0.5), ph = t * TAU * 9 + i * 2.1, s = Math.sin(ph), bob = Math.abs(Math.cos(ph)) * 13; shadow(g, x + 20, FY + 34, 150, 15, 0.4, '20,60,80'); at(g, x, FY - 20 - bob, () => bag(g, k, full, i, s), 0.055 * s); }
  // awan kertas bergantung tali + bintang berpusing
  g.save(); g.shadowColor = 'rgba(120,50,60,0.3)'; g.shadowBlur = 20; g.shadowOffsetY = 10; for (let i = 0; i < 3; i++) at(g, 440 + i * 520, -10, () => { P(g, 'M0 0V120', null, '#c98a8a', 4); if (i % 2) at(g, 0, 160, () => P(g, 'M0 -50L14 -15L50 -15L21 7L32 43L0 21L-32 43L-21 7L-50 -15L-14 -15Z', '#ffc145'), 0.3 * wave(t, 1)); else P(g, 'M-100 170C-112 134 -70 118 -46 132C-36 92 30 90 42 126C74 108 112 130 100 170Z', '#fff8f0'); }, 0.045 * wave(t, 1, i / 3)); g.restore();
};
export const K239PaperBagParade: React.FC = () => <Scene st={st} dr={dr} grain={0.12} />;
