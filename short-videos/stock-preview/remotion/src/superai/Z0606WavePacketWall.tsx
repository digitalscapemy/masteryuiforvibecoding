import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, useT, W} from '../lib';

/** pakej gelombang kuantum menembusi dinding halangan | gerak, pantul, tembus */
const mod = (x: number, m = 1) => ((x % m) + m) % m;
const ss = (a: number, b: number, x: number) => { const k = Math.min(1, Math.max(0, (x - a) / (b - a))); return k * k * (3 - 2 * k); };
const N = (n: number) => Array.from({length: n}, (_, i) => i);
const Bg: React.FC<{c: string[]; r?: [number, number, number]; id?: string; a?: number}> = ({c, r, id = 'bg', a = 0}) => (
  <>
    <defs>{r ? <radialGradient id={id} gradientUnits="userSpaceOnUse" cx={r[0]} cy={r[1]} r={r[2]}>{c.map((k, i) => <stop key={i} offset={i / (c.length - 1)} stopColor={k} />)}</radialGradient>
      : <linearGradient id={id} x1={0} y1={0} x2={a} y2={1}>{c.map((k, i) => <stop key={i} offset={i / (c.length - 1)} stopColor={k} />)}</linearGradient>}</defs>
    <rect x={-5} y={-5} width={W + 10} height={H + 10} fill={`url(#${id})`} />
  </>
);
/** Tekstur butir kertas statik. */
const Gr: React.FC<{n?: number; c?: string; o?: number; s?: number}> = ({n = 420, c = '#000000', o = 0.07, s = 91}) => { const r = mulberry32(s); let d = ''; for (let i = 0; i < n; i++) d += `M${(r() * W).toFixed(0)} ${(r() * H).toFixed(0)}l${(1 + r() * 4).toFixed(1)} ${(r() * 3 - 1.5).toFixed(1)}`; return <path d={d} stroke={c} strokeWidth={2.4} strokeLinecap="round" opacity={o} fill="none" />; };

const WX = 1060, WD = 90, ev = (x: number, t: number) => { const p = mod(t), g = (c: number, w: number) => Math.exp(-(((x - c) / w) ** 2)), v = 2900, x0 = -400 + v * p; if (x < WX + WD / 2) { const a = g(x0, 190), b = g(2 * WX - x0, 190); return [a * 1, b * 0.72 * ss(0.38, 0.52, p)]; } return [g(x0, 190) * 0.5, 0]; };
const Y = (x: number, t: number) => { let s = 0; for (const o of [0, 0.5]) { const p = mod(t + o), [a, b] = ev(x, p), ph = 2900 * p; s += a * Math.cos((x - ph) / 24) + b * Math.cos((x + ph) / 24); } return s; };
const wv = (t: number, y: number, amp: number, o: number) => { let d = `M-20 ${H + 20}L-20 ${y}`; for (let x = -20; x <= W + 20; x += 8) d += `L${x} ${(y - Y(x, t + o) * amp - Math.sin(x / 260 + y) * 14).toFixed(1)}`; return d + `L${W + 20} ${H + 20}Z`; };
const S0: React.FC = () => {
  const t = useT();
return <>
  <Bg c={['#ffe9c9', '#ffd3a0']} />
  <circle cx={1540} cy={250} r={130} fill="#ff9a56" /><circle cx={1540} cy={250} r={92} fill="#ffb978" />
  {[['#c8dcef', 640, 120, -0.02], ['#8db4dc', 720, 150, -0.01], ['#4f83c0', 800, 170, 0]].map(([c, y, a, o], i) => <g key={i}><path d={wv(t, +y, +a, +o)} fill="#17305a" opacity={0.18} transform="translate(0 -9)" /><path d={wv(t, +y, +a, +o)} fill={c as string} /></g>)}
  <path d={`M${WX - 34} 1100V300q0 -22 22 -22h${WD - 20}q22 0 22 22V1100Z`} fill="#17305a" opacity={0.22} transform="translate(14 10)" />
  <path d={`M${WX - 34} 1100V300q0 -22 22 -22h${WD - 20}q22 0 22 22V1100Z`} fill="#f06a3a" />
  {N(13).map((i) => <path key={i} d={`M${WX - 34} ${330 + i * 58}H${WX + 58}M${WX - 34 + (i % 2 ? 30 : 62)} ${330 + i * 58}v58`} stroke="#c94a22" strokeWidth={5} />)}
  <rect x={WX - 34} y={290} width={12} height={800} fill="#ff9468" />
  <path d={wv(t, 900, 150, 0.01)} fill="#0c1f42" opacity={0.25} transform="translate(0 -10)" /><path d={wv(t, 900, 150, 0.01)} fill="#234f8f" />
  <path d={wv(t, 990, 90, 0.02)} fill="#0c1f42" opacity={0.3} transform="translate(0 -10)" /><path d={wv(t, 990, 90, 0.02)} fill="#16335f" />
  <Gr c="#5a3210" o={0.1} n={600} />
</>;
};

export const Z0606WavePacketWall: React.FC = () => {
  
  return <AbsoluteFill><svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{position: 'absolute', inset: 0}}><S0 /></svg></AbsoluteFill>;
};
