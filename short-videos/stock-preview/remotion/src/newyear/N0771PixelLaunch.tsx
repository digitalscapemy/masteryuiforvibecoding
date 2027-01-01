import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, useT, W, wave} from '../lib';

const md = (v: number, m = 1) => ((v % m) + m) % m;
/** Digit bitmap 5×7. */
const BM: Record<number, string[]> = {2: ['01110', '10001', '00001', '00110', '01000', '10000', '11111'], 0: ['01110', '10001', '10001', '10001', '10001', '10001', '01110'], 8: ['01110', '10001', '10001', '01110', '10001', '10001', '01110']};
/** Sel "2028": [lajur 0..22, baris 0..6, digit]. */
const CELLS = [2, 0, 2, 8].flatMap((d, n) => BM[d].flatMap((row, j) => row.split('').flatMap((v, i) => (v === '1' ? [[n * 6 + i, j, n]] : []))));
const r = mulberry32(771);
const RK = ['....rr....', '...rrrr...', '...wwww...', '..wwwwww..', '..wwbbww..', '..wbccbw..', '..wbccbw..', '..wwbbww..', '..wwwwww..', '..wwwwww..', '..wwwwgg..', 'r.wwwwgg.r', 'rrwwwwggrr', 'rrwwwwggrr', 'rrwwwwggrr', 'rr.kkkk.rr', 'r..kkkk..r'];
const PC: Record<string, string> = {r: '#f0523c', w: '#f6f1e4', b: '#3a4a86', c: '#7fe0ff', g: '#c9c2b6', k: '#4a4458'};
const ST = Array.from({length: 80}, () => [Math.floor(r() * 160), Math.floor(r() * 180), r()]);
const CL = Array.from({length: 9}, (_, i) => ({x: [4, 22, 128, 146, 12, 138, 30, 118, 2][i], y: i * 20, w: 16 + Math.floor(r() * 12)}));
/** Roket piksel melancar melepasi awan berbentuk 2028, gaya game 16-bit. */
export const N0771PixelLaunch: React.FC = () => {
  const t = useT();
  const u = 12, fr = Math.floor(md(t) * 120), T = fr / 120;
  const px: React.ReactNode[] = []; let k = 0; const R = (x: number, y: number, w: number, h: number, f: string, o = 1) => px.push(<rect key={k++} x={x * u} y={y * u} width={w * u} height={h * u} fill={f} opacity={o} />);
  ['#141a44', '#1b2a66', '#254088', '#3a62a8', '#6a8cc4', '#a8b4d4', '#f0b48c', '#f7cf9c'].forEach((c, i) => R(0, i * 11.25, 160, 11.5, c)); for (let i = 1; i < 8; i++) for (let x = 0; x < 80; x++) R(x * 2 + (i % 2), i * 11.25 - 1, 1, 1, ['#141a44', '#1b2a66', '#254088', '#3a62a8', '#6a8cc4', '#a8b4d4', '#f0b48c'][i]  === '' ? '' : ['#1b2a66', '#254088', '#3a62a8', '#6a8cc4', '#a8b4d4', '#f0b48c', '#f7cf9c'][i - 1]);
  ST.forEach(([x, y, p]) => { const Y = Math.floor(md(y + T * 90, 90)); if (Y < 40) R(x, Y, 1, 1, '#fff', Math.floor(md(p * 8 + T * 10) * 3) ? 0.9 : 0.3); });
  CL.forEach((c, i) => { const Y = Math.floor(md(c.y + T * 180, 180)) - 30; if (Y < 92) { R(c.x - 4, Y + 3, c.w, 4, '#dfe6f6'); R(c.x, Y, c.w - 10, 4, '#fff'); R(c.x - 4, Y + 6, c.w, 1, '#a9b9dc'); } });
  CELLS.forEach(([i, j, n]) => { const X = 7 + i * 3 + (n > 1 ? 79 - 2 : 0) - (n > 1 ? 0 : 0), Y = 30 + j * 4 + Math.round(wave(T, 1, n * 0.2) * 2); R(X, Y + 1, 3, 4, '#b9c6e6'); R(X, Y, 3, 4, '#fff'); });
  const ry = 24 + Math.round(wave(T, 2) * 2), rx = 70 + (fr % 2 ? 0 : 0); for (let i = 0; i < 26; i++) { const a = md(i * 7 + fr * 2, 60), w = 4 + Math.floor(a / 5); R(75 - w + ((i * 13) % (w * 2)), ry + 36 + a * 0.9 | 0, 3 + (i % 3), 3, a < 12 ? '#ffe9a0' : a < 24 ? '#ffa03c' : ['#e9e4ea', '#c9c4d6', '#a9a6c2'][i % 3]); }
  const fl = 8 + (fr % 4) * 2; R(72, ry + 34, 6, fl, '#ff8a2c'); R(73, ry + 34, 4, fl - 3, '#ffe05a'); R(74, ry + 34, 2, fl - 6, '#fff8d8');
  RK.forEach((l, j) => l.split('').forEach((c, i) => { if (c !== '.') R(65 + i * 2, ry + j * 2, 2, 2, PC[c]); }));
  return (
    <AbsoluteFill style={{background: '#1a2a5c'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
<g shapeRendering="crispEdges">{px}</g>
      </svg>
    </AbsoluteFill>
  );
};
