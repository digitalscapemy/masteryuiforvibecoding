import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, useT, W} from '../lib';

/** Pekan piksel menatal: lampu rumah padam dan menyala, asap cerobong bertingkat, bulan dan bintang 8-bit. */
const fr = (x: number) => ((x % 1) + 1) % 1;
const hx = (c: string) => [1, 3, 5].map((i) => parseInt(c.slice(i, i + 2), 16));
const mix = (a: string, b: string, u: number) => { const p = hx(a), q = hx(b), k = Math.max(0, Math.min(1, u)); return `rgb(${p.map((v, i) => Math.round(v + (q[i] - v) * k)).join(',')})`; };
/** n item rawak tetap */
const many = <T,>(seed: number, n: number, f: (r: () => number, i: number) => T): T[] => { const r = mulberry32(seed); return Array.from({length: n}, (_, i) => f(r, i)); };
const seq = (n: number) => Array.from({length: n}, (_, i) => i);
const PX = 10, C = 192, P = 192;
const px = (x: number, y: number, w: number, h: number, f: string, k?: React.Key, o?: number) => <rect key={k} x={x * PX} y={y * PX} width={w * PX + 0.4} height={h * PX + 0.4} fill={f} opacity={o} />;
const HS = many(6, 8, (r, i) => ({x: i * 24 + Math.floor(r() * 3), w: 16 + Math.floor(r() * 3) * 2, h: 14 + Math.floor(r() * 10), c: [['#d9705a', '#a84a44'], ['#e8c27a', '#b88a4a'], ['#7fa8c9', '#527a9e'], ['#c9a0c9', '#946e9a'], ['#8fc0a0', '#5e8f74']][i % 5], rf: ['#5a3a5e', '#3f4a78', '#7a3a4a'][Math.floor(r() * 3)], ch: r() > 0.3, d: r(), g: Math.floor(r() * 3)}));
const BH = many(9, 24, (r, i) => ({x: i * 8, w: 8, h: 14 + Math.floor(r() * 22), l: many(i + 40, 4, (q) => [1 + Math.floor(q() * 5), 2 + Math.floor(q() * 14), q()])}));
const ST = many(3, 60, (r) => ({x: Math.floor(r() * C), y: Math.floor(r() * 50), p: r()}));
const MT = many(5, 12, (r, i) => ({x: i * 16, h: 16 + Math.floor(r() * 16)}));

export const W271PixelTownLights: React.FC = () => {
  const t = useT();
  const q = Math.floor, on = (d: number) => { const a = 0.08 + d * 0.4, b = 0.58 + d * 0.32; return t > a && t < b ? (t < a + 0.03 && q(t * 200) % 2 ? 1 : 0) : 1; };
  const wrap = (k: number, el: (o: number) => React.ReactNode) => { const s = q(fr(t * k) * P); return [0, P].map((o) => <g key={o} transform={`translate(${(o - s) * PX} 0)`}>{el(o)}</g>); };
  return (
    <AbsoluteFill style={{background: '#141a3c'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        {['#141a3c', '#1b2450', '#263066', '#36407c', '#4d4f90', '#7560a0', '#a878a8', '#d998a8'].map((c, i) => px(0, i * 9, C, 9.1, c, i))}
        {ST.map((s, i) => px(s.x, s.y, 1, 1, '#fff6c8', i, q(t * 12 + s.p * 12) % 6 ? 0.8 : 0.2))}
        {[[4, 0, 8], [2, 1, 12], [1, 2, 14], [0, 4, 16]].map(([x, y, w], i) => <g key={i}>{px(28 + x, 12 + y, w, 16 - y * 2, '#fff3c0')}</g>)}{px(33, 15, 3, 3, '#e8d08a')}{px(38, 21, 4, 3, '#e8d08a')}{px(32, 22, 2, 2, '#e8d08a')}
        {wrap(1, () => MT.map((m, i) => <g key={i}>{seq(8).map((k) => px(m.x - 8 + k * 2, 72 - m.h + k * (m.h / 8), 32 - k * 0 - k * 4 + k * 4 * 0 > 0 ? (k + 1) * 4 : 0, m.h / 8 + 0.2, '#5a4f8a', k))}{px(m.x - 8, 71, 18, 10, '#5a4f8a')}</g>))}
        {wrap(1, () => BH.map((b, i) => <g key={i}>{px(b.x, 86 - b.h, b.w, b.h + 2, i % 2 ? '#2f3468' : '#383d76')}{b.l.map(([x, y, d], k) => px(b.x + x, 86 - b.h + (y % (b.h - 2)) + 1, 1, 2, on(d) ? '#ffcf6a' : '#262b58', k))}</g>))}
        {px(0, 86, C, 22, '#2a3a4a')}{px(0, 86, C, 2, '#4a7a5a')}
        {wrap(2, () => <g>{HS.map((h, i) => { const y = 88, l = on(h.d), l2 = on(fr(h.d + 0.3)), rh = h.w / 2 + 2; return <g key={i}>
          {h.ch && <g>{px(h.x + h.w - 5, y - h.h - rh + 1, 3, rh, h.c[1])}{px(h.x + h.w - 6, y - h.h - rh, 5, 1, '#e8d8c0')}{l ? seq(4).map((k) => { const u = q(fr(t * 2 + k / 4 + i * 0.13) * 12); return px(h.x + h.w - 4 + q(u / 3), y - h.h - rh - 2 - u, 1 + q(u / 4), 1 + q(u / 5), '#c9c4dc', 's' + k, 0.8 - u * 0.055); }) : null}</g>}
          {seq(rh).map((k) => px(h.x - 2 + k, y - h.h - k - 1, h.w + 4 - k * 2, 1.1, k % 3 === 2 ? mix(h.rf, '#ffffff', 0.16) : h.rf, k))}{px(h.x, y - h.h, h.w, h.h, h.c[0])}{px(h.x + h.w - 3, y - h.h, 3, h.h, h.c[1])}{px(h.x, y - h.h, h.w, 1, '#2a2040', undefined, 0.35)}
          {[2, h.w - 8].map((wx, k) => { const v = k ? l2 : l; return <g key={k}>{px(h.x + wx, y - h.h + 3, 5, 5, v ? '#ffe08a' : '#242a4e')}{v ? px(h.x + wx, y - h.h + 3, 5, 1, '#fff6d0') : px(h.x + wx + 1, y - h.h + 4, 1, 1, '#4a5488')}{px(h.x + wx + 2, y - h.h + 3, 1, 5, h.c[1])}</g>; })}
          {px(h.x + h.w / 2 - 2, y - 7, 4, 7, '#4a2a3a')}{px(h.x + h.w / 2 + 1, y - 4, 1, 1, '#ffd84a')}{!l && h.g !== 1 && <g>{px(h.x + h.w + 2, y - 8, 1, 8, '#e8d8c0')}{px(h.x + h.w + 0, y - 9, 5, 4, '#e0486a')}{px(h.x + h.w + 1, y - 8, 3, 1, '#fff')}</g>}
          {h.g === 1 && <g>{px(h.x + h.w + 3, y - 5, 2, 5, '#5a3a2a')}{px(h.x + h.w + 0, y - 12, 8, 7, '#3a7a5a')}{px(h.x + h.w + 1, y - 13, 6, 1, '#3a7a5a')}{px(h.x + h.w + 1, y - 11, 3, 2, '#5aa878')}</g>}</g>; })}
          {seq(16).map((i) => <g key={i}>{px(i * 12, 88, 6, 1, '#5aa878')}</g>)}{seq(4).map((i) => <g key={i}>{px(i * 48 + 21, 74, 1, 16, '#1a1e3a')}{px(i * 48 + 18, 73, 7, 1, '#1a1e3a')}{px(i * 48 + 18, 74, 2, 2, '#ffe08a')}{px(i * 48 + 23, 74, 2, 2, '#ffe08a')}</g>)}</g>)}
        {px(0, 91, C, 13, '#23284a')}{px(0, 91, C, 1, '#6a6f9a')}{px(0, 104, C, 4, '#4a7a5a')}{wrap(4, () => seq(16).map((i) => px(i * 12, 97, 6, 1, '#ffd84a', i)))}
      </svg>
    </AbsoluteFill>
  );
};
