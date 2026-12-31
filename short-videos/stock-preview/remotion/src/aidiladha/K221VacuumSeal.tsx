import React from 'react';
import {H, mulberry32, TAU, W, wave} from '../lib';
import {Ctx, P2, mod1, mix, seg} from '../ramadan/M201CompassConstruct';
import {at, clip, E, glow, lin, P, Pg, R, rad, Scene, shadow} from './K201ParcelFold';

/** Keratan rentas mesin vakum: beg lutsinar mengecut rapat pada bungkusan, bar pemanas menutup hujungnya. */
const st = (g: Ctx) => {
  g.fillStyle = lin(g, 0, 0, 0, H, '#dfe9e4', '#c2d3cd', '#93aaa6'); g.fillRect(0, 0, W, H); for (let x = 0; x < W; x += 120) for (let y = 0; y < 800; y += 120) { R(g, x + 3, y + 3, 114, 114, 6, `rgba(255,255,255,${0.13 + ((x * 7 + y * 3) % 5) * 0.03})`); }
  g.fillStyle = lin(g, 0, 838, 0, H, '#7f949a', '#48595f'); g.fillRect(0, 838, W, 250); g.fillStyle = 'rgba(255,255,255,0.65)'; g.fillRect(0, 838, W, 6); shadow(g, 900, 870, 860, 40, 0.5);
  // badan mesin (keratan)
  P(g, 'M180 850V430C180 396 206 370 240 370H1130V300C1130 262 1160 234 1198 234H1640C1690 234 1720 266 1720 312V850Z', lin(g, 0, 234, 0, 850, '#f7fbf9', '#cfdcd9', '#a3b7b6'), '#6f868a', 5);
  P(g, 'M224 790V446C224 428 236 414 254 414H1096V790Z', lin(g, 0, 414, 0, 790, '#33464d', '#22323a'), '#17242b', 6); g.fillStyle = lin(g, 0, 752, 0, 790, '#c9d7d8', '#7d9296'); g.fillRect(227, 752, 866, 36);
  P(g, 'M1176 790V430H1674V790Z', lin(g, 0, 430, 0, 790, '#3a4e55', '#27383f'), '#17242b', 6); R(g, 1176, 262, 498, 128, 22, '#27383f'); for (let i = 0; i < 7; i++) R(g, 212 + i * 0, 0, 0, 0, 0); for (const x of [240, 1080, 1700]) E(g, x, 822, 8, 8, '#6f868a');
  P(g, 'M1096 700H1240', null, '#8fa5a8', 44); P(g, 'M1096 700H1240', null, '#1c2a31', 30);
};
const parcel = (g: Ctx) => { R(g, -190, -150, 380, 150, 26, lin(g, 0, -150, 0, 0, '#fbf2e2', '#d9c4a2')); R(g, -190, -150, 380, 46, 26, 'rgba(255,255,255,0.5)'); g.fillStyle = '#59a83c'; g.fillRect(-190, -94, 380, 26); at(g, 0, -80, () => { E(g, 0, 0, 44, 44, '#fbf2e2', '#59a83c', 7); P(g, 'M-20 8C-20 -10 -6 -18 6 -16C16 -20 24 -14 24 -8L14 -4V16H6V6H-10V16H-18Z', '#3e7f28'); }); for (const x of [-110, 110]) P(g, `M${x} -148C${x + 12} -100 ${x - 10} -50 ${x} -2`, null, 'rgba(120,90,50,0.25)', 5); };
const dr = (g: Ctx, t: number) => {
  const v = seg(t, 0.12, 0.44) - seg(t, 0.84, 0.98), heat = seg(t, 0.46, 0.52) - seg(t, 0.64, 0.72), clampD = seg(t, 0.44, 0.49) - seg(t, 0.7, 0.78), X = 600, Y = 752, wr = 0.5 + 0.5 * v;
  at(g, X, Y, () => parcel(g));
  // beg: bahagian atas mengempis
  const top: P2[] = [], n = 60; for (let i = 0; i <= n; i++) { const x = -300 + (i / n) * 770, d = Math.abs(x) < 196 ? 156 : x < 0 ? Math.max(8, 156 - (Math.abs(x) - 196) * 2.1) : Math.max(8, 156 - (x - 196) * 1.6), puff = 262 * Math.pow(Math.max(0, Math.sin((Math.PI * (i / n) ** 0.86))), 0.6) + 8, r = 2.4 * Math.sin(i * 1.9) * v + 5 * wave(t, 3, i / 14) * (1 - v); top.push([X + x, Y - Math.max(d, mix(puff, d, v)) + r - (i === 0 || i === n ? -r : 0)]); }
  const bag: P2[] = [[X - 304, Y - 4], ...top, [X + 474, Y - 4]]; Pg(g, bag, lin(g, 0, Y - 280, 0, Y, `rgba(214,244,250,${0.34 + 0.1 * v})`, 'rgba(180,225,235,0.18)'), 'rgba(225,250,255,0.95)', 5);
  for (let q = 0; q < 9; q++) { const i = 8 + q * 5, a = top[i], b = top[Math.min(n, i + 3)]; Pg(g, [[a[0] + 4, a[1] + 14], [b[0], b[1] + 22 + 16 * v]], null, `rgba(255,255,255,${0.3 + 0.5 * v})`, 5, false); } Pg(g, top.slice(10, 26).map(([x, y]) => [x, y + 9] as P2), null, 'rgba(255,255,255,0.75)', 9, false);
  // udara keluar ke pam
  const flow = (seg(t, 0.1, 0.16) - seg(t, 0.42, 0.48)), r = mulberry32(3); for (let i = 0; i < 46; i++) { const u = mod1(t * 5 + r()), q = r(), s = r(), x0 = X - 220 + q * 560, y0 = Y - 210 * s - 20, x = u < 0.6 ? mix(x0, 1090, (u / 0.6) ** 1.6) : mix(1090, 1290, (u - 0.6) / 0.4), y = u < 0.6 ? mix(y0, 700 + (s - 0.5) * 18, (u / 0.6) ** 0.9) : 700 + (s - 0.5) * 18, o = Math.sin(u * Math.PI) * flow; E(g, x, y, 6.5, 6.5, `rgba(140,225,255,${0.85 * o})`); }
  // pengapit pemanas
  at(g, 1010, 420 + 262 * clampD, () => { R(g, -13, -420, 26, 420, 5, lin(g, -13, 0, 13, 0, '#e8f1f0', '#8aa0a4')); R(g, -58, -8, 116, 56, 10, lin(g, 0, -8, 0, 48, '#b9c9cb', '#6b8186')); R(g, -48, 44, 96, 18, 5, `rgb(${90 + 165 * heat},${70 + 70 * heat},${70 - 20 * heat})`); }); R(g, 962, 740, 96, 16, 5, `rgb(${90 + 165 * heat},${70 + 70 * heat},${70 - 20 * heat})`); if (heat > 0) glow(g, 1010, 740, 210, '255,140,60', 0.75 * heat);
  // pam: rotor
  const hub = (x: number, y: number, R0: number, k: number) => { E(g, x, y, R0, R0, rad(g, x - 30, y - 30, R0 * 1.5, '#7d959b', '#3c5158'), '#a9bdc0', 6); for (let q = 0; q < 6; q++) at(g, x, y, () => P(g, `M-10 0C-14 ${-R0 * 0.5} 16 ${-R0 * 0.6} 22 ${-R0 * 0.84}C34 ${-R0 * 0.5} 18 ${-R0 * 0.2} 10 0Z`, '#c9d7d8', '#4c6067', 3), (q * TAU) / 6 + k * t * TAU); E(g, x, y, 24, 24, '#59a83c'); E(g, x, y, 9, 9, '#e8f1f0'); }; hub(1340, 640, 118, 5); hub(1552, 566, 84, -7); P(g, 'M1624 566H1674', null, '#8fa5a8', 26); g.strokeStyle = '#1c2a31'; 
  // panel: jarum tanpa angka + lampu
  at(g, 1280, 368, () => { E(g, 0, 0, 82, 82, '#f3f8f6', '#6f868a', 7, 0, Math.PI, TAU); for (let i = 0; i <= 8; i++) { const a = Math.PI + (i / 8) * Math.PI; Pg(g, [[Math.cos(a) * 62, Math.sin(a) * 62], [Math.cos(a) * 74, Math.sin(a) * 74]], null, i > 5 ? '#e2673f' : '#6f868a', 5, false); } const a = Math.PI * (1.08 + 0.8 * v + 0.012 * wave(t, 9)); Pg(g, [[0, 0], [Math.cos(a) * 60, Math.sin(a) * 60]], null, '#e2673f', 7, false); E(g, 0, 0, 10, 10, '#33464d'); });
  for (let i = 0; i < 5; i++) { const on = [v > 0.05, v > 0.5, v > 0.95, heat > 0.3, heat < 0.05 && v > 0.95 && t > 0.6][i]; R(g, 1410 + i * 48, 312, 32, 32, 9, on ? (i === 3 ? '#ff8f3f' : '#7ee04f') : '#4a5e65'); if (on) glow(g, 1426 + i * 48, 328, 54, i === 3 ? '255,150,60' : '130,230,90', 0.5); }
  g.fillStyle = 'rgba(255,255,255,0.09)'; Pg(g, [[300, 418], [420, 418], [300, 750], [230, 750], [230, 600]], 'rgba(255,255,255,0.06)');
};
export const K221VacuumSeal: React.FC = () => <Scene st={st} dr={dr} grain={0.05} />;
