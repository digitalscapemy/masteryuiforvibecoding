import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, useT, W} from '../lib';

/** Bank 8-bit dalam ribut: hujan piksel, kilat menyambar, tingkap padam dan bendera berkibar bertingkat. */
const fr = (x: number) => ((x % 1) + 1) % 1;
/** n item rawak tetap */
const many = <T,>(seed: number, n: number, f: (r: () => number, i: number) => T): T[] => { const r = mulberry32(seed); return Array.from({length: n}, (_, i) => f(r, i)); };
const seq = (n: number) => Array.from({length: n}, (_, i) => i);
const PX = 12, C = 160, R = 90;
const px = (x: number, y: number, w: number, h: number, f: string, k?: React.Key, o?: number) => <rect key={k} x={x * PX} y={y * PX} width={w * PX + 0.4} height={h * PX + 0.4} fill={f} opacity={o} />;
const CT = many(5, 30, (r, i) => ({x: i * 6 - 4, w: 5 + Math.floor(r() * 5), h: 10 + Math.floor(r() * 26), l: many(i + 90, 5, (q) => [Math.floor(q() * 4), Math.floor(q() * 20)])}));
const RN = many(8, 110, (r) => ({x: Math.floor(r() * 176), p: r(), k: 3 + Math.floor(r() * 4), l: 2 + Math.floor(r() * 3)}));
const CD = (sd: number) => many(sd, 20, (r, i) => ({x: i * 8 + Math.floor(r() * 6), y: Math.floor(r() * 5), w: 10 + Math.floor(r() * 12), h: 3 + Math.floor(r() * 5)}));
const C1 = CD(3), C2 = CD(14);
const BOLT = [[0, 0, 5, 2], [-1, 2, 5, 3], [-3, 5, 5, 3], [-5, 8, 5, 3], [-6, 11, 9, 2], [0, 13, 4, 3], [-2, 16, 4, 3], [-4, 19, 4, 3], [-6, 22, 3, 3], [-7, 25, 2, 3], [-8, 28, 2, 3]];

export const W224PixelBankStorm: React.FC = () => {
  const t = useT();
  const fl = (c: number) => { const d = t - c; return d >= 0 && d < 0.055 ? (Math.floor(d * 100) % 2 ? 0.35 : 1) : 0; }, f1 = fl(0.02), f2 = fl(0.42), f3 = fl(0.71), F = Math.max(f1, f2, f3), q = (v: number) => Math.floor(v), dark = (i: number) => t > 0.44 + (i % 4) * 0.02 && t < 0.86 + (i % 5) * 0.02;
  const wv = q(t * 24) % 4;
  return (
    <AbsoluteFill style={{background: '#1b1040'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        {['#1b1040', '#251552', '#331b66', '#452377', '#5b2d86', '#743a90'].map((c, i) => px(0, i * 12, C, 12.1, F > 0.5 ? ['#5b4a9e', '#6a55aa', '#7c62b6', '#8f70c0', '#a37fca', '#b890d2'][i] : c, i))}
        {C1.map((c, i) => [0, 160].map((o) => px(c.x + o - q(t * 160), c.y, c.w, c.h, F ? '#8f7cc8' : '#2e1a5c', `${i}-${o}`)))}{C2.map((c, i) => [0, 160].map((o) => px(c.x + o - q(fr(t * 2) * 160), c.y - 2, c.w, c.h, F ? '#b3a0e0' : '#432a78', `b${i}-${o}`)))}
        {f1 > 0 && BOLT.map((b, i) => px(26 + b[0], 8 + b[1], b[2], b[3], i % 2 ? '#fff6a8' : '#ffffff', 'x' + i, f1))}{f2 > 0 && BOLT.map((b, i) => px(110 + b[0], 0 + b[1], b[2], b[3], '#fff6a8', 'y' + i, f2))}{f3 > 0 && BOLT.map((b, i) => px(140 - b[0], 8 + b[1], b[2], b[3], i % 2 ? '#fff6a8' : '#ffffff', 'z' + i, f3))}
        {CT.map((b, i) => <g key={i}>{px(b.x, 78 - b.h, b.w, b.h, F ? '#4a3b80' : i % 2 ? '#1a1038' : '#221546')}{b.l.map(([x, y], k) => px(b.x + 1 + (x % (b.w - 2)), 78 - b.h + 2 + (y % (b.h - 3)), 1, 1, '#ffd84a', k, dark(i + k) ? 0.12 : 0.9))}</g>)}
        {px(0, 78, C, 12, '#12092a')}{px(0, 78, C, 1, '#3a6b4a')}{seq(40).map((i) => px(i * 4 + (i % 3), 79 + (i * 5) % 10, 2, 1, '#221546', i))}
        {seq(4).map((i) => px(52 + i * 2, 76 - i * 2 + 1, 68 - i * 4, 2, i % 2 ? '#7fae8a' : '#a9d6a4', 's' + i))}
        {px(60, 40, 52, 30, '#1c2a3a')}{px(60, 40, 52, 3, '#101a28')}
        {seq(4).map((i) => { const d = dark(i * 3 + 1); return <g key={i}>{px(65 + i * 12, 46, 5, 12, d ? '#142030' : '#ffd84a')}{px(67 + i * 12, 46, 1, 12, '#1c2a3a')}{px(65 + i * 12, 51, 5, 1, '#1c2a3a')}{px(65 + i * 12, 46, 5, 1, d ? '#1c2a3a' : '#fff6a8')}</g>; })}
        {px(81, 58, 10, 12, '#5a2a3a')}{px(82, 59, 4, 11, '#7a3a4a')}{px(87, 59, 3, 11, '#7a3a4a')}{px(85, 64, 1, 1, '#ffd84a')}{px(87, 64, 1, 1, '#ffd84a')}
        {[58, 72, 95, 109].map((x) => <g key={x}>{px(x, 40, 6, 30, '#a9d6a4')}{px(x, 40, 2, 30, '#e3f7d0')}{px(x + 5, 40, 1, 30, '#5f8f78')}{px(x - 1, 69, 8, 2, '#d0efc0')}{px(x - 1, 38, 8, 2, '#d0efc0')}</g>)}
        {px(54, 34, 64, 4, '#a9d6a4')}{px(54, 34, 64, 1, '#e3f7d0')}{seq(16).map((i) => px(55 + i * 4, 36, 2, 1, '#5f8f78', 'd' + i))}
        {seq(12).map((i) => px(52 + i * 3 - (i ? 1 : 0), 33 - i, 68 - i * 6 + (i ? 2 : 0), 1.1, i > 1 && i < 11 ? '#7fae8a' : '#d0efc0', 'p' + i))}{seq(12).map((i) => <g key={i}>{px(51 + i * 3, 33 - i, 3, 1, '#e3f7d0')}{px(118 - i * 3, 33 - i, 3, 1, '#e3f7d0')}</g>)}{px(84, 26, 4, 4, '#ffd84a')}{px(85, 27, 2, 2, '#c98a2a')}
        {px(85, 8, 1, 14, '#e3f7d0')}{seq(5).map((i) => px(86 + i * 2, 8 + [0, 1, 0, -1][(i + wv) % 4], 2, 6, i % 2 ? '#e0486a' : '#ff6a86', 'f' + i))}
        {RN.map((d, i) => { const u = fr(d.p + t * d.k * 2), y = q(u * 96) - 6; return px(d.x - q(u * 14), y, 0.5, d.l, F ? '#ffffff' : '#7fd8ff', i, 0.65); })}
        {seq(30).map((i) => q(t * 60 + i * 7) % 10 < 2 ? px((i * 53) % 160, 79 + (i * 7) % 10, 2, 0.5, '#7fd8ff', 'k' + i, 0.8) : null)}
      </svg>
    </AbsoluteFill>
  );
};
