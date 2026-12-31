import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, useT, W} from '../lib';

/** Permainan arked 8-bit: permata melompat dari bar ke bar; bar yang ditinggalkan merah dan runtuh. */
const PX = 12, N = 8, GAP = 26, PER = N * GAP, r = mulberry32(88);
const HT = [34, 40, 30, 36, 26, 38, 32, 28];
const SKY = Array.from({length: 26}, (_, i) => ({x: i * 8, w: 6 + Math.floor(r() * 3), h: 12 + Math.floor(r() * 24), l: Array.from({length: 14}, () => r() > 0.5)}));
const ST = Array.from({length: 46}, () => ({x: Math.floor(r() * 160), y: Math.floor(r() * 44), k: Math.floor(r() * 8)}));
const GEM = ['....1111....', '..11222211..', '.1122222231.', '112244422331', '122444222331', '122422223331', '.1222223331.', '.1122233311.', '..11233311..', '...112311...', '....1111....'];
const GC: Record<string, string> = {'1': '#1b1036', '2': '#ffd84a', '3': '#f08c1e', '4': '#fffbe0'};
const HEART = ['.11.11.', '1111111', '1111111', '.11111.', '..111..', '...1...'];
const R: React.FC<{x: number; y: number; w: number; h: number; c: string; o?: number}> = ({x, y, w, h, c, o}) => <rect x={Math.round(x) * PX} y={Math.round(y) * PX} width={w * PX} height={h * PX} fill={c} opacity={o} />;
const mod = (a: number, b: number) => ((a % b) + b) % b;
export const W025PixelCoinRun: React.FC = () => {
  const t = Math.floor(useT() * 200 + 1e-6) / 200, cam = t * PER, k = t * N, i0 = Math.floor(k), f = k - i0, base = 90;
  const h0 = HT[mod(i0, N)], h1 = HT[mod(i0 + 1, N)], gy = base - (h0 + (h1 - h0) * f) - 11 - Math.sin(f * Math.PI) * 17, gx = 46;
  const step = Math.floor(t * 40);
  return (
    <AbsoluteFill style={{background: '#1b1036'}}>
      <svg width={W} height={H} shapeRendering="crispEdges">
        {['#1b1036', '#241447', '#331b5c', '#4a2470', '#6b2f80', '#8f3d86', '#b54f84'].map((c, i) => <R key={i} x={0} y={i * 10 + (i > 0 ? 6 : 0)} w={160} h={26} c={c} />)}
        {ST.map((s, i) => (step + s.k) % 8 < 6 && <R key={i} x={s.x} y={s.y} w={1} h={1} c={s.k % 3 ? '#cdbcf2' : '#fff'} />)}
        <g>{[0, 1, 2, 3, 4, 5, 6, 7, 8].map((j) => <R key={j} x={122 - [4, 7, 8, 9, 9, 9, 8, 7, 4][j]} y={14 + j * 2} w={[4, 7, 8, 9, 9, 9, 8, 7, 4][j] * 2} h={j > 4 && j % 2 ? 1 : 2} c={j < 4 ? '#ffe27a' : '#ff9c5a'} />)}</g>
        {[0, 1].map((q) => <g key={q}>{SKY.map((b, i) => { const x = i * 8 + q * 208 - Math.round(t * 208); return x > -10 && x < 162 ? <g key={i}><R x={x} y={78 - b.h} w={b.w} h={b.h + 12} c="#3a1f63" />{b.l.map((l, j) => l && j * 3 + 3 < b.h && <R key={j} x={x + 1 + (j % 2) * 3} y={80 - b.h + Math.floor(j / 2) * 4} w={1} h={2} c="#f0a24e" o={0.7} />)}</g> : null; })}</g>)}
        {Array.from({length: 12}, (_, j) => {
          const i = i0 - 3 + j, m = mod(i, N), x = gx - 9 + (i - k) * GAP, age = k - i - 0.12, h = HT[m];
          const drop = age > 0.35 ? Math.min(110, ((age - 0.35) * 9) ** 2 * 1.3) : 0, shake = age > 0 && age <= 0.35 ? (step % 2 ? 1 : -1) : 0, red = age > 0;
          const c = red ? ['#ff5a5a', '#c22a4a', '#ff9a8a'] : ['#3ddc97', '#1c8f73', '#a8ffd8'];
          return x > -26 && x < 162 ? <g key={i}><R x={x + shake} y={base - h + drop} w={18} h={h + 4} c={c[0]} /><R x={x + shake} y={base - h + drop} w={18} h={2} c={c[2]} /><R x={x + 15 + shake} y={base - h + 2 + drop} w={3} h={h} c={c[1]} />{[0, 1, 2, 3, 4, 5].map((q) => <R key={q} x={x + 3 + (q % 2) * 6 + shake} y={base - h + 6 + q * 6 + drop} w={4} h={2} c={c[1]} />)}
            {red && age < 1.4 && [0, 1, 2, 3, 4, 5].map((q) => <R key={'p' + q} x={x + q * 3 + (q - 2.5) * age * 5} y={base - h - 2 - Math.sin(Math.min(1, age) * 3.1) * (5 + (q * 5) % 7) + age * age * 18} w={2} h={2} c={q % 2 ? '#ff9a8a' : '#ffd84a'} />)}</g> : null;
        })}
        {[1, 2, 3].map((q) => { const u = k - q * 0.13, ii = Math.floor(u), ff = u - ii, a = HT[mod(ii, N)], b = HT[mod(ii + 1, N)]; return <R key={q} x={gx + 4 - q * 3.4} y={base - (a + (b - a) * ff) - 6 - Math.sin(ff * Math.PI) * 17} w={4 - q} h={4 - q} c="#ffd84a" o={0.6} />; })}
        {GEM.map((row, y) => [...row].map((c, x) => c !== '.' && <R key={y + '-' + x} x={gx - 6  + x} y={gy + y + (f < 0.08 ? 1 : 0)} w={1} h={1} c={(x + y + step) % 24 < 2 && c === '2' ? '#fffbe0' : GC[c]} />))}
        {[0, 1, 2].map((q) => HEART.map((row, y) => [...row].map((c, x) => c === '1' && <R key={`${q}${y}${x}`} x={6 + q * 10 + x} y={6 + y} w={1} h={1} c={q < 2 || step % 4 < 2 ? '#ff4d6d' : '#5a2a5a'} />)))}
        <R x={6} y={15} w={42} h={4} c="#1b1036" /><R x={7} y={16} w={t < 0.9 ? 40 - Math.round(41 * t) : Math.min(40, 3 + Math.round((t - 0.9) * 380))} h={2} c={t > 0.55 && t < 0.95 ? '#ff5a5a' : '#3ddc97'} />
        {Array.from({length: 45}, (_, i) => <rect key={i} y={i * 24} width={W} height={3} fill="#000" opacity={0.13} />)}
      </svg>
    </AbsoluteFill>
  );
};
