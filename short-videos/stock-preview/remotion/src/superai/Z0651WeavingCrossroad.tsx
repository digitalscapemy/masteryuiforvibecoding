import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, useT, W, wave} from '../lib';

/** persimpangan tanpa lampu, kereta pandu sendiri bersilang rapat | aliran berterusan */
const mod = (x: number, m = 1) => ((x % m) + m) % m;
const rgb = (h: string) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16));
/** Gelapkan (k<0) atau cerahkan (k>0) warna hex. */
const sh = (h: string, k: number) => '#' + rgb(h).map((v) => Math.round(Math.max(0, Math.min(255, k < 0 ? v * (1 + k) : v + (255 - v) * k))).toString(16).padStart(2, '0')).join('');
const R = <T,>(seed: number, n: number, f: (r: () => number, i: number) => T): T[] => { const r = mulberry32(seed); return Array.from({length: n}, (_, i) => f(r, i)); };
const N = (n: number) => Array.from({length: n}, (_, i) => i);

const P = 384, CC = ['#ffc928', '#ffffff', '#3b4a5c', '#ffb000', '#e8edf2'];
const Car = ({c}: {c: string}) => <g><rect x={-54} y={-20} width={112} height={50} rx={18} fill="#1d232b" opacity={0.3} transform="translate(5 2)" /><path d="M-150 -14L-58 -18V18L-150 14Z" fill="#bff3ff" opacity={0.12} /><rect x={-56} y={-26} width={112} height={52} rx={18} fill={c} /><rect x={-30} y={-21} width={64} height={42} rx={12} fill={sh(c, -0.12)} /><path d="M16 -19Q34 -14 34 0T16 19L8 14V-14ZM-28 -16L-20 -12V12L-28 16Q-34 0 -28 -16Z" fill="#26333f" /><circle r={7} cx={-6} fill="#35d6c4" /><path d="M52 -18v9M52 9v9" stroke="#fff6c9" strokeWidth={7} strokeLinecap="round" /><path d="M-53 -18v9M-53 9v9" stroke="#ff5a4a" strokeWidth={6} strokeLinecap="round" /></g>;
const TR = R(3, 46, (r) => [r() * 720, r() * 290, 26 + r() * 22, r()]);
const S0: React.FC = () => {
  const t = useT();
const lane = (o: number, d: number, ph: number, v: boolean, s: number) => N(9).map((i) => { const u = (i - 4) * P + d * mod(t * 5 + ph) * P, q = d > 0 ? u - 0 : u; return <g key={`${v}${o}${i}`} transform={v ? `translate(${960 + o} ${540 + q}) rotate(${d > 0 ? 90 : -90})` : `translate(${960 + q} ${540 + o}) rotate(${d > 0 ? 0 : 180})`}><Car c={CC[mod((i - Math.floor(t * 5 + ph) * d) + s, 5) % 5]} /></g>; });
const blk = (x: number, y: number, k: number) => <g key={k} transform={`translate(${x} ${y})`}><rect width={790} height={370} rx={40} fill="#cfd6cc" /><rect x={16} y={16} width={758} height={338} rx={30} fill="#9fc08a" />{TR.slice(k * 11, k * 11 + 11).map((q, i) => <g key={i}><circle cx={q[0] + 46} cy={q[1] + 50} r={q[2]} fill="#3a5a36" opacity={0.35} /><circle cx={q[0] + 36 + 2 * wave(t, 2, q[3])} cy={q[1] + 38} r={q[2]} fill="#4f8a4a" /><circle cx={q[0] + 29 + 3 * wave(t, 2, q[3])} cy={q[1] + 31} r={q[2] * 0.6} fill="#6fa85e" /></g>)}{[[60 + k * 20, 50, 300, 190, '#e9e4d8'], [430, 120 - k * 14, 250, 170, ['#d98b62', '#8fb0c8', '#e9e4d8', '#c9ced6'][k]]].map(([a, b, w, h, c], i) => <g key={i}><rect x={+a + 14} y={+b + 16} width={+w} height={+h} rx={10} fill="#2c3a2c" opacity={0.35} /><rect x={+a} y={+b} width={+w} height={+h} rx={10} fill={c as string} /><rect x={+a + 14} y={+b + 14} width={+w - 28} height={+h - 28} rx={6} fill={sh(c as string, -0.08)} />{i ? N(6).map((j) => <rect key={j} x={+a + 30 + (j % 3) * 66} y={+b + 30 + Math.floor(j / 3) * 56} width={56} height={44} rx={3} fill="#2f5688" stroke="#8fb5e0" strokeWidth={3} />) : <circle cx={+a + 90} cy={+b + 95} r={44} fill="none" stroke="#fff" strokeWidth={9} />}</g>)}</g>;
return <>
  <rect width={W} height={H} fill="#59636e" />
  {blk(30, 30, 0)}{blk(1100, 30, 1)}{blk(30, 680, 2)}{blk(1100, 680, 3)}
  <path d="M0 540H820M1100 540H1920M960 0V400M960 680V1080" stroke="#ffc928" strokeWidth={6} strokeDasharray="34 26" /><path d={N(7).map((i) => `M838 ${446 + i * 31}h46M1036 ${446 + i * 31}h46M${867 + i * 31} 418v46M${867 + i * 31} 616v46`).join('')} stroke="#fff" strokeWidth={15} opacity={0.75} />
  {N(4).map((i) => { const u = mod(t * 5 + i / 4); return <circle key={i} cx={960} cy={540} r={30 + u * 200} fill="none" stroke="#35d6c4" strokeWidth={5} opacity={0.5 * (1 - u)} />; })}
  {lane(-46, -1, 0, false, 0)}{lane(46, 1, 0, false, 2)}{lane(-46, 1, 0.5, true, 1)}{lane(46, -1, 0.5, true, 3)}
</>;
};

export const Z0651WeavingCrossroad: React.FC = () => {
  
  return <AbsoluteFill><svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{position: 'absolute', inset: 0}}><S0 /></svg></AbsoluteFill>;
};
