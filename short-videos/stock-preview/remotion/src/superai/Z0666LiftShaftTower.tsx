import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, useT, W, wave} from '../lib';

/** menara keratan dengan banyak lif bergerak pintar | naik turun */
const mod = (x: number, m = 1) => ((x % m) + m) % m;
const ss = (a: number, b: number, x: number) => { const k = Math.min(1, Math.max(0, (x - a) / (b - a))); return k * k * (3 - 2 * k); };
/** 0 -> 1 antara a..b, kekal, 1 -> 0 antara c..d. */
const trap = (x: number, a: number, b: number, c: number, d: number) => ss(a, b, x) * (1 - ss(c, d, x));
const mix = (a: number, b: number, k: number) => a + (b - a) * k;
const rgb = (h: string) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16));
const cm = (a: string, b: string, k: number) => { const p = rgb(a), q = rgb(b); return '#' + p.map((v, i) => Math.round(v + (q[i] - v) * Math.min(1, Math.max(0, k))).toString(16).padStart(2, '0')).join(''); };
const N = (n: number) => Array.from({length: n}, (_, i) => i);
const Bg: React.FC<{c: string[]; r?: [number, number, number]; id?: string; a?: number}> = ({c, r, id = 'bg', a = 0}) => (
  <>
    <defs>{r ? <radialGradient id={id} gradientUnits="userSpaceOnUse" cx={r[0]} cy={r[1]} r={r[2]}>{c.map((k, i) => <stop key={i} offset={i / (c.length - 1)} stopColor={k} />)}</radialGradient>
      : <linearGradient id={id} x1={0} y1={0} x2={a} y2={1}>{c.map((k, i) => <stop key={i} offset={i / (c.length - 1)} stopColor={k} />)}</linearGradient>}</defs>
    <rect x={-5} y={-5} width={W + 10} height={H + 10} fill={`url(#${id})`} />
  </>
);
/** Cahaya lembut (gradient, tanpa blur). */
const Gl: React.FC<{x: number; y: number; r: number; c: string; o?: number; ry?: number}> = ({x, y, r, c, o = 1, ry}) => {
  const id = `g${c.slice(1)}`;
  return <><defs><radialGradient id={id}><stop offset={0} stopColor={c} /><stop offset={0.35} stopColor={c} stopOpacity={0.45} /><stop offset={0.7} stopColor={c} stopOpacity={0.1} /><stop offset={1} stopColor={c} stopOpacity={0} /></radialGradient></defs><ellipse cx={x} cy={y} rx={r} ry={ry ?? r} fill={`url(#${id})`} opacity={o} /></>;
};

const S0: React.FC = () => {
  const t = useT();
const X0 = 1010, FW = 760, FH = 92, FN = 10, Y0 = 1000, SH = [0, 1, 2].map((i) => X0 + 232 + i * 102);
const rm = (x: number, y: number, k: number) => { const c = ['#ffd9c2', '#ffe9c9', '#cfe3f2', '#f7c4b4', '#d8e8d6'][k % 5], g = 0.5 + 0.5 * wave(t, 1, k * 0.37); return <g key={`${x}${y}`}><rect x={x} y={y} width={218} height={FH - 10} fill={cm(c, '#fff3cf', g * 0.5)} />{k % 5 === 0 ? <><rect x={x + 24} y={y + 44} width={88} height={38} rx={10} fill="#e8604c" /><rect x={x + 34} y={y + 30} width={68} height={28} rx={10} fill="#f27d68" /><path d={`M${x + 160} ${y + 82}V${y + 26}`} stroke="#22365c" strokeWidth={5} /><path d={`M${x + 140} ${y + 30}H${x + 180}L${x + 170} ${y + 8}H${x + 150}Z`} fill="#ffcf5a" /></> : k % 5 === 1 ? <><rect x={x + 30} y={y + 50} width={120} height={8} fill="#22365c" /><path d={`M${x + 40} ${y + 58}V${y + 82}M${x + 140} ${y + 58}V${y + 82}`} stroke="#22365c" strokeWidth={5} /><rect x={x + 64} y={y + 20} width={50} height={28} rx={4} fill="#3f6fa8" /><path d={`M${x + 70} ${y + 40}l10 -10 10 6 14 -12`} stroke="#7cf0d0" strokeWidth={4} fill="none" /><rect x={x + 172} y={y + 20} width={30} height={62} fill="#c98a5c" /></> : k % 5 === 2 ? <><rect x={x + 20} y={y + 60} width={130} height={22} rx={8} fill="#22365c" /><rect x={x + 20} y={y + 48} width={130} height={18} rx={9} fill="#ffffff" /><rect x={x + 26} y={y + 40} width={34} height={16} rx={8} fill="#f27d68" /><circle cx={x + 184} cy={y + 30} r={13} fill="#ffcf5a" /></> : k % 5 === 3 ? <>{N(3).map((i) => <g key={i} transform={`translate(${x + 44 + i * 62} ${y + 82})`}><path d="M-12 0L-15 -22H15L12 0Z" fill="#c8553d" />{N(5).map((j) => <path key={j} d="M0 -20Q14 -38 4 -58Q-12 -40 0 -20Z" fill={j % 2 ? '#4f9a62' : '#6fbb7c'} transform={`rotate(${-50 + j * 25 + 3 * wave(t, 2, i * 0.3 + j * 0.1)} 0 -20)`} />)}</g>)}</> : <><rect x={x + 24} y={y + 14} width={170} height={8} fill="#8a5a3c" /><rect x={x + 24} y={y + 46} width={170} height={8} fill="#8a5a3c" />{N(9).map((i) => <rect key={i} x={x + 30 + i * 18} y={y + (i % 2 ? 26 : 22)} width={12} height={i % 2 ? 20 : 24} fill={['#e8604c', '#3f6fa8', '#ffcf5a'][i % 3]} />)}<rect x={x + 70} y={y + 60} width={70} height={22} rx={6} fill="#22365c" /></>}</g>; };
return <>
  <Bg c={['#f9c9b0', '#fbe0cc', '#fdf1e2']} /><circle cx={420} cy={360} r={150} fill="#fff3df" />{[[60, 720, 170], [250, 620, 130], [420, 760, 190], [640, 660, 150], [820, 790, 130]].map(([x, y, w], i) => <rect key={i} x={x} y={y} width={w} height={400} fill={i % 2 ? '#eeb299' : '#f3c0a8'} />)}<rect y={1000} width={W} height={90} fill="#22365c" />
  <rect x={X0 - 26} y={34} width={FW + 52} height={970} rx={14} fill="#22365c" /><path d={`M${X0 + 120} 34V-20M${X0 + 560} 34V-10`} stroke="#22365c" strokeWidth={12} />
  {N(FN).map((f) => { const y = Y0 - (f + 1) * FH - 12; return <g key={f}>{rm(X0, y, f * 2 + 1)}{rm(X0 + FW - 218, y, f * 3)}<rect x={X0 + 228} y={y} width={304} height={FH - 10} fill="#17284a" /></g>; })}
  {SH.map((x, i) => <g key={i}><path d={`M${x + 6} 74V990M${x + 90} 74V990`} stroke="#3f5688" strokeWidth={5} />{N(2).map((c) => { const fl = [[0, 4, 1, 3, 0], [3, 0, 4, 2, 3], [2, 4, 0, 1, 2]][i], u = mod(t + i * 0.0) * 4, s = Math.floor(u), q = ss(0.15, 0.75, u - s), a = fl.map((v) => v + c * 5), p = mix(a[s], a[s + 1] ?? a[0], q), y = Y0 - (p + 1) * FH - 12, op = 1 - trap(u - s, 0.06, 0.15, 0.75, 0.86); return <g key={c}><path d={`M${x + 48} 74V${y}`} stroke="#6f86b8" strokeWidth={4} /><Gl x={x + 48} y={y + 40} r={100} c="#ffd98a" o={0.45} /><rect x={x + 12} y={y} width={72} height={FH - 12} rx={8} fill="#ffe9b8" /><rect x={x + 12} y={y} width={36 - 26 * op} height={FH - 12} rx={6} fill="#e8604c" /><rect x={x + 48 + 26 * op} y={y} width={36 - 26 * op} height={FH - 12} rx={6} fill="#e8604c" /><rect x={x + 12} y={y} width={72} height={10} rx={5} fill="#fff" /></g>; })}<circle cx={x + 48} cy={62} r={15} fill="#ffcf5a" /><path d={`M${x + 48} 62l11 0`} stroke="#22365c" strokeWidth={5} transform={`rotate(${360 * 8 * t} ${x + 48} 62)`} /></g>)}
  {N(6).map((i) => <circle key={i} cx={X0 + 30 + i * 140} cy={46} r={0} />)}
</>;
};

export const Z0666LiftShaftTower: React.FC = () => {
  
  return <AbsoluteFill><svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{position: 'absolute', inset: 0}}><S0 /></svg></AbsoluteFill>;
};
