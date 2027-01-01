import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** gabenor bola empar mengawal kelajuan mesin | bola naik turun, putar */
const mod = (x: number, m = 1) => ((x % m) + m) % m;
const mix = (a: number, b: number, k: number) => a + (b - a) * k;
const N = (n: number) => Array.from({length: n}, (_, i) => i);
/** Lengkung licin (Catmull-Rom) melalui titik. */
const sm = (p: number[][], z = false) => {
  const n = p.length, g = (i: number) => (z ? p[(i + n) % n] : p[Math.max(0, Math.min(n - 1, i))]);
  let d = `M${p[0][0].toFixed(1)} ${p[0][1].toFixed(1)}`;
  for (let i = 0; i < (z ? n : n - 1); i++) { const a = g(i - 1), b = g(i), c = g(i + 1), e = g(i + 2); d += `C${(b[0] + (c[0] - a[0]) / 6).toFixed(1)} ${(b[1] + (c[1] - a[1]) / 6).toFixed(1)} ${(c[0] - (e[0] - b[0]) / 6).toFixed(1)} ${(c[1] - (e[1] - b[1]) / 6).toFixed(1)} ${c[0].toFixed(1)} ${c[1].toFixed(1)}`; }
  return d + (z ? 'Z' : '');
};
const blob = (x: number, y: number, rx: number, ry: number, seed: number, amp = 0.12, t = 0, n = 9) => { const r = mulberry32(seed); return sm(Array.from({length: n}, (_, i) => { const a = (i / n) * TAU, k = 1 + amp * ((r() - 0.5) * 2 + wave(t, 1, r()) * 0.6); return [x + Math.cos(a) * rx * k, y + Math.sin(a) * ry * k]; }), true); };
const Bg: React.FC<{c: string[]; r?: [number, number, number]; id?: string; a?: number}> = ({c, r, id = 'bg', a = 0}) => (
  <>
    <defs>{r ? <radialGradient id={id} gradientUnits="userSpaceOnUse" cx={r[0]} cy={r[1]} r={r[2]}>{c.map((k, i) => <stop key={i} offset={i / (c.length - 1)} stopColor={k} />)}</radialGradient>
      : <linearGradient id={id} x1={0} y1={0} x2={a} y2={1}>{c.map((k, i) => <stop key={i} offset={i / (c.length - 1)} stopColor={k} />)}</linearGradient>}</defs>
    <rect x={-5} y={-5} width={W + 10} height={H + 10} fill={`url(#${id})`} />
  </>
);
/** Tekstur butir kertas statik. */
const Gr: React.FC<{n?: number; c?: string; o?: number; s?: number}> = ({n = 420, c = '#000000', o = 0.07, s = 91}) => { const r = mulberry32(s); let d = ''; for (let i = 0; i < n; i++) d += `M${(r() * W).toFixed(0)} ${(r() * H).toFixed(0)}l${(1 + r() * 4).toFixed(1)} ${(r() * 3 - 1.5).toFixed(1)}`; return <path d={d} stroke={c} strokeWidth={2.4} strokeLinecap="round" opacity={o} fill="none" />; };
const gear = (n: number, r: number, h: number) => { let d = ''; for (let i = 0; i < n; i++) for (const [k, q] of [[0, 0], [0.16, 1], [0.38, 1], [0.54, 0]]) { const a = ((i + k) / n) * TAU, m = r + q * h; d += `${d ? 'L' : 'M'}${(Math.cos(a) * m).toFixed(1)} ${(Math.sin(a) * m).toFixed(1)}`; } return d + 'Z'; };

const S0: React.FC = () => {
  const t = useT();
const IK = '#3a2716', CP = '#b8632f', CX = 640, sp = 0.5 + 0.5 * wave(t, 1), a = TAU * (t * 8 - 0.9 * Math.cos(TAU * t) / TAU), th = mix(0.42, 1.02, sp), TY = 250, L = 290, cA = Math.cos(a), sA = Math.sin(a), by = TY + Math.cos(th) * L, bx = Math.sin(th) * L, lk = 0.56, ly = TY + Math.cos(th) * L * lk, lx = Math.sin(th) * L * lk, sy = ly + Math.sqrt(Math.max(0, 200 ** 2 - lx ** 2)), hat = (x: number, y: number, r: number) => <g>{N(9).map((i) => <path key={i} d={`M${x + r * Math.cos(-0.5 + i * 0.15) * (0.95 - i * 0.05)} ${y + r * Math.sin(-0.5 + i * 0.15) * 0.95}A${r * (0.95 - i * 0.05)} ${r * 0.95} 0 0 1 ${x + r * Math.cos(1.9 - i * 0.05) * (0.95 - i * 0.05)} ${y + r * Math.sin(1.9 - i * 0.05) * 0.95}`} stroke={IK} strokeWidth={2.6} fill="none" opacity={0.8} />)}</g>;
const arm = (s: number) => { const x = CX + bx * s * cA, d = s * sA, X = (r: number) => CX + r * s * cA; return {d, el: <g key={s}><path d={`M${X(18)} ${TY}L${x} ${by}`} stroke={IK} strokeWidth={22} strokeLinecap="round" /><path d={`M${X(18)} ${TY}L${x} ${by}`} stroke={CP} strokeWidth={12} strokeLinecap="round" /><path d={`M${X(lx)} ${ly}L${X(22)} ${sy}`} stroke={IK} strokeWidth={18} strokeLinecap="round" /><path d={`M${X(lx)} ${ly}L${X(22)} ${sy}`} stroke="#e0b070" strokeWidth={8} strokeLinecap="round" /><circle cx={X(lx)} cy={ly} r={13} fill="#f2dfb8" stroke={IK} strokeWidth={5} /><circle cx={x} cy={by} r={74 * (1 + 0.1 * d)} fill={CP} stroke={IK} strokeWidth={7} /><ellipse cx={x - 24} cy={by - 30} rx={22} ry={14} fill="#f2c89a" transform={`rotate(-30 ${x - 24} ${by - 30})`} />{hat(x, by, 70 * (1 + 0.1 * d))}</g>}; };
const A = [arm(1), arm(-1)].sort((p, q) => p.d - q.d), vx = 1040, lv = (sy - 560) * 0.16;
return <>
  <Bg c={['#faefd6', '#efdcb2', '#d9bf8a']} r={[640, 480, 1300]} /><path d={N(70).map((i) => `M0 ${i * 16}H1920`).join('')} stroke={IK} strokeWidth={1.2} opacity={0.12} /><circle cx={CX} cy={500} r={430} fill="#fff7e4" opacity={0.7} /><ellipse cx={CX + 60} cy={990} rx={560} ry={24} fill={IK} opacity={0.25} />
  <path d={`M300 900H1060V980H300Z`} fill="#8a5a34" stroke={IK} strokeWidth={8} /><path d={N(36).map((i) => `M${316 + i * 21} 916l-10 50`).join('')} stroke={IK} strokeWidth={3} /><path d="M420 900V860H860V900" fill="#b88a54" stroke={IK} strokeWidth={8} />
  {A[0].d < 0 && A[0].el}{A[1].d < 0 && A[1].el}
  <rect x={CX - 15} y={170} width={30} height={700} fill="#d9b070" stroke={IK} strokeWidth={6} />{N(20).map((i) => <path key={i} d={`M${CX - 13} ${190 + mod(i * 34 + a * 12, 680)}l26 14`} stroke={IK} strokeWidth={4} />)}<circle cx={CX} cy={160} r={26} fill={CP} stroke={IK} strokeWidth={6} /><rect x={CX - 48} y={TY - 24} width={96} height={48} rx={12} fill="#e0b070" stroke={IK} strokeWidth={6} /><rect x={CX - 60} y={sy - 26} width={120} height={58} rx={10} fill="#e0b070" stroke={IK} strokeWidth={6} /><path d={`M${CX - 50} ${sy + 4}H${CX + 50}`} stroke={IK} strokeWidth={5} />
  {A[0].d >= 0 && A[0].el}{A[1].d >= 0 && A[1].el}
  <path d={`M${CX + 60} ${sy + 4}L${vx - 90} ${640 + lv * 2}L${vx} ${600 - lv}`} stroke={IK} strokeWidth={17} fill="none" strokeLinejoin="round" strokeLinecap="round" /><circle cx={vx - 90} cy={640 + lv * 2} r={17} fill="#f2dfb8" stroke={IK} strokeWidth={6} /><path d={`M${vx} ${600 - lv}V${760}`} stroke={IK} strokeWidth={13} /><path d="M940 760H1230V850H940Z" fill="#b88a54" stroke={IK} strokeWidth={8} /><path d="M1060 850V900H1000V850" fill="#8a5a34" stroke={IK} strokeWidth={6} /><g transform={`rotate(${70 * sp} ${vx} 805)`}><rect x={vx - 12} y={768} width={24} height={74} rx={8} fill="#a8342a" stroke={IK} strokeWidth={5} /></g>{N(6).map((i) => { const u = mod(t * 6 + i / 6); return <path key={i} d={blob(1240 + u * 190, 800 - u * 60, 16 + u * 50, 13 + u * 38, 40 + i, 0.2, t)} fill="#fff7e4" stroke={IK} strokeWidth={3.5} opacity={(1 - u) * (1 - sp * 0.75) * Math.min(1, u * 8)} />; })}
  <g transform={`translate(460 866) rotate(${a * 180 / Math.PI * 0.5})`}><path d={gear(16, 52, 15)} fill="#d9b070" stroke={IK} strokeWidth={5} /><circle r={15} fill={IK} /></g><Gr c={IK} o={0.16} n={600} />
</>;
};

export const Z0755FlyballGovernor: React.FC = () => {
  
  return <AbsoluteFill><svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{position: 'absolute', inset: 0}}><S0 /></svg></AbsoluteFill>;
};
