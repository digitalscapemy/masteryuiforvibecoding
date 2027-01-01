import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

const mod = (a: number, b = 1) => ((a % b) + b) % b;
const mix = (a: string, b: string, k: number) => '#' + [1, 3, 5].map((i) => Math.round(parseInt(a.slice(i, i + 2), 16) * (1 - k) + parseInt(b.slice(i, i + 2), 16) * k).toString(16).padStart(2, '0')).join('');
const rg = <T,>(s: number, n: number, f: (r: () => number, i: number) => T): T[] => { const r = mulberry32(s); return Array.from({length: n}, (_, i) => f(r, i)); };
const seq = (n: number) => Array.from({length: n}, (_, i) => i);
const poly = (p: number[][], z = true) => 'M' + p.map((q) => q[0].toFixed(1) + ' ' + q[1].toFixed(1)).join('L') + (z ? 'Z' : '');
const Svg: React.FC<{bg: string; children: React.ReactNode}> = ({bg, children}) => <AbsoluteFill style={{background: bg}}><svg width="100%" height="100%" viewBox={`0 0 ${W} ${H}`}>{children}</svg></AbsoluteFill>;
const stops = (c: string[]) => c.map((s, i) => { const [k, o, a] = s.split(' '); return <stop key={i} offset={o ?? i / (c.length - 1)} stopColor={k} stopOpacity={a ?? 1} />; });
const RG: React.FC<{id: string; c: string[]; x?: number; y?: number; r?: number}> = ({id, c, x = 0.5, y = 0.5, r = 0.5}) => <radialGradient id={id} cx={x} cy={y} r={r}>{stops(c)}</radialGradient>;

const arm = (k: number) => { const br = (y: number, L: number, a = 0.6) => `M0 ${-y}L${L} ${-y - L * a}M0 ${-y}L${-L} ${-y - L * a}`; return [`M0 0V-100${br(34, 22)}${br(54, 28)}${br(74, 20)}${br(90, 9)}`, `M0 0V-100M-12 -50L0 -66L12 -50L0 -34ZM-9 -84L0 -100L9 -84L0 -70Z${br(24, 16)}`, `M0 0V-96${br(28, 34, 0.5)}${br(60, 24, 0.5)}M-22 -96H22M-13 -82H13`, `M0 -16V-100M0 -16L14 -24L14 -40L0 -48L-14 -40L-14 -24Z${br(64, 26, 0.8)}${br(82, 14, 0.8)}`, `M0 0V-100${br(20, 12)}${br(36, 20)}${br(52, 26)}${br(68, 20)}${br(84, 12)}`][k]; };
const FL = rg(23, 64, (r, i) => { const z = i < 30 ? 0.16 + r() * 0.2 : i < 52 ? 0.4 + r() * 0.4 : 1.1 + r() * 0.9; return {x: r(), y: r(), z, k: Math.floor(r() * 5), a: r() * TAU, b: r() * TAU, n: 1 + Math.floor(r() * 2), m: r() > 0.5 ? 1 : -1, p: r(), v: z < 0.38 ? 1 : 1}; }).sort((a, b) => a.z - b.z);
export const X0109TumblingFlakes: React.FC = () => {
  const t = useT();

  return (
    <Svg bg="#081a3e">
      <defs><RG id="b" c={['#2f66ae', '#15386f .45', '#071534']} x={0.5} y={0.42} r={0.8} /><RG id="g" c={['#cfe6ff 0 .5', '#cfe6ff 1 0']} /></defs>
      <rect width={W} height={H} fill="url(#b)" />{rg(3, 20, (r, i) => <circle key={i} cx={r() * W} cy={mod(r() + t) * 1300 - 110} r={30 + r() * 80} fill="url(#g)" opacity={0.22} />)}
      {FL.map((f, i) => { let x = f.x * W; if (f.z > 0.38) x = (x - 960) * 0.55 + (x < 960 ? 430 : 1490) + (x - (x < 960 ? 430 : 1490)) * 0.2; const y = mod(f.y + t * f.v) * (H + 460) - 230, A = f.a + TAU * t * f.n * f.m, B = f.b + TAU * t, C = TAU * t * f.m + f.p * 6, ca = Math.cos(A * 0 + 0.9 * Math.sin(A)), cb = Math.cos(0.95 * Math.sin(B)), s = f.z * 1.35, ro = (C * 180) / Math.PI, far = f.z < 0.38, near = f.z > 1, op = far ? 0.45 : near ? 0.34 : 0.95, gl = Math.max(0, Math.sin(A * 1 + 1)) ** 10; return <g key={i} transform={`translate(${x + 40 * f.z * wave(t, 1, f.p)} ${y}) rotate(${f.p * 180}) scale(${s * ca} ${s * cb}) rotate(${ro})`} opacity={op} strokeLinecap="round" strokeLinejoin="round" fill="none">{seq(6).map((k) => <g key={k} transform={`rotate(${k * 60})`}>{!far && <path d={arm(f.k)} stroke="#9fc8f5" strokeWidth={near ? 13 : 8} opacity={near ? 0.5 : 0.35} />}<path d={arm(f.k)} stroke={mix('#dcecff', '#ffffff', gl)} strokeWidth={near ? 7 : far ? 5 : 3.6} /></g>)}<path d={poly(seq(6).map((k) => [Math.sin((k * TAU) / 6) * 17, -Math.cos((k * TAU) / 6) * 17]))} fill="#eaf4ff" stroke="#fff" strokeWidth={3} /></g>; })}
    </Svg>
  );
};
