import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, useT, W, wave} from '../lib';

/** jalur kertas litmus dicelup bergilir berubah warna | celup, warna meresap */
const mod = (x: number, m = 1) => ((x % m) + m) % m;
const ss = (a: number, b: number, x: number) => { const k = Math.min(1, Math.max(0, (x - a) / (b - a))); return k * k * (3 - 2 * k); };
/** 0 -> 1 antara a..b, kekal, 1 -> 0 antara c..d. */
const trap = (x: number, a: number, b: number, c: number, d: number) => ss(a, b, x) * (1 - ss(c, d, x));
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
/** Bayang sentuh lembut. */
const Sd: React.FC<{x: number; y: number; rx: number; ry: number; o?: number; c?: string}> = ({x, y, rx, ry, o = 0.4, c = '#000000'}) => {
  const id = `s${c.slice(1)}`;
  return <><defs><radialGradient id={id}><stop offset={0} stopColor={c} /><stop offset={0.5} stopColor={c} stopOpacity={0.55} /><stop offset={1} stopColor={c} stopOpacity={0} /></radialGradient></defs><ellipse cx={x} cy={y} rx={rx} ry={ry} fill={`url(#${id})`} opacity={o} /></>;
};

const CL = ['#e5484d', '#f28a2e', '#f4c534', '#58b368', '#2f9fb5', '#4f63c9', '#8a4bb8'];
const S0: React.FC = () => {
  const t = useT();
return <>
  <Bg c={['#eef6fb', '#d8e8f2']} /><circle cx={960} cy={700} r={640} fill="#ffffff" opacity={0.45} /><rect y={930} width={W} height={160} fill="#b9d0de" /><Sd x={960} y={950} rx={820} ry={34} c="#1d3c50" o={0.4} />
  <defs>{CL.map((_, i) => <clipPath key={i} id={`tb${i}`}><path d={`M${330 + i * 210 - 44} 480V840a44 44 0 0 0 88 0V480Z`} /></clipPath>)}</defs>
  <rect x={210} y={560} width={1500} height={34} rx={10} fill="#8d5f3c" />
  {CL.map((C, i) => { const x = 330 + i * 210, k = mod(t * 2 - i / 7), d = trap(k, 0.06, 0.26, 0.48, 0.7), y = 190 + d * 330, wet = ss(0.2, 0.42, k) * (1 - ss(0.86, 1, k)), lv = 628 - d * 12; return <g key={i}>
    <rect x={x - 44} y={480} width={88} height={404} rx={44} fill="#ffffff" opacity={0.55} />
    <rect x={x - 17} y={y - 30} width={34} height={250} rx={5} fill="#fbf1d8" /><rect x={x - 17} y={y + 220 - 130 * wet} width={34} height={130 * wet} rx={5} fill={sh(C, -0.08)} /><rect x={x - 17} y={y + 220 - 130 * wet - 16} width={34} height={wet > 0.02 ? 18 : 0} fill={C} opacity={0.4} /><rect x={x - 24} y={y - 60} width={48} height={42} rx={8} fill="#3c5568" /><path d={`M${x} -20V${y - 56}`} stroke="#3c5568" strokeWidth={8} />
    <g clipPath={`url(#tb${i})`}><path d={`M${x - 60} ${lv}Q${x - 22} ${lv - 9 * wave(t, 4, i / 7)} ${x} ${lv}T${x + 60} ${lv}V900H${x - 60}Z`} fill={C} opacity={0.82} />{N(4).map((j) => { const u = mod(t * 2 + j / 4 + i * 0.13); return <circle key={j} cx={x + Math.sin(j * 4 + i) * 24} cy={870 - u * (860 - lv)} r={4 + (j % 3) * 2} fill="#fff" opacity={0.55 * Math.sin(Math.PI * u)} />; })}</g>
    <path d={`M${x - 44} 480V840a44 44 0 0 0 88 0V480`} fill="none" stroke="#7fa2b8" strokeWidth={7} /><rect x={x - 54} y={470} width={108} height={18} rx={9} fill="#9cbccf" /><path d={`M${x - 28} 510V820`} stroke="#fff" strokeWidth={10} strokeLinecap="round" opacity={0.7} />
    {k > 0.62 && k < 0.8 && <circle cx={x} cy={y + 226 + (k - 0.62) * 600} r={7} fill={C} />}
  </g>; })}
  <rect x={190} y={764} width={1540} height={40} rx={12} fill="#a9754c" /><rect x={190} y={764} width={1540} height={12} rx={6} fill="#c48f63" /><rect x={196} y={560} width={34} height={390} rx={8} fill="#a9754c" /><rect x={1690} y={560} width={34} height={390} rx={8} fill="#a9754c" /><rect x={160} y={924} width={1600} height={34} rx={12} fill="#8d5f3c" />
</>;
};

export const Z0616LitmusStrips: React.FC = () => {
  
  return <AbsoluteFill><svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{position: 'absolute', inset: 0}}><S0 /></svg></AbsoluteFill>;
};
