import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, useT, W, wave} from '../lib';

/** badan kereta melalui gerbang cat berubah warna | gerak, warna bertukar */
const mod = (x: number, m = 1) => ((x % m) + m) % m;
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

const CC = ['#ff5a5f', '#ffb52e', '#34c98a', '#3f8efc', '#a86bf0'], BD = 'M-300 40C-318 0 -304 -40 -262 -50L-196 -60C-150 -118 -96 -142 -10 -142C76 -142 128 -118 178 -66L262 -50C306 -40 316 0 304 40Z';
const S0: React.FC = () => {
  const t = useT();
const SP = 740, off = SP * 5 * t, GX = 960;
return <>
  <Bg c={['#eef1f6', '#d6dce6', '#b9c2d0']} />{N(8).map((i) => <rect key={i} x={i * 250 + 20} y={120} width={200} height={420} rx={24} fill="#ffffff" opacity={0.35} />)}<rect y={800} width={W} height={290} fill="#8d98aa" /><rect y={800} width={W} height={14} fill="#dfe5ee" /><Bg id="rf" c={['#8d98aa00', '#8d98aa00', '#8d98aa00', '#6f7b8f']} />
  <defs><linearGradient id="gl" x1={0} y1={0} x2={0} y2={1}><stop offset={0} stopColor="#fff" stopOpacity={0.75} /><stop offset={0.35} stopColor="#fff" stopOpacity={0.12} /><stop offset={0.62} stopColor="#000" stopOpacity={0.05} /><stop offset={1} stopColor="#000" stopOpacity={0.45} /></linearGradient><linearGradient id="gt" x1={0} y1={0} x2={1} y2={0}><stop offset={0} stopColor="#f7f9fc" /><stop offset={0.5} stopColor="#c3ccda" /><stop offset={1} stopColor="#8894a8" /></linearGradient></defs>
  <path d={`M${GX - 30} 800V250Q${GX - 30} 190 ${GX + 30} 190H${GX + 90}V800Z`} fill="#6f7b8f" />
  {N(5).map((i) => { const x = mod(i * SP + off, SP * 5) - SP, gx = GX - x, c = CC[i % 5]; return <g key={i} transform={`translate(${x} 700)`}><Sd x={0} y={104} rx={380} ry={26} o={0.5} /><defs><clipPath id={`k${i}`}><rect x={-340} y={-180} width={Math.max(0, Math.min(700, 340 + 0)) * 0 + 700} height={260} /></clipPath><clipPath id={`p${i}`}><rect x={gx} y={-180} width={900} height={280} /></clipPath></defs><path d={BD} fill="#c9ced6" /><g clipPath={`url(#p${i})`}><path d={BD} fill={c} /></g><path d="M-176 -62C-136 -106 -90 -124 -24 -124V-62ZM-4 -124C66 -124 112 -106 150 -62H-4Z" fill="#33404f" /><path d="M-176 -62C-136 -106 -90 -124 -24 -124L-70 -62Z" fill="#7f93a8" opacity={0.6} /><path d={BD} fill="url(#gl)" /><path d="M-280 -28Q0 -56 284 -28" stroke="#fff" strokeWidth={7} fill="none" opacity={0.7} strokeLinecap="round" /><path d="M-14 -58V34M-190 -50V34" stroke="#000" strokeWidth={3} opacity={0.25} /><path d="M-266 40A66 66 0 0 1 -134 40ZM134 40A66 66 0 0 1 266 40Z" fill="#2a323e" /><path d="M250 -30Q290 -28 300 -6H262Z" fill="#fff8d8" /><rect x={-230} y={44} width={460} height={22} rx={8} fill="#4a5668" /><path d="M-170 66V96M170 66V96" stroke="#4a5668" strokeWidth={20} /></g>; })}
  <rect y={792} width={W} height={34} fill="#4a5668" /><path d="M0 809H1920" stroke="#8d98aa" strokeWidth={9} strokeDasharray="44 30" strokeDashoffset={-off} />
  {[-1, 1].map((s, i) => { const y = 470 + s * 130 + 70 * wave(t, 10, i * 0.5); return <g key={i}><path d={`M${GX} ${y}L${GX + 210 * (s > 0 ? 1 : 1)} ${y - 46}V${y + 46}Z`} fill={CC[Math.floor(mod((GX + 740 - off - 0) / SP * -1 * -1, 5))] ?? CC[0]} opacity={0} /></g>; })}
  {(() => { const k = mod((GX + SP - off) / SP + 0.5, 5), i = Math.floor(k), near = Math.abs(k - i - 0.5) * SP < 330, c = CC[i % 5]; return <>{N(5).map((j) => <g key={j}><path d={`M${GX} ${330 + j * 92}L${GX + 76} ${300 + j * 92}V${360 + j * 92}Z`} fill={c} opacity={near ? 0.45 + 0.15 * wave(t, 20, j * 0.2) : 0.0} /></g>)}{near && <Gl x={GX + 20} y={600} r={330} c={c} o={0.55} />}</>; })()}
  <path d={`M${GX - 90} 800V260Q${GX - 90} 150 ${GX + 20} 150H${GX + 60}Q${GX + 60} 210 ${GX + 20} 210Q${GX - 10} 210 ${GX - 10} 260V800Z`} fill="url(#gt)" />{N(5).map((j) => <g key={j}><rect x={GX - 34} y={312 + j * 92} width={50} height={36} rx={10} fill="#33404f" /><circle cx={GX - 58} cy={330 + j * 92} r={9} fill={CC[j]} opacity={0.5 + 0.5 * wave(t, 5, j / 5)} /></g>)}<rect x={GX - 110} y={120} width={200} height={44} rx={16} fill="#33404f" />
</>;
};

export const Z0693MolecularCarPaint: React.FC = () => {
  
  return <AbsoluteFill><svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{position: 'absolute', inset: 0}}><S0 /></svg></AbsoluteFill>;
};
