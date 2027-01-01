import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, useT, W, wave} from '../lib';

/** tiga kunci berputar serentak membuka iris tengah | kunci putar, iris buka */
const mod = (x: number, m = 1) => ((x % m) + m) % m;
const ss = (a: number, b: number, x: number) => { const k = Math.min(1, Math.max(0, (x - a) / (b - a))); return k * k * (3 - 2 * k); };
/** 0 -> 1 antara a..b, kekal, 1 -> 0 antara c..d. */
const trap = (x: number, a: number, b: number, c: number, d: number) => ss(a, b, x) * (1 - ss(c, d, x));
const mix = (a: number, b: number, k: number) => a + (b - a) * k;
const rgb = (h: string) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16));
/** Gelapkan (k<0) atau cerahkan (k>0) warna hex. */
const sh = (h: string, k: number) => '#' + rgb(h).map((v) => Math.round(Math.max(0, Math.min(255, k < 0 ? v * (1 + k) : v + (255 - v) * k))).toString(16).padStart(2, '0')).join('');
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
const gear = (n: number, r: number, h: number) => { let d = ''; for (let i = 0; i < n; i++) for (const [k, q] of [[0, 0], [0.16, 1], [0.38, 1], [0.54, 0]]) { const a = ((i + k) / n) * TAU, m = r + q * h; d += `${d ? 'L' : 'M'}${(Math.cos(a) * m).toFixed(1)} ${(Math.sin(a) * m).toFixed(1)}`; } return d + 'Z'; };

const S0: React.FC = () => {
  const t = useT();
const k = trap(t, 0.08, 0.3, 0.68, 0.92), op = ss(0.35, 1, k), X = 960, Y = 540, R0 = 250, n = 9, r = mix(8, 176, op);
return <>
  <rect width={W} height={H} fill="#452a17" /><g transform="translate(960 556) scale(0.86) translate(-960 -540)"><rect x={-400} y={-300} width={2720} height={1700} fill="#5f3d24" /><g transform="translate(-160 -100) scale(1.17)"><Bg c={['#7a5234', '#5f3d24', '#452a17']} r={[960, 540, 1150]} />{N(14).map((i) => <path key={i} d={`M-10 ${i * 84}C480 ${i * 84 + 22 * Math.sin(i)} 1300 ${i * 84 - 26 * Math.cos(i * 1.4)} 1940 ${i * 84 + 8}`} stroke="#3a2212" strokeWidth={i % 3 ? 3 : 7} fill="none" opacity={0.5} />)}</g><circle cx={X + 14} cy={Y + 22} r={480} fill="#1a0e06" opacity={0.45} /><circle cx={X} cy={Y} r={476} fill="#2f5a4a" /><circle cx={X} cy={Y} r={476} fill="none" stroke="#d9a94a" strokeWidth={17} /><circle cx={X} cy={Y} r={452} fill="none" stroke="#f7dc96" strokeWidth={4} />{N(36).map((i) => <circle key={i} cx={X + Math.cos(i * TAU / 36) * 430} cy={Y + Math.sin(i * TAU / 36) * 430} r={i % 3 ? 5 : 10} fill="#d9a94a" />)}
  <g transform={`rotate(${k * 120} ${X} ${Y})`}><path d={gear(45, 306, 20)} fill="#a8752a" transform={`translate(${X + 4} ${Y + 7})`} /><path d={gear(45, 306, 20)} fill="#d9a94a" transform={`translate(${X} ${Y})`} /></g><circle cx={X} cy={Y} r={280} fill="#8a5f20" /><circle cx={X} cy={Y} r={R0} fill="#0d2a24" />
  <Gl x={X} y={Y} r={250} c="#8fffd0" o={0.25 + 0.75 * op} /><circle cx={X} cy={Y} r={90 + 8 * wave(t, 3)} fill="#c9ffe6" opacity={op} /><circle cx={X} cy={Y} r={52} fill="#fff" opacity={op} />{N(3).map((i) => { const u = mod(t * 3 + i / 3); return <circle key={i} cx={X} cy={Y} r={60 + u * 180} fill="none" stroke="#c9ffe6" strokeWidth={6} opacity={op * (1 - u)} />; })}
  <defs><clipPath id="ir"><circle cx={X} cy={Y} r={R0} /></clipPath></defs><g clipPath="url(#ir)">{N(n).map((i) => { const a = (i / n) * TAU + op * 0.9, b = a + TAU / n, p = (q: number, e: number) => [X + Math.cos(q) * e, Y + Math.sin(q) * e], A1 = p(a, r), B1 = p(b, r), dx = B1[0] - A1[0], dy = B1[1] - A1[1], L = Math.hypot(dx, dy) || 1, E = [B1[0] + dx / L * 640, B1[1] + dy / L * 640], G = p(a - 0.5, 520); void G; const f = p(a + 1.2, 640); return <path key={i} d={pl([A1, B1, E, f, p(a + 0.1, 640)])} fill={i % 2 ? '#c9d2cc' : '#a9b5af'} stroke="#3f4f49" strokeWidth={4} strokeLinejoin="round" />; })}</g><circle cx={X} cy={Y} r={R0} fill="none" stroke="#f7dc96" strokeWidth={9} />
  {N(3).map((i) => { const a = -TAU / 4 + i * TAU / 3, x = X + Math.cos(a) * 372, y = Y + Math.sin(a) * 372, c = ['#e8604c', '#3f9fd8', '#ffc94a'][i]; return <g key={i} transform={`translate(${x} ${y}) rotate(${a * 180 / Math.PI + 90})`}><circle r={60} fill="#1f3f34" /><circle r={60} fill="none" stroke="#d9a94a" strokeWidth={9} /><Gl x={0} y={0} r={110} c={c} o={0.2 + 0.7 * ss(0.9, 1, k)} /><g transform={`rotate(${k * 90})`}><g transform="translate(7 11)" opacity={0.35} fill="#000"><rect x={-12} y={-150} width={24} height={170} rx={8} /><circle cy={-176} r={50} /></g><rect x={-12} y={-150} width={24} height={172} rx={8} fill={sh(c, -0.12)} /><rect x={-12} y={-150} width={9} height={172} rx={4} fill={sh(c, 0.35)} /><circle cy={-178} r={50} fill={c} /><circle cy={-178} r={24} fill="#4a2c16" /><path d="M-36 -200Q-22 -224 4 -224" stroke="#fff" strokeWidth={8} fill="none" strokeLinecap="round" opacity={0.7} /><circle r={25} fill={sh(c, -0.25)} /></g></g>; })}
</g></>;
};

export const Z0785TripleKeyIris: React.FC = () => {
  
  return <AbsoluteFill><svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{position: 'absolute', inset: 0}}><S0 /></svg></AbsoluteFill>;
};
