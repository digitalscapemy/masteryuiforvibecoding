import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, useT, W, wave} from '../lib';

/** galeri bingkai dengan lukisan bergerak | setiap lukisan beranimasi */
const mod = (x: number, m = 1) => ((x % m) + m) % m;
const R = <T,>(seed: number, n: number, f: (r: () => number, i: number) => T): T[] => { const r = mulberry32(seed); return Array.from({length: n}, (_, i) => f(r, i)); };
const N = (n: number) => Array.from({length: n}, (_, i) => i);
const Bg: React.FC<{c: string[]; r?: [number, number, number]; id?: string; a?: number}> = ({c, r, id = 'bg', a = 0}) => (
  <>
    <defs>{r ? <radialGradient id={id} gradientUnits="userSpaceOnUse" cx={r[0]} cy={r[1]} r={r[2]}>{c.map((k, i) => <stop key={i} offset={i / (c.length - 1)} stopColor={k} />)}</radialGradient>
      : <linearGradient id={id} x1={0} y1={0} x2={a} y2={1}>{c.map((k, i) => <stop key={i} offset={i / (c.length - 1)} stopColor={k} />)}</linearGradient>}</defs>
    <rect x={-5} y={-5} width={W + 10} height={H + 10} fill={`url(#${id})`} />
  </>
);

const FRM = [[150, 330, 360, 430], [590, 410, 420, 330], [1090, 300, 300, 460], [1470, 390, 330, 360]];
const S0: React.FC = () => {
  const t = useT();
const art = (i: number, w: number, h: number) => i === 0 ? <><rect width={w} height={h} fill="#ffd9a0" /><circle cx={w * 0.62} cy={h * 0.36} r={52} fill="#ff7a4a" />{N(4).map((j) => <path key={j} d={`M${-120 - mod(t * (1 + j % 2), 1) * 120} ${h}V${h * 0.54 + j * 46}${N(6).map(() => 'q30 -34 60 0t60 0').join('')}V${h}Z`} fill={['#7cc0d0', '#3f93b0', '#2a6f94', '#1a4f74'][j]} />)}</> : i === 1 ? <><rect width={w} height={h} fill="#1c2459" />{R(6, 40, (r) => [r() * w, r() * h * 0.7, r()]).map((s, j) => <path key={j} d={`M${s[0]} ${s[1] - 7}l2.5 5 5 2 -5 2 -2.5 5 -2.5 -5 -5 -2 5 -2Z`} fill="#ffe9a8" opacity={0.4 + 0.6 * Math.max(0, wave(t, 3, s[2]))} />)}{N(3).map((j) => <circle key={j} cx={w * 0.7} cy={h * 0.3} r={34 + j * 22} fill="none" stroke="#8fa6ff" strokeWidth={8} strokeDasharray="40 22" strokeLinecap="round" transform={`rotate(${360 * t * (j % 2 ? 1 : -1)} ${w * 0.7} ${h * 0.3})`} />)}<circle cx={w * 0.7} cy={h * 0.3} r={22} fill="#ffe08a" /><path d={`M0 ${h}V${h * 0.76}Q${w * 0.3} ${h * 0.6} ${w * 0.55} ${h * 0.78}T${w} ${h * 0.7}V${h}Z`} fill="#0f1538" /></> : i === 2 ? <><rect width={w} height={h} fill="#f6e7cd" />{N(7).map((j) => { const s = 7 * wave(t, 2, j * 0.13), x = 42 + j * 37, y = h - 130 - (j * 67) % 150; return <g key={j}><path d={`M${x} ${h}Q${x - 8} ${h - 80} ${x + s} ${y}`} stroke="#4f8a5a" strokeWidth={8} fill="none" />{N(6).map((q) => <ellipse key={q} cy={-22} rx={13} ry={22} fill={['#e8604c', '#f2b43c', '#b65fc0'][j % 3]} transform={`translate(${x + s} ${y}) rotate(${q * 60 + 30 * t * 2})`} />)}<circle cx={x + s} cy={y} r={11} fill="#5a3320" /></g>; })}</> : <><rect width={w} height={h} fill="#2b1420" />{N(4).map((j) => { const f = (o: number) => 14 * wave(t, 6, o + j * 0.2), k = 1 - j * 0.22; return <path key={j} d={`M${w / 2 - 92 * k} ${h - 60}C${w / 2 - 130 * k + f(0)} ${h - 170 * k} ${w / 2 - 30 * k + f(0.2)} ${h - 180 * k} ${w / 2 - 10 + f(0.4)} ${h - 60 - 250 * k}C${w / 2 + 40 * k + f(0.5)} ${h - 200 * k} ${w / 2 + 130 * k + f(0.3)} ${h - 170 * k} ${w / 2 + 92 * k} ${h - 60}Z`} fill={['#c8332a', '#f0662a', '#ffb02e', '#fff0a8'][j]} />; })}<path d={`M${w / 2 - 120} ${h - 46}L${w / 2 + 120} ${h - 70}M${w / 2 - 120} ${h - 70}L${w / 2 + 120} ${h - 46}`} stroke="#7a4a30" strokeWidth={22} strokeLinecap="round" /></>;
return <>
  <Bg c={['#7a1f30', '#8f2a3a', '#6a1828']} />{N(33).map((i) => <path key={i} d={`M${i * 60} 0V900`} stroke="#9a3344" strokeWidth={3} opacity={0.5} />)}<rect y={880} width={W} height={26} fill="#f2e2c4" /><rect y={906} width={W} height={180} fill="#b5814f" />{N(10).map((i) => <path key={i} d={`M${960 + (i - 4.5) * 230} 906L${960 + (i - 4.5) * 330} 1090`} stroke="#a06f40" strokeWidth={5} />)}
  {FRM.map(([x, y, w, h], i) => <g key={i}><path d={`M${x + w / 2 - 50} -10L${x - 90} ${y + h + 130}H${x + w + 90}L${x + w / 2 + 50} -10Z`} fill="#ffe3b0" opacity={0.1 + 0.03 * wave(t, 1, i / 4)} /><rect x={x - 26} y={y - 20} width={w + 76} height={h + 76} rx={8} fill="#2a0810" opacity={0.4} /><rect x={x - 36} y={y - 36} width={w + 72} height={h + 72} rx={10} fill="#d9a441" /><rect x={x - 28} y={y - 28} width={w + 56} height={h + 56} rx={6} fill="none" stroke="#ffe3a0" strokeWidth={6} /><rect x={x - 12} y={y - 12} width={w + 24} height={h + 24} fill="#8f6420" /><defs><clipPath id={`f${i}`}><rect width={w} height={h} /></clipPath></defs><g transform={`translate(${x} ${y})`} clipPath={`url(#f${i})`}>{art(i, w, h)}</g><rect x={x + w / 2 - 34} y={y + h + 56} width={68} height={20} rx={4} fill="#f2e2c4" /></g>)}
  {FRM.map(([x, , w], i) => <g key={i}><rect x={x + w / 2 - 34} y={0} width={68} height={22} fill="#2a0810" /><ellipse cx={x + w / 2} cy={24} rx={42} ry={9} fill="#fff3d0" /></g>)}<rect x={640} y={960} width={640} height={34} rx={12} fill="#5a2f1c" /><path d="M700 994V1060M1220 994V1060" stroke="#3a1c10" strokeWidth={22} />
</>;
};

export const Z0707LivingGallery: React.FC = () => {
  
  return <AbsoluteFill><svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{position: 'absolute', inset: 0}}><S0 /></svg></AbsoluteFill>;
};
