import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, useT, W, wave} from '../lib';

/** kren menara menimbang orb dengan pemberat taman | lengan putar lembut */
const mix = (a: number, b: number, k: number) => a + (b - a) * k;
const rgb = (h: string) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16));
/** Gelapkan (k<0) atau cerahkan (k>0) warna hex. */
const sh = (h: string, k: number) => '#' + rgb(h).map((v) => Math.round(Math.max(0, Math.min(255, k < 0 ? v * (1 + k) : v + (255 - v) * k))).toString(16).padStart(2, '0')).join('');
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
/** Bola berkilat. */
const Ba: React.FC<{x: number; y: number; r: number; c: string; o?: number}> = ({x, y, r, c, o = 1}) => {
  const id = `b${c.slice(1)}`;
  return <><defs><radialGradient id={id} cx={0.36} cy={0.3} r={0.75}><stop offset={0} stopColor={sh(c, 0.72)} /><stop offset={0.28} stopColor={sh(c, 0.18)} /><stop offset={0.7} stopColor={sh(c, -0.18)} /><stop offset={1} stopColor={sh(c, -0.5)} /></radialGradient></defs><circle cx={x} cy={y} r={r} fill={`url(#${id})`} opacity={o} /></>;
};

const S0: React.FC = () => {
  const t = useT();
const a = 3.2 * wave(t, 1), X = 900, Y = 380, b = 2.2 * wave(t, 2), tr = (x: number, h: number, c: string, i: number) => <g key={i} transform={`translate(${x} 0) rotate(${3 * wave(t, 2, i * 0.17)})`}><rect x={-6} y={-h * 0.5} width={12} height={h * 0.5} fill="#8a5a36" /><path d={`M0 ${-h}L${h * 0.28} ${-h * 0.34}H${-h * 0.28}Z`} fill={c} /><path d={`M0 ${-h}L${h * 0.28} ${-h * 0.34}H0Z`} fill={sh(c, -0.16)} /></g>, lat2 = (x0: number, x1: number, y: number, h: number) => { const n = Math.round(Math.abs(x1 - x0) / 46); let d = ''; for (let i = 0; i < n; i++) { const p = mix(x0, x1, i / n), q = mix(x0, x1, (i + 1) / n); d += `M${p} ${y}L${(p + q) / 2} ${y - h}L${q} ${y}`; } return d; };
return <>
  <Bg c={['#d8ccf7', '#efe2f5', '#fde9d9']} /><circle cx={1480} cy={470} r={120} fill="#fff6e4" />{[[40, 760, 170], [220, 690, 130], [380, 800, 190], [1260, 760, 160], [1430, 690, 120], [1600, 790, 180], [1790, 710, 150]].map(([x, y, w], i) => <rect key={i} x={x} y={y} width={w} height={400} fill={i % 2 ? '#cbb8ea' : '#d9caf0'} />)}<rect y={980} width={W} height={110} fill="#6f58a8" /><rect y={980} width={W} height={12} fill="#8f78c9" />
  <path d={`M${X - 110} 980L${X - 40} 930H${X + 40}L${X + 110} 980Z`} fill="#4a3880" /><path d={`M${X - 34} 940V${Y + 10}M${X + 34} 940V${Y + 10}`} stroke="#ffb52e" strokeWidth={13} /><path d={N(12).map((i) => `M${X - 34} ${940 - i * 46}L${X + 34} ${894 - i * 46}M${X + 34} ${940 - i * 46}L${X - 34} ${894 - i * 46}`).join('')} stroke="#e8961e" strokeWidth={7} />
  <g transform={`rotate(${a} ${X} ${Y})`}><path d={`M${X} ${Y - 170}L${X - 560} ${Y - 34}M${X} ${Y - 170}L${X + 640} ${Y - 34}`} stroke="#4a3880" strokeWidth={6} /><path d={`M${X - 30} ${Y}L${X} ${Y - 180}L${X + 30} ${Y}Z`} fill="#ffb52e" /><path d={lat2(X - 600, X + 720, Y, 46)} stroke="#e8961e" strokeWidth={7} fill="none" strokeLinejoin="round" /><path d={`M${X - 610} ${Y}H${X + 730}M${X - 590} ${Y - 46}H${X + 690}`} stroke="#ffb52e" strokeWidth={14} strokeLinecap="round" /><rect x={X - 46} y={Y + 4} width={104} height={76} rx={12} fill="#4a3880" /><rect x={X + 4} y={Y + 16} width={44} height={40} rx={6} fill="#a9dcf5" />
    <circle cx={X - 480} cy={Y} r={10} fill="#4a3880" /><circle cx={X + 560} cy={Y} r={10} fill="#4a3880" />
    <g transform={`rotate(${-a + b} ${X - 480} ${Y})`}><path d={`M${X - 480} ${Y}L${X - 620} ${Y + 250}M${X - 480} ${Y}L${X - 340} ${Y + 250}`} stroke="#4a3880" strokeWidth={6} /><g transform={`translate(${X - 480} ${Y + 252})`}>{tr(-104, 110, '#4fae72', 0)}{tr(-40, 160, '#3f9a62', 1)}{tr(34, 130, '#6fc587', 2)}{tr(100, 100, '#4fae72', 3)}<path d="M-160 0H160L132 82Q0 130 -132 82Z" fill="#a8703f" /><path d="M-160 0H160L154 20H-154Z" fill="#7cc98a" />{N(7).map((i) => <circle key={i} cx={-120 + i * 40} cy={-5} r={9} fill={['#ff8f7a', '#ffd25a', '#fff'][i % 3]} />)}</g></g>
    <g transform={`rotate(${-a - b} ${X + 560} ${Y})`}><path d={`M${X + 560} ${Y}V${Y + 160}`} stroke="#4a3880" strokeWidth={7} /><g transform={`translate(${X + 560} ${Y + 270})`}><path d="M-60 -98L0 -130L60 -98" stroke="#4a3880" strokeWidth={8} fill="none" /><Gl x={0} y={10} r={230} c="#a46bff" o={0.5 + 0.15 * wave(t, 2)} /><Ba x={0} y={10} r={118} c="#8f5bf0" /><ellipse cx={0} cy={10} rx={118} ry={34} fill="none" stroke="#e6d6ff" strokeWidth={6} transform={`rotate(${20 + 360 * 0 + 6 * wave(t, 1)} 0 10)`} />{N(6).map((i) => { const q = TAU * (t + i / 6); return <circle key={i} cx={Math.cos(q) * 118} cy={10 + Math.sin(q) * 34 + Math.cos(q) * 43} r={9} fill="#fff" opacity={Math.sin(q) > -0.2 ? 1 : 0.25} />; })}</g></g></g><circle cx={X} cy={Y + 4} r={20} fill="#fff" stroke="#4a3880" strokeWidth={8} />
</>;
};

export const Z0763CraneCounterweight: React.FC = () => {
  
  return <AbsoluteFill><svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{position: 'absolute', inset: 0}}><S0 /></svg></AbsoluteFill>;
};
