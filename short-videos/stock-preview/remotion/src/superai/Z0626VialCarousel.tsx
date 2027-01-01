import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, useT, W} from '../lib';

/** karusel botol sampel diimbas sinar | putar berperingkat */
const mod = (x: number, m = 1) => ((x % m) + m) % m;
const ss = (a: number, b: number, x: number) => { const k = Math.min(1, Math.max(0, (x - a) / (b - a))); return k * k * (3 - 2 * k); };
/** 0 -> 1 antara a..b, kekal, 1 -> 0 antara c..d. */
const trap = (x: number, a: number, b: number, c: number, d: number) => ss(a, b, x) * (1 - ss(c, d, x));
const rgb = (h: string) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16));
/** Gelapkan (k<0) atau cerahkan (k>0) warna hex. */
const sh = (h: string, k: number) => '#' + rgb(h).map((v) => Math.round(Math.max(0, Math.min(255, k < 0 ? v * (1 + k) : v + (255 - v) * k))).toString(16).padStart(2, '0')).join('');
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

const CC = ['#35e0d0', '#ffcf4d', '#ff6f8f', '#7aa8ff', '#9be86a', '#c98bff'];
const S0: React.FC = () => {
  const t = useT();
const s = t * 6, n = Math.floor(s), a = (n + ss(0.45, 0.95, s - n)) * 30, sc = trap(s - n, 0.02, 0.1, 0.34, 0.42), CX = 690, CY = 540;
const ring = (rr: number, k: number, r: number, rot: number, o: number) => N(k).map((i) => { const th = ((i / k) * 360 + rot) * Math.PI / 180, x = CX + Math.sin(th) * rr, y = CY - Math.cos(th) * rr, C = CC[(i + o) % 6]; return <g key={`${rr}${i}`}><circle cx={x + 7} cy={y + 9} r={r + 4} fill="#000" opacity={0.35} /><circle cx={x} cy={y} r={r + 5} fill="#22384a" /><circle cx={x} cy={y} r={r} fill={sh(C, -0.35)} /><circle cx={x} cy={y} r={r * 0.74} fill={C} /><circle cx={x} cy={y} r={r * 0.4} fill={sh(C, 0.35)} /><path d={`M${x - r * 0.6} ${y - r * 0.35}A${r * 0.7} ${r * 0.7} 0 0 1 ${x - r * 0.1} ${y - r * 0.68}`} stroke="#fff" strokeWidth={5} strokeLinecap="round" fill="none" opacity={0.85} /></g>; });
return <>
  <Bg c={['#1b2f3e', '#0c1822', '#060c12']} r={[690, 540, 1250]} /><circle cx={CX + 16} cy={CY + 24} r={480} fill="#000" opacity={0.35} />
  <circle cx={CX} cy={CY} r={478} fill="#33495b" /><circle cx={CX} cy={CY} r={462} fill="#182836" />
  <g transform={`rotate(${a} ${CX} ${CY})`}>{N(36).map((i) => <rect key={i} x={CX - 3} y={CY - 456} width={6} height={i % 3 ? 14 : 28} fill="#5d7c92" transform={`rotate(${i * 10} ${CX} ${CY})`} />)}{N(6).map((i) => <path key={i} d={`M${CX - 16} ${CY - 70}L${CX - 30} ${CY - 150}H${CX + 30}L${CX + 16} ${CY - 70}Z`} fill="#22384a" transform={`rotate(${i * 60 + 15} ${CX} ${CY})`} />)}</g>
  {ring(370, 12, 62, a, 0)}{ring(215, 6, 46, -a * 2, 2)}
  <circle cx={CX} cy={CY} r={92} fill="#40596c" /><circle cx={CX} cy={CY} r={70} fill="#1d303f" /><circle cx={CX} cy={CY} r={26 + 8 * sc} fill="#35e0d0" opacity={0.9} />
  <Gl x={CX + 370} y={CY} r={230} c="#35e0d0" o={0.25 + 0.75 * sc} /><path d={`M1330 ${CY}L${CX + 320} ${CY - 74}V${CY + 74}Z`} fill="#7ffbf0" opacity={0.35 * sc} /><path d={`M1330 ${CY}L${CX + 320} ${CY - 70 + 140 * ss(0.05, 0.4, s - n)}`} stroke="#eafffc" strokeWidth={6} opacity={sc} />
  <rect x={1290} y={CY - 84} width={170} height={168} rx={26} fill="#4b6679" /><rect x={1290} y={CY - 84} width={40} height={168} rx={18} fill="#2a4152" /><circle cx={1318} cy={CY} r={20} fill={cm('#1a6b66', '#8ffff2', sc)} />{N(4).map((i) => <rect key={i} x={1360} y={CY - 50 + i * 28} width={30 + 40 * (i / 4 <= mod(s) ? 1 : 0.3)} height={12} rx={6} fill={CC[i]} />)}
</>;
};

export const Z0626VialCarousel: React.FC = () => {
  
  return <AbsoluteFill><svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{position: 'absolute', inset: 0}}><S0 /></svg></AbsoluteFill>;
};
