// @ts-nocheck
import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, W, mulberry32, pulse, useT, wave} from '../lib';

const fr = (x: number) => ((x % 1) + 1) % 1;
const A = <T,>(n: number, f: (i: number) => T) => Array.from({length: n}, (_, i) => f(i));
const pts = (p: number[][], z = true) => 'M' + p.map((q) => q.map((v) => v.toFixed(1)).join(' ')).join('L') + (z ? 'Z' : '');
const LG: any = ({id, c, h, d}: any) => <linearGradient id={id} x1="0" y1="0" x2={h || d ? 1 : 0} y2={h ? 0 : 1}>{c.split(',').map((s: string, i: number, a: string[]) => <stop key={i} offset={i / (a.length - 1)} stopColor={s} />)}</linearGradient>;

/** pusat data bulat dengan taman tengah | cahaya berkeliling gelang, pokok | padang | atas | papercut | hijau, putih | sudut */
export const U0574RingCampus: React.FC = () => {
  const t = useT();
  const X = 1180, Y = 540, blob = (r, a, n, p) => pts(A(80, (i) => { const g = i * TAU / 80, q = r + a * Math.sin(g * n + p); return [X + q * Math.cos(g), Y + q * Math.sin(g)]; })), L2 = (d, f, k, s = 10) => <g key={k}><path d={d} fill="#1d4030" opacity={0.2} transform={`translate(${s} ${s * 1.3})`} /><path d={d} fill={f} /></g>;
  const tr = (x, y, r, k) => <g key={k} transform={`translate(${x + 2.5 * wave(t, 1, k * 0.13)} ${y})`}><circle r={r} cx={6} cy={9} fill="#1d4030" opacity={0.22} /><circle r={r} fill={['#4f9a5c', '#6db36a', '#3d8150'][k % 3]} /><circle r={r * 0.62} cx={-r * 0.14} cy={-r * 0.16} fill={['#6db36a', '#8fcb82', '#57a065'][k % 3]} /></g>;
  return (
    <AbsoluteFill style={{background: '#cfe6c4'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{position: 'absolute'}}>
        <defs><LG id="bg" c="#dcecd0,#c4dfb8" /></defs><rect width={W} height={H} fill="url(#bg)" />{[[0, '#b9d8ab'], [1, '#a8cd9a'], [2, '#97c28b']].map(([i, c]) => L2(blob(560 - i * 34 + (i === 0 ? 40 : 0), 26, 5 + i, i * 2 + 0.4 * 0), c, i, 8))}
        <path d="M-20 870Q420 820 720 690" stroke="#1d4030" strokeWidth={64} opacity={0.14} fill="none" transform="translate(6 10)" /><path d="M-20 870Q420 820 720 690" stroke="#f4f1e4" strokeWidth={58} fill="none" /><path d="M-20 870Q420 820 720 690" stroke="#c9c3aa" strokeWidth={4} fill="none" strokeDasharray="26 22" />
        {A(34, (i) => { const r = mulberry32(i + 9), a = r() * TAU, q = 474 + r() * 62; const x = X + q * Math.cos(a), y = Y + q * Math.sin(a); return Math.abs(a - 2.8) < 0.22 ? null : tr(x, y, 17 + r() * 15, i); })}{A(14, (i) => { const r = mulberry32(i + 70); return tr(40 + r() * 560, 960 + r() * 90, 20 + r() * 16, i); })}
        <g><circle cx={X + 16} cy={Y + 22} r={425} fill="#1d4030" opacity={0.26} /><circle cx={X} cy={Y} r={420} fill="#e3e8e1" /><circle cx={X} cy={Y} r={404} fill="#ffffff" />{A(40, (i) => { const a = i * 9, q = pulse(fr(t), i / 40, 0.11); return <g key={i} transform={`translate(${X} ${Y}) rotate(${a})`}><path d="M-22 -388L22 -388L17 -300L-17 -300Z" fill="#d5e2dc" /><path d="M-22 -388L22 -388L17 -300L-17 -300Z" fill="#ffd25a" opacity={q} /><circle cy={-362} r={10} fill="#7f9c90" /><circle cy={-330} r={9} fill="#7f9c90" /></g>; })}<circle cx={X} cy={Y} r={284} fill="#e3e8e1" /><circle cx={X} cy={Y} r={270} fill="#1d4030" opacity={0.3} /></g>
        <circle cx={X} cy={Y} r={264} fill="#7fb877" /><g>{[0, 1, 2, 3].map((i) => <rect key={i} x={X - 15} y={Y - 266} width={30} height={200} fill="#f4f1e4" transform={`rotate(${45 + i * 90} ${X} ${Y})`} />)}</g>{L2(blob(150, 9, 6, 1), '#f4f1e4', 'g', 5)}{L2(blob(128, 9, 6, 1), '#5fb5c9', 'p', 3)}{[0, 1, 2].map((i) => { const u = fr(t * 2 + i / 3); return <circle key={i} cx={X} cy={Y} r={10 + 96 * u} fill="none" stroke="#e6fbff" strokeWidth={5} opacity={Math.sin(Math.PI * u) * 0.9} />; })}<circle cx={X} cy={Y} r={12} fill="#fff" />
        {A(20, (i) => { const r = mulberry32(i + 30), s = Math.floor(i / 5), a = s * TAU / 4 + (r() - 0.5) * 0.95, q = 186 + r() * 50; return tr(X + q * Math.cos(a), Y + q * Math.sin(a), 14 + r() * 11, i); })}<g><circle cx={X + 430 * Math.sin(TAU * t)} cy={Y - 430 * Math.cos(TAU * t)} r={0} /></g>
      </svg>
    </AbsoluteFill>
  );
};
