import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, useT, W, wave} from '../lib';

const mod = (a: number, b = 1) => ((a % b) + b) % b;
const cl = (x: number, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const ss = (a: number, b: number, x: number) => { const k = cl((x - a) / (b - a)); return k * k * (3 - 2 * k); };
/** 0 -> 1 (a..b), kekal, 1 -> 0 (c..d). */
const hold = (t: number, a: number, b: number, c: number, d: number) => ss(a, b, t) - ss(c, d, t);
const rg = <T,>(s: number, n: number, f: (r: () => number, i: number) => T): T[] => { const r = mulberry32(s); return Array.from({length: n}, (_, i) => f(r, i)); };
const seq = (n: number) => Array.from({length: n}, (_, i) => i);
const poly = (p: number[][], z = true) => 'M' + p.map((q) => q[0].toFixed(1) + ' ' + q[1].toFixed(1)).join('L') + (z ? 'Z' : '');
const Svg: React.FC<{bg: string; children: React.ReactNode}> = ({bg, children}) => <AbsoluteFill style={{background: bg}}><svg width="100%" height="100%" viewBox={`0 0 ${W} ${H}`}>{children}</svg></AbsoluteFill>;
const stops = (c: string[]) => c.map((s, i) => { const [k, o, a] = s.split(' '); return <stop key={i} offset={o ?? i / (c.length - 1)} stopColor={k} stopOpacity={a ?? 1} />; });
const LG: React.FC<{id: string; c: string[]; h?: boolean; d?: boolean}> = ({id, c, h, d}) => <linearGradient id={id} x1="0" y1="0" x2={h || d ? 1 : 0} y2={h ? 0 : 1}>{stops(c)}</linearGradient>;
const RG: React.FC<{id: string; c: string[]; x?: number; y?: number; r?: number}> = ({id, c, x = 0.5, y = 0.5, r = 0.5}) => <radialGradient id={id} cx={x} cy={y} r={r}>{stops(c)}</radialGradient>;

const CX = 640, N = 21;
const leaf = (L: number, w: number) => { const m = 9; let d = 'M0 0'; for (let i = 0; i < m; i++) { const u = i / m, h = w * Math.sin(Math.min(1, u * 1.15 + 0.14) * Math.PI * 0.93) + 2; d += `Q${L * (u + 0.02)} ${-h * 1.15} ${L * (u + 0.085)} ${-h}Q${L * (u + 0.12)} ${-h * 0.5} ${L * (u + 1 / m)} ${-h * 0.34}`; } d += `L${L} 0`; for (let i = m - 1; i >= 0; i--) { const u = i / m, h = w * Math.sin(Math.min(1, u * 1.15 + 0.14) * Math.PI * 0.93) + 2; d += `L${L * (u + 1 / m)} ${h * 0.34}Q${L * (u + 0.12)} ${h * 0.5} ${L * (u + 0.085)} ${h}Q${L * (u + 0.02)} ${h * 1.15} ${L * u} ${h * 0.3}`; } return d + 'Z'; };
const LF = seq(N).map((i) => { const u = i / (N - 1); return {y: 262 + u * 570, L: 34 + 300 * u ** 0.85, w: 11 + 13 * u}; }); const LD = LF.map((l) => leaf(l.L, l.w));
const ST = rg(6, 16, (r) => ({x: r() * W, y: r() * H, R: 60 + r() * 190, c: r() > 0.5 ? '#c9a86a' : '#b9b27a', k: r()}));
export const X0045FernTree: React.FC = () => {
  const t = useT();

  return (
    <Svg bg="#f3ead4">
      <defs><RG id="b" c={['#fbf5e6', '#f2e8d0 .6', '#d6c49c']} r={0.78} />{ST.map((s, i) => <RG key={i} id={`st${i}`} c={[`${s.c} 0 .05`, `${s.c} .8 .03`, `${s.c} .92 .07`, `${s.c} 1 0`]} />)}<LG id="l1" h c={['#3f5a34', '#6f8f4a .5', '#a9bf6c']} /><LG id="l2" h c={['#54733d', '#87a25a .6', '#c3cf8a']} /><RG id="be" c={['#ff9a7a', '#d23a2f .5', '#8a1a1c']} x={0.36} y={0.32} r={0.72} /></defs>
      <rect width={W} height={H} fill="url(#b)" />{ST.map((s, i) => <circle key={i} cx={s.x} cy={s.y} r={s.R} fill={`url(#st${i})`} />)}{rg(2, 240, (r, i) => <path key={i} d={`M${r() * W} ${r() * H}q${r() * 14 - 7} ${r() * 8} ${r() * 20 - 10} ${r() * 12}`} stroke="#a98a55" strokeWidth={1} fill="none" opacity={0.3} />)}
      <path d={`M40 40H${W - 40}V${H - 40}H40ZM56 56H${W - 56}V${H - 56}H56Z`} fill="none" stroke="#a98a55" strokeWidth={2} opacity={0.5} />
      <path d={`M${CX + 12} 200C${CX + 20} 400 ${CX + 4} 700 ${CX + 18} 1000`} stroke="#7a6238" strokeWidth={9} fill="none" opacity={0.16} />
      {[...LF.keys()].reverse().map((i) => { const l = LF[i], u = i / (N - 1), cu = hold(t, 0.03 + (1 - u) * 0.2, 0.18 + (1 - u) * 0.2, 0.62 + u * 0.14, 0.8 + u * 0.14), o = 1 - 0.0 - cu, sw = 1.6 * wave(t, 2, u * 0.4); return [1, -1].map((s) => <g key={`${i}${s}`} transform={`translate(${CX} ${l.y}) scale(${s} 1)`}><g transform={`rotate(${13 + sw - (1 - o) * 74}) scale(${0.34 + 0.66 * o} ${0.42 + 0.58 * o})`}><path d={LD[i]} fill="#7a6238" opacity={0.14} transform="translate(8 12)" /><path d={LD[i]} fill={(i + (s > 0 ? 1 : 0)) % 2 ? 'url(#l1)' : 'url(#l2)'} opacity={0.9} /><path d={LD[i]} fill="none" stroke="#3a5230" strokeWidth={1.3} opacity={0.5} /><path d={`M0 0H${l.L - 6}`} stroke="#2f4528" strokeWidth={2.4} opacity={0.7} /></g></g>); })}
      <path d={`M${CX} 196C${CX + 8} 420 ${CX - 8} 700 ${CX + 4} 990`} stroke="#4a5a30" strokeWidth={8} fill="none" strokeLinecap="round" />
      {(() => { const o = 1 - hold(t, 0.03, 0.2, 0.74, 0.94), tp = seq(40).map((i) => { const v = i / 39, a = -Math.PI / 2 + (1 - o) * v * v * 11, r = (1 - o) * 0; void r; return [v, a]; }); let x = CX, y = 200; const P = tp.map(([, a]) => { x += Math.cos(a) * 2.6; y += Math.sin(a) * 2.6; return [x, y]; }); return <path d={poly(P, false)} stroke="#6f8f4a" strokeWidth={8} fill="none" strokeLinecap="round" />; })()}
      {[[-60, 372], [70, 452], [-120, 540], [34, 566], [150, 640], [-190, 712], [-44, 686], [92, 760], [232, 800], [-262, 838], [-96, 812]].map(([x, y], i) => { const k = Math.max(0.001, 1 - hold(t, 0.1 + i * 0.012, 0.2 + i * 0.012, 0.74 + i * 0.012, 0.84 + i * 0.012)); return <g key={i} transform={`translate(${CX + x} ${y}) scale(${k})`}><path d="M0 -12q4 -12 0 -22" stroke="#4a5a30" strokeWidth={3} fill="none" /><circle cx={5} cy={8} r={17} fill="#7a6238" opacity={0.2} /><circle r={17} fill="url(#be)" /><circle cx={-5} cy={-6} r={4} fill="#fff" opacity={0.85} /></g>; })}
      <g transform={`translate(${CX + 4} 150) rotate(${6 * wave(t, 1)})`}>{seq(6).map((i) => <path key={i} transform={`rotate(${i * 60})`} d="M0 0C-15 -18 -11 -42 0 -56C11 -42 15 -18 0 0Z" fill={i % 2 ? '#e8b54a' : '#f2cd78'} stroke="#a9762a" strokeWidth={1.6} />)}<circle r={9} fill="#a9762a" /></g>
      <rect x={CX - 70} y={900} width={140} height={36} fill="#efe2c0" opacity={0.85} transform={`rotate(-4 ${CX} 918)`} stroke="#c9b383" strokeWidth={1.5} />
      {rg(9, 12, (r, i) => { const p = mod(r() + t), x = 1050 + r() * 780; return <g key={i} transform={`translate(${x + 40 * wave(t, 2, r())} ${p * 1180 - 50}) rotate(${r() * 360 + 80 * wave(t, 1, r())}) scale(${(0.1 + r() * 0.1) * 2})`} opacity={0.55 * Math.sin(p * Math.PI)}><path d={LD[8]} fill="url(#l2)" /></g>; })}
    </Svg>
  );
};
