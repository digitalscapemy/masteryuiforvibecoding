import React from 'react';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';
import {fr, G, lerp, seq, sm, Sv} from './P0601StartCorral';

const K = '#3b1c12', r = mulberry32(751), SP = seq(160, () => [r() * W, r() * H, 1 + r() * 3, r()]), LANE = [420, 640, 860];
/** Semut mengusung daun di tiga lorong; ilustrasi entomologi vintaj. */
export const P0723AntsLeafRelay: React.FC = () => {
  const t = useT();
  const Ant = ({x, y, p, leaf, s = 1}: {x: number; y: number; p: number; leaf: number; s?: number}) => { const a = TAU * (18 * t + p), lg = (bx: number, q: number, d: number, sp: number, k: string) => { const s1 = Math.sin(a + q), u = Math.max(0, Math.cos(a + q)), fx = bx + sp + 17 * s1, kx = bx + sp * 0.55 + 7 * s1, ky = d > 0 ? 8 : -2; return <path key={k} d={`M${bx} 4L${kx} ${ky - 34}L${fx} ${34 - 13 * u + (d > 0 ? 7 : 0)}L${fx + 9} ${37 - 13 * u + (d > 0 ? 7 : 0)}`} stroke={K} strokeWidth={d > 0 ? 6 : 4.5} fill="none" strokeLinejoin="round" strokeLinecap="round" opacity={d > 0 ? 1 : 0.7} />; }; return (
    <g transform={`translate(${x} ${y + 2.5 * Math.sin(a * 2)}) scale(${s})`}>
      <ellipse cx={0} cy={44} rx={96} ry={8} fill={K} opacity={0.16} />
      {lg(-12, 0, -1, -42, 'a')}{lg(4, Math.PI, -1, 6, 'b')}{lg(18, 0, -1, 46, 'c')}
      <path d="M-34 -4C-60 -40 -116 -38 -122 -4C-124 26 -66 32 -34 4Z" fill="#a8482a" stroke={K} strokeWidth={4} />{seq(3, (i) => <path key={i} d={`M${-58 - i * 18} ${-27 + i * 2}q-9 24 -1 ${47 - i * 4}`} stroke={K} strokeWidth={3} fill="none" />)}{seq(8, (i) => <path key={i} d={`M${-110 + i * 9} ${-21 - 5 * Math.sin(i * 0.4)}l5 7`} stroke="#e29a6c" strokeWidth={2.5} />)}
      <ellipse cx={-27} cy={-2} rx={9} ry={10} fill="#7a2f1a" stroke={K} strokeWidth={3} /><path d="M-18 -2C-10 -24 26 -24 34 -6C30 12 -8 14 -18 -2Z" fill="#8f3820" stroke={K} strokeWidth={4} />
      <path d="M36 -10C40 -36 82 -40 92 -18C96 0 78 14 58 12C42 10 34 4 36 -10Z" fill="#b5502e" stroke={K} strokeWidth={4} /><circle cx={72} cy={-18} r={5.5} fill={K} /><path d={`M92 -8q14 ${2 + 3 * Math.sin(a)} 16 12M88 2q10 6 8 15`} stroke={K} strokeWidth={4.5} fill="none" strokeLinecap="round" />
      <path d={`M74 -32C86 -58 104 -58 ${112 + 5 * Math.sin(a * 0.5)} ${-44 + 7 * Math.sin(a * 0.5)}M64 -34C70 -64 88 -76 ${102 + 5 * Math.cos(a * 0.5)} ${-66 + 7 * Math.cos(a * 0.5)}`} stroke={K} strokeWidth={4} fill="none" strokeLinecap="round" />
      {lg(-8, Math.PI, 1, -46, 'd')}{lg(8, 0, 1, 4, 'e')}{lg(22, Math.PI, 1, 44, 'f')}
      {leaf > 0 && <g transform={`translate(56 -36) rotate(${-16 + 5 * Math.sin(a * 0.5)}) scale(${leaf})`}><path d="M0 0C-50 -50 -70 -130 -20 -196C50 -160 62 -60 0 0Z" fill={p > 0.5 ? '#7f9a3c' : '#5f8a46'} stroke={K} strokeWidth={4} /><path d="M0 0C-12 -60 -22 -120 -20 -190M-9 -50l-28 -18M-9 -50l26 -26M-15 -90l-30 -18M-15 -90l32 -28M-19 -130l-20 -14M-19 -130l26 -24" stroke={K} strokeWidth={3} fill="none" opacity={0.7} /></g>}
    </g>); };
  const par = (k: number, lp: number, el: React.ReactNode) => <g transform={`translate(${-fr(k * t) * lp} 0)`}>{seq(Math.ceil(W / lp) + 2, (i) => <g key={i} transform={`translate(${i * lp} 0)`}>{el}</g>)}</g>;
  return (
    <Sv bg="#f4e8cb">
      <defs><G id="v" r a={[0.5, 0.5, 0.75]} s={[[0.45, '#b98a4a', 0], [1, '#8a5a24', 0.45]]} /></defs>
      {SP.map(([x, y, s, a], i) => <circle key={i} cx={x} cy={y} r={s} fill={a > 0.6 ? '#b98a4a' : '#dcc699'} opacity={0.5} />)}
      {/* ilustrasi dedaun atas */}
      {par(1, 960, <>{[120, 360, 610, 840].map((x, i) => <g key={i} transform={`translate(${x} ${300 - (i % 2) * 20}) rotate(${2 * wave(t, 2, i * 0.2)})`}><path d={`M0 20C${-10 + i * 6} -40 ${6 - i * 4} -90 ${i % 2 ? 20 : -14} -150`} stroke={K} strokeWidth={4} fill="none" />{seq(4, (k) => [-1, 1].map((d) => <path key={`${k}${d}`} d={`M${i % 2 ? k * 5 : -k * 3} ${-10 - k * 36}q${d * 30} -34 ${d * 66} -24q${-d * 20} 30 ${-d * 66} 24`} fill={['#8fa860', '#b7bf74', '#7f9a5c', '#a8b56a'][i]} stroke={K} strokeWidth={3} />))}</g>)}</>)}
      {/* lorong: jalur pasir bergaris */}
      {LANE.map((y, l) => <g key={l}><path d={sm(seq(17, (i) => [i * 124 - 40, y - 84 + 5 * Math.sin(i * 1.7 + l)]))} stroke={K} strokeWidth={4} fill="none" />{par(3 + l, 640, <>{seq(14, (i) => <path key={i} d={`M${i * 46} ${y + 54 + (i % 3) * 12}l${18} -3M${i * 46 + 20} ${y - 50 + (i % 4) * 9}q6 -5 12 0`} stroke="#b08a52" strokeWidth={3.5} strokeLinecap="round" fill="none" />)}<path d={`M330 ${y + 78}q14 -22 34 -8q20 2 12 18Z`} fill="#cdb98c" stroke={K} strokeWidth={3} /></>)}</g>)}
      <path d={sm(seq(17, (i) => [i * 124 - 40, 1000 + 5 * Math.sin(i * 1.7 + 4)]))} stroke={K} strokeWidth={4} fill="none" />
      {/* setiap lorong: semut estafet — daun berpindah daripada belakang ke depan */}
      {LANE.map((y, l) => { const u = fr(t * 2 + l / 3), x0 = 380 + l * 120, x1 = 1120 + l * 120, d = u < 0.5 ? u * 2 : 1, far = lerp(0, 1, Math.min(1, d)), A = x0 + 300 * Math.sin(Math.PI * u) , g = u > 0.47 && u < 0.97, n = fr(u * 1); void n; void far; const B = x1 - 250 * Math.sin(Math.PI * u), sw = g ? Math.min(1, (u - 0.47) / 0.06) : u >= 0.97 ? 1 - (u - 0.97) / 0.03 : 0; return <g key={l}><Ant x={A} y={y} p={l * 0.3} leaf={1 - sw} s={1.25} /><Ant x={B} y={y} p={l * 0.3 + 0.55} leaf={sw} s={1.25} /></g>; })}
      <rect x={30} y={30} width={W - 60} height={H - 60} fill="none" stroke={K} strokeWidth={5} /><rect x={44} y={44} width={W - 88} height={H - 88} fill="none" stroke={K} strokeWidth={2} /><rect width={W} height={H} fill="url(#v)" />
    </Sv>
  );
};
