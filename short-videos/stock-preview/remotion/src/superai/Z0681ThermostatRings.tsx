import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, useT, W, wave} from '../lib';

/** dail suhu dengan gelang haba menyelubungi rumah kecil | gelang kembang */
const mod = (x: number, m = 1) => ((x % m) + m) % m;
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
/** Bayang sentuh lembut. */
const Sd: React.FC<{x: number; y: number; rx: number; ry: number; o?: number; c?: string}> = ({x, y, rx, ry, o = 0.4, c = '#000000'}) => {
  const id = `s${c.slice(1)}`;
  return <><defs><radialGradient id={id}><stop offset={0} stopColor={c} /><stop offset={0.5} stopColor={c} stopOpacity={0.55} /><stop offset={1} stopColor={c} stopOpacity={0} /></radialGradient></defs><ellipse cx={x} cy={y} rx={rx} ry={ry} fill={`url(#${id})`} opacity={o} /></>;
};

const S0: React.FC = () => {
  const t = useT();
const k = 0.5 - 0.5 * Math.cos(TAU * t), C = cm('#3fa7f0', '#ff8a3c', k), CX = 680, CY = 540, an = -130 + 260 * k, pt = (a: number, r: number) => [CX + Math.sin(a * Math.PI / 180) * r, CY - Math.cos(a * Math.PI / 180) * r];
return <>
  <Bg c={[cm('#e6eff8', '#fbefe6', k), cm('#d2e0ee', '#f4dfcf', k)]} /><Sd x={CX + 50} y={CY + 80} rx={520} ry={500} c="#8a93a6" o={0.55} /><Gl x={CX - 130} y={CY - 150} r={560} c="#ffffff" o={0.9} />
  {N(4).map((i) => { const u = mod(t * 2 + i / 4); return <circle key={i} cx={CX} cy={CY} r={400 + u * 220} fill="none" stroke={C} strokeWidth={5} opacity={0.4 * Math.sin(Math.PI * u)} />; })}
  <defs><linearGradient id="nm" x1={0} y1={0} x2={1} y2={1}><stop offset={0} stopColor="#ffffff" /><stop offset={1} stopColor="#d5dbe4" /></linearGradient><linearGradient id="ni" x1={0} y1={0} x2={1} y2={1}><stop offset={0} stopColor="#d3d9e3" /><stop offset={1} stopColor="#ffffff" /></linearGradient></defs>
  <circle cx={CX} cy={CY} r={390} fill="url(#nm)" /><circle cx={CX} cy={CY} r={332} fill="url(#ni)" />
  {N(53).map((i) => { const a = -130 + i * 5, on = a <= an + 1, p = pt(a, 352), q = pt(a, i % 4 ? 372 : 380); return <path key={i} d={`M${p[0]} ${p[1]}L${q[0]} ${q[1]}`} stroke={on ? cm('#3fa7f0', '#ff6a3c', i / 52) : '#b9c2cf'} strokeWidth={i % 4 ? 6 : 9} strokeLinecap="round" />; })}
  <g transform={`rotate(${an} ${CX} ${CY})`}><circle cx={CX} cy={CY - 300} r={25} fill="#aab4c4" opacity={0.5} transform="translate(4 6)" /><circle cx={CX} cy={CY - 300} r={23} fill={C} /><circle cx={CX - 6} cy={CY - 307} r={7} fill="#fff" opacity={0.8} /></g>
  <circle cx={CX} cy={CY} r={262} fill={cm('#24405f', '#5a3040', k)} /><circle cx={CX} cy={CY} r={262} fill="none" stroke="#fff" strokeWidth={5} opacity={0.35} /><Gl x={CX} y={CY + 40} r={250} c={C} o={0.55} />
  {N(5).map((i) => { const r = 96 + i * 36, w = 0.5 + 0.5 * wave(t, 3, -i * 0.13); return <path key={i} d={`M${CX - r} ${CY + 74}A${r} ${r} 0 0 1 ${CX + r} ${CY + 74}`} stroke={cm('#8fd6ff', '#ffb36b', k)} strokeWidth={9} fill="none" strokeLinecap="round" opacity={0.15 + 0.7 * w * (1 - i / 7)} />; })}
  <g transform={`translate(${CX} ${CY + 76})`}><path d="M-58 0V-58L0 -108L58 -58V0Z" fill="#fff6ea" /><path d="M-76 -48L0 -116L76 -48" stroke={C} strokeWidth={17} fill="none" strokeLinecap="round" strokeLinejoin="round" /><rect x={-15} y={-44} width={30} height={44} rx={4} fill={C} /><rect x={-46} y={-44} width={22} height={22} rx={3} fill={cm('#bfe6ff', '#ffd27a', k)} /><rect x={25} y={-44} width={22} height={22} rx={3} fill={cm('#bfe6ff', '#ffd27a', k)} /></g>
  <g transform={`translate(${CX - 84} ${CY + 158})`} opacity={1 - k}>{N(6).map((i) => <path key={i} d="M0 0V-24M0 -14l7 -7M0 -14l-7 -7" stroke="#bfe6ff" strokeWidth={6} strokeLinecap="round" transform={`rotate(${i * 60 + t * 120})`} />)}</g><g transform={`translate(${CX + 84} ${CY + 158})`} opacity={k}><circle r={12} fill="#ffcf6b" />{N(8).map((i) => <path key={i} d="M0 -19V-27" stroke="#ffcf6b" strokeWidth={6} strokeLinecap="round" transform={`rotate(${i * 45 + t * 90})`} />)}</g>
</>;
};

export const Z0681ThermostatRings: React.FC = () => {
  
  return <AbsoluteFill><svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{position: 'absolute', inset: 0}}><S0 /></svg></AbsoluteFill>;
};
