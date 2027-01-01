import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** sfera Bloch dengan anak panah keadaan qubit | presesi */
const N = (n: number) => Array.from({length: n}, (_, i) => i);
const pl = (p: number[][], z = true) => 'M' + p.map((a) => `${a[0].toFixed(1)} ${a[1].toFixed(1)}`).join('L') + (z ? 'Z' : '');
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
/** Tekstur butir kertas statik. */
const Gr: React.FC<{n?: number; c?: string; o?: number; s?: number}> = ({n = 420, c = '#000000', o = 0.07, s = 91}) => { const r = mulberry32(s); let d = ''; for (let i = 0; i < n; i++) d += `M${(r() * W).toFixed(0)} ${(r() * H).toFixed(0)}l${(1 + r() * 4).toFixed(1)} ${(r() * 3 - 1.5).toFixed(1)}`; return <path d={d} stroke={c} strokeWidth={2.4} strokeLinecap="round" opacity={o} fill="none" />; };

const C0 = [640, 540], RR = 350, K = 0.34, pr = (x: number, y: number, z: number) => [C0[0] + x * RR, C0[1] - (z * Math.cos(K) + y * Math.sin(K) * -1) * RR * 1, y];
const st = (t: number) => { const th = 0.95 + 0.5 * wave(t, 1), ph = TAU * 3 * t; return [Math.sin(th) * Math.cos(ph), Math.sin(th) * Math.sin(ph), Math.cos(th)]; };
const arc = (f: (a: number) => number[], front: boolean) => { let d = '', pen = false; for (let i = 0; i <= 120; i++) { const q = f((i / 120) * TAU), ok = front ? q[2] <= 0.01 : q[2] >= -0.01; if (ok) { d += `${pen ? 'L' : 'M'}${q[0].toFixed(1)} ${q[1].toFixed(1)}`; } pen = ok; } return d; };
const S0: React.FC = () => {
  const t = useT();
const q = st(t), e = pr(q[0], q[1], q[2]), up = [e[0] - C0[0], e[1] - C0[1]], L = Math.hypot(up[0], up[1]) || 1, u = [up[0] / L, up[1] / L], INK = '#28307a';
const circ = [(a: number) => pr(Math.cos(a), Math.sin(a), 0), (a: number) => { const s = TAU * t * 0.5; return pr(Math.sin(a) * Math.cos(s), Math.sin(a) * Math.sin(s), Math.cos(a)); }, (a: number) => { const s = TAU * t * 0.5 + TAU / 4; return pr(Math.sin(a) * Math.cos(s), Math.sin(a) * Math.sin(s), Math.cos(a)); }, (a: number) => pr(Math.cos(a) * 0.8, Math.sin(a) * 0.8, 0.6), (a: number) => pr(Math.cos(a) * 0.8, Math.sin(a) * 0.8, -0.6)];
return <>
  <Bg c={['#fbf4e4', '#f3e6cd']} /><Gr c="#8a6a3a" o={0.12} />
  <Sd x={640} y={955} rx={330} ry={34} c="#28307a" o={0.22} />
  <defs><radialGradient id="sp" cx={0.35} cy={0.3} r={0.8}><stop offset={0} stopColor="#ffffff" stopOpacity={0.9} /><stop offset={0.6} stopColor="#dfe3fb" stopOpacity={0.5} /><stop offset={1} stopColor="#8b95e0" stopOpacity={0.55} /></radialGradient></defs>
  <circle cx={C0[0]} cy={C0[1]} r={RR} fill="url(#sp)" />
  {circ.map((f, i) => <path key={i} d={arc(f, false)} stroke={INK} strokeWidth={2.5} strokeDasharray="4 11" strokeLinecap="round" fill="none" opacity={0.55} />)}
  {[[1, 0, 0], [0, 1, 0], [0, 0, 1]].map((v, i) => { const a = pr(v[0] * 1.22, v[1] * 1.22, v[2] * 1.22), b = pr(-v[0] * 1.22, -v[1] * 1.22, -v[2] * 1.22); return <g key={i}><path d={`M${a[0]} ${a[1]}L${b[0]} ${b[1]}`} stroke={INK} strokeWidth={3} opacity={0.6} /><circle cx={a[0]} cy={a[1]} r={11} fill="#fbf4e4" stroke={INK} strokeWidth={4} /><circle cx={b[0]} cy={b[1]} r={11} fill={INK} /></g>; })}
  {N(70).map((i) => { const s = st(t - i * 0.0035), p = pr(s[0], s[1], s[2]), p2 = st(t - (i + 1) * 0.0035), r = pr(p2[0], p2[1], p2[2]); return <path key={i} d={`M${p[0]} ${p[1]}L${r[0]} ${r[1]}`} stroke="#f2643d" strokeWidth={9 * (1 - i / 70) + 1} strokeLinecap="round" opacity={(1 - i / 70) * (p[2] > 0 ? 0.45 : 0.95)} />; })}
  {circ.map((f, i) => <path key={i} d={arc(f, true)} stroke={INK} strokeWidth={3.5} fill="none" />)}
  <circle cx={C0[0]} cy={C0[1]} r={RR} fill="none" stroke={INK} strokeWidth={6} />
  <path d={`M${C0[0]} ${C0[1]}L${e[0] - u[0] * 30} ${e[1] - u[1] * 30}`} stroke="#f2643d" strokeWidth={13} strokeLinecap="round" />
  <path d={pl([[e[0], e[1]], [e[0] - u[0] * 52 - u[1] * 24, e[1] - u[1] * 52 + u[0] * 24], [e[0] - u[0] * 40, e[1] - u[1] * 40], [e[0] - u[0] * 52 + u[1] * 24, e[1] - u[1] * 52 - u[0] * 24]])} fill="#f2643d" />
  <circle cx={C0[0]} cy={C0[1]} r={15} fill={INK} /><Gl x={e[0]} y={e[1]} r={80} c="#ffb36b" o={0.7} />
</>;
};

export const Z0603BlochArrow: React.FC = () => {
  
  return <AbsoluteFill><svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{position: 'absolute', inset: 0}}><S0 /></svg></AbsoluteFill>;
};
