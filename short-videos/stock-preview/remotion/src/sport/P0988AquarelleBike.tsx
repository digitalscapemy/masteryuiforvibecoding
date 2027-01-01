import React from 'react';
import {AbsoluteFill} from 'remotion';
import {TAU, useT, wave} from '../lib';
import {arr, Bike, blob, Ctx, Cv, mix, mod, rnd, S, sm} from './kit1720';

/** Cat air basah: tompok pelangi lembut merebak ke tepi dan surut, basikal muncul di atasnya. */
const CO = ['#ff7a8a', '#ffb25c', '#ffe07a', '#8fdca0', '#6fc8ec', '#9a9af0', '#e69ae0'];
const wash = (c: Ctx, t: number) => {
  c.fillStyle = '#fdfbf6'; c.fillRect(0, 0, 1920, 1080);
  rnd(6, 21, (r, i) => { const x = 180 + (i % 7) * 262 + (r() - 0.5) * 90, y = 380 + Math.floor(i / 7) * 190 + (r() - 0.5) * 90, ph = r(), b = 0.5 + 0.5 * wave(t, 1, ph), R = 130 + r() * 90 + 90 * b, k = mix(CO[i % 7], CO[(i + 1) % 7], r() * 0.5), sd = r() * 50; for (let l = 0; l < 5; l++) { const q = R * (1.12 - l * 0.13); c.globalAlpha = 0.085 + 0.05 * (1 - b); c.fillStyle = k; c.beginPath(); for (let a = 0; a <= 44; a++) { const e = (a / 44) * TAU, w = 1 + 0.1 * Math.sin(e * 3 + sd + l) + 0.07 * Math.sin(e * 5 - sd * 2 + l * 2) + 0.045 * Math.sin(e * 9 + sd + TAU * t) + 0.03 * Math.sin(e * 14 + sd * 3); const px = x + q * w * Math.cos(e), py = y + q * w * 0.82 * Math.sin(e); if (a) c.lineTo(px, py); else c.moveTo(px, py); } c.fill(); if (l === 0) { c.globalAlpha = 0.24; c.strokeStyle = k; c.lineWidth = 3; c.stroke(); } } }); c.globalAlpha = 1;
  rnd(9, 70, (r, i) => { const q = 0.5 + 0.5 * wave(t, 1, r()), s = (3 + r() * 13) * (0.6 + 0.4 * q); c.globalAlpha = 0.45; c.fillStyle = CO[i % 7]; c.beginPath(); c.arc(r() * 1920, 180 + r() * 800, s, 0, TAU); c.fill(); }); c.globalAlpha = 1;
  /* titisan jatuh dan mekar */ for (let i = 0; i < 6; i++) { const q = mod(t * 2 + i / 6), x = 240 + i * 290, y = 300 + ((i * 131) % 460), k = CO[(i * 3) % 7]; if (q < 0.18) { c.fillStyle = k; c.globalAlpha = 0.8; c.beginPath(); c.ellipse(x, y - 330 * (1 - q / 0.18), 8, 13, 0, 0, TAU); c.fill(); } else { const e = (q - 0.18) / 0.82; c.globalAlpha = 0.34 * (1 - e); c.fillStyle = k; c.beginPath(); for (let a = 0; a <= 40; a++) { const g = (a / 40) * TAU, R = 150 * sm(0, 1, e) ** 0.6 * (1 + 0.16 * Math.sin(g * 7 + i) + 0.08 * Math.sin(g * 13)); if (a) c.lineTo(x + R * Math.cos(g), y + R * Math.sin(g)); else c.moveTo(x + R * Math.cos(g), y + R * Math.sin(g)); } c.fill(); } } c.globalAlpha = 1;
  rnd(12, 1500, (r) => { c.fillStyle = r() > 0.5 ? 'rgba(255,255,255,0.3)' : 'rgba(150,130,110,0.07)'; c.fillRect(r() * 1920, r() * 1080, 2 + r() * 3, 2); });
};
export const P0988AquarelleBike: React.FC = () => {
  const t = useT(), I = '#33406a', c0 = {f: I, tire: I, rim: I, sp: I, seat: I, bar: I, metal: I};
  const b = (k: string, f: string, o: number, dx: number, dy: number) => <g key={k} opacity={o} transform={`translate(${dx} ${dy})`}><Bike x={960} y={890} s={1.75} kind="city" a={t * 360} k={t * 360} n={14} deep={12} c={{f, tire: mix(f, '#33406a', 0.5), rim: f, sp: mix(f, '#33406a', 0.3), seat: '#a8603a', bar: '#a8603a', metal: mix(f, '#33406a', 0.3)}} /></g>;
  return <AbsoluteFill><Cv draw={wash} s={1} /><S bg="transparent">
    {arr(4, (i) => <path key={i} d={blob(i + 5, 960 + (i - 1.5) * 90, 898, 430 - i * 50, 26 - i * 3, 12, 0.16)} fill={['#8fdca0', '#6fc8ec', '#5fb08a', '#9a9af0'][i]} opacity={0.3} />)}
    {b('a', '#6fb5e8', 0.35, 7, 5)}{b('b', '#ff7a8a', 0.4, -5, 3)}<g opacity={0.86}><Bike x={960} y={890} s={1.75} kind="city" a={t * 360} k={t * 360} n={18} deep={6} fender="#5a6aa0" c={{...c0, f: '#3f5fb0', seat: '#8a4a2a', bar: '#8a4a2a'}} kids={<g><path d="M106 -148H190L178 -92H118Z" fill="#d9a05a" stroke={I} strokeWidth={3} opacity={0.9} />{arr(6, (i) => { const w = 4 * wave(t, 2, i * 0.13); return <g key={i}><path d={`M${116 + i * 13} -146Q${116 + i * 13 + w} -172 ${106 + i * 17 + w} ${-188 - (i % 3) * 15}`} stroke="#5fa86a" strokeWidth={4} fill="none" />{arr(5, (p) => <circle key={p} cx={106 + i * 17 + w + 9 * Math.cos(p * 1.257)} cy={-190 - (i % 3) * 15 + 9 * Math.sin(p * 1.257)} r={8} fill={CO[i]} opacity={0.75} />)}<circle cx={106 + i * 17 + w} cy={-190 - (i % 3) * 15} r={5} fill="#ffe07a" /></g>; })}</g>} /></g>
  </S></AbsoluteFill>;
};
