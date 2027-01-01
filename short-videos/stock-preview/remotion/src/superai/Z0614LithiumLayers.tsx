import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, useT, W} from '../lib';

/** ion litium menyelit antara lapisan elektrod bateri | ulang alik */
const mod = (x: number, m = 1) => ((x % m) + m) % m;
const ss = (a: number, b: number, x: number) => { const k = Math.min(1, Math.max(0, (x - a) / (b - a))); return k * k * (3 - 2 * k); };
/** 0 -> 1 antara a..b, kekal, 1 -> 0 antara c..d. */
const trap = (x: number, a: number, b: number, c: number, d: number) => ss(a, b, x) * (1 - ss(c, d, x));
const mix = (a: number, b: number, k: number) => a + (b - a) * k;
const rgb = (h: string) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16));
/** Gelapkan (k<0) atau cerahkan (k>0) warna hex. */
const sh = (h: string, k: number) => '#' + rgb(h).map((v) => Math.round(Math.max(0, Math.min(255, k < 0 ? v * (1 + k) : v + (255 - v) * k))).toString(16).padStart(2, '0')).join('');
const cm = (a: string, b: string, k: number) => { const p = rgb(a), q = rgb(b); return '#' + p.map((v, i) => Math.round(v + (q[i] - v) * Math.min(1, Math.max(0, k))).toString(16).padStart(2, '0')).join(''); };
const N = (n: number) => Array.from({length: n}, (_, i) => i);
/** Lengkung licin (Catmull-Rom) melalui titik. */
const sm = (p: number[][], z = false) => {
  const n = p.length, g = (i: number) => (z ? p[(i + n) % n] : p[Math.max(0, Math.min(n - 1, i))]);
  let d = `M${p[0][0].toFixed(1)} ${p[0][1].toFixed(1)}`;
  for (let i = 0; i < (z ? n : n - 1); i++) { const a = g(i - 1), b = g(i), c = g(i + 1), e = g(i + 2); d += `C${(b[0] + (c[0] - a[0]) / 6).toFixed(1)} ${(b[1] + (c[1] - a[1]) / 6).toFixed(1)} ${(c[0] - (e[0] - b[0]) / 6).toFixed(1)} ${(c[1] - (e[1] - b[1]) / 6).toFixed(1)} ${c[0].toFixed(1)} ${c[1].toFixed(1)}`; }
  return d + (z ? 'Z' : '');
};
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
/** Bayang sentuh lembut. */
const Sd: React.FC<{x: number; y: number; rx: number; ry: number; o?: number; c?: string}> = ({x, y, rx, ry, o = 0.4, c = '#000000'}) => {
  const id = `s${c.slice(1)}`;
  return <><defs><radialGradient id={id}><stop offset={0} stopColor={c} /><stop offset={0.5} stopColor={c} stopOpacity={0.55} /><stop offset={1} stopColor={c} stopOpacity={0} /></radialGradient></defs><ellipse cx={x} cy={y} rx={rx} ry={ry} fill={`url(#${id})`} opacity={o} /></>;
};
/** Bola berkilat. */
const Ba: React.FC<{x: number; y: number; r: number; c: string; o?: number}> = ({x, y, r, c, o = 1}) => {
  const id = `b${c.slice(1)}`;
  return <><defs><radialGradient id={id} cx={0.36} cy={0.3} r={0.75}><stop offset={0} stopColor={sh(c, 0.72)} /><stop offset={0.28} stopColor={sh(c, 0.18)} /><stop offset={0.7} stopColor={sh(c, -0.18)} /><stop offset={1} stopColor={sh(c, -0.5)} /></radialGradient></defs><circle cx={x} cy={y} r={r} fill={`url(#${id})`} opacity={o} /></>;
};

const IO = N(18).map((i) => ({r: i % 6, c: Math.floor(i / 6), p: mulberry32(i + 5)() * 0.1}));
const S0: React.FC = () => {
  const t = useT();
const go = (p: number) => trap(t, 0.05 + p, 0.4 + p, 0.55 + p, 0.88 + p), fw = trap(t, 0.06, 0.16, 0.4, 0.5) , bw = trap(t, 0.56, 0.66, 0.9, 0.98), lit = Math.max(fw, bw);
return <>
  <Bg c={['#e9f3ea', '#cfe2d6']} /><Sd x={960} y={1010} rx={860} ry={46} c="#254036" o={0.4} />
  <rect x={180} y={430} width={1560} height={580} rx={40} fill="#5d6f74" /><rect x={204} y={454} width={1512} height={532} rx={26} fill="#dff4ee" />
  <rect x={204} y={454} width={46} height={532} fill="#d98a4b" /><rect x={1670} y={454} width={46} height={532} fill="#aab6c2" />
  <path d="M227 430V330H820M1693 430V330H1100" stroke="#33444a" strokeWidth={14} fill="none" strokeLinejoin="round" /><Gl x={960} y={320} r={190} c="#ffd34d" o={0.2 + 0.8 * lit} />
  <circle cx={960} cy={312} r={74} fill={cm('#eef3ee', '#ffe27a', lit)} stroke="#33444a" strokeWidth={9} /><path d="M820 330H922L938 290 960 338 982 290 998 330H1100" stroke={cm('#8a979b', '#f08a1c', lit)} strokeWidth={9} fill="none" strokeLinejoin="round" /><rect x={918} y={378} width={84} height={34} rx={8} fill="#33444a" />
  {N(30).map((i) => { const u = mod(i / 30 + (fw > bw ? 1 : 1) * t * 4), s = u * 1186, x = s < 593 ? 227 + s : 1100 + s - 593, k = bw > fw ? 1920 - x : x; return <circle key={i} cx={k} cy={330} r={9} fill="#7cf0c2" opacity={lit} />; })}
  {N(7).map((r) => <g key={r}><path d={sm(N(15).map((i) => [256 + i * 26, 490 + r * 76 + (i % 2 ? 9 : -9)]))} stroke="#3a4a52" strokeWidth={9} fill="none" />{N(15).map((i) => <circle key={i} cx={256 + i * 26} cy={490 + r * 76 + (i % 2 ? 9 : -9)} r={11} fill="#55707c" />)}</g>)}
  {N(7).map((r) => <g key={r}>{N(7).map((i) => <path key={i} d={`M${1306 + i * 52} ${508 + r * 76}l26 -34l26 34l-26 14Z`} fill={i % 2 ? '#3f74c9' : '#5b8fe0'} stroke="#2c559b" strokeWidth={3} />)}</g>)}
  <rect x={930} y={454} width={54} height={532} fill="#fff" opacity={0.85} />{N(60).map((i) => <circle key={i} cx={940 + (i % 4) * 12} cy={466 + Math.floor(i / 4) * 36 + (i % 2) * 12} r={4} fill="#b7cdc8" />)}
  {IO.map((o, i) => { const k = go(o.p), y0 = 528 + o.r * 76, x = mix(300 + o.c * 110, 1352 + o.c * 104, k), b = Math.sin(k * Math.PI) * Math.sin(k * 14 + i) * 16; return <g key={i}><Gl x={x} y={y0 + b} r={44} c="#55e08c" o={0.6} /><Ba x={x} y={y0 + b} r={19} c="#2fc573" /><path d={`M${x - 8} ${y0 + b}h16m-8 -8v16`} stroke="#fff" strokeWidth={4} strokeLinecap="round" /></g>; })}
</>;
};

export const Z0614LithiumLayers: React.FC = () => {
  
  return <AbsoluteFill><svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{position: 'absolute', inset: 0}}><S0 /></svg></AbsoluteFill>;
};
