import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W} from '../lib';

const lerp = (a: number, b: number, k: number) => a + (b - a) * k;
const clamp = (v: number, a = 0, b = 1) => Math.max(a, Math.min(b, v));
const ss = (a: number, b: number, v: number) => { const k = clamp((v - a) / (b - a)); return k * k * (3 - 2 * k); };
const mod = (v: number, m = 1) => ((v % m) + m) % m;
const ar = (n: number, fn: (i: number) => any): any[] => Array.from({length: n}, (_, i) => fn(i));
const mix = (a: string, b: string, k: number) => { const p = (c: string, i: number) => c.length < 5 ? parseInt(c[1 + i] + c[1 + i], 16) : parseInt(c.slice(1 + i * 2, 3 + i * 2), 16); return '#' + [0, 1, 2].map((i) => Math.round(lerp(p(a, i), p(b, i), clamp(k))).toString(16).padStart(2, '0')).join(''); };
const f1 = (n: number) => Math.round(n * 100) / 100;
const poly = (p: number[][], close = true) => 'M' + p.map((q) => f1(q[0]) + ' ' + f1(q[1])).join('L') + (close ? 'Z' : '');
const star = (x: number, y: number, r: number, n = 5, k = 0.42, a = -90) => poly(ar(n * 2, (i) => { const q = ((a + (i * 180) / n) * Math.PI) / 180, R = i % 2 ? r * k : r; return [x + Math.cos(q) * R, y + Math.sin(q) * R]; }));
const Svg: React.FC<{bg?: string; children?: React.ReactNode}> = ({bg, children}) => (
  <AbsoluteFill style={{background: bg}}>
    <svg width={W} height={H} viewBox={`0 0 ${W} ${H}`}>
      <defs>
        <radialGradient id="hi" cx="0.34" cy="0.28" r="0.5"><stop offset="0" stopColor="#fff" stopOpacity="0.85" /><stop offset="0.25" stopColor="#fff" stopOpacity="0.3" /><stop offset="1" stopColor="#fff" stopOpacity="0" /></radialGradient>
        <radialGradient id="sh" cx="0.4" cy="0.35" r="0.68"><stop offset="0.35" stopColor="#000" stopOpacity="0" /><stop offset="1" stopColor="#0a0620" stopOpacity="0.55" /></radialGradient>
        <radialGradient id="sd"><stop offset="0" stopColor="#05030f" stopOpacity="0.55" /><stop offset="0.6" stopColor="#05030f" stopOpacity="0.22" /><stop offset="1" stopColor="#05030f" stopOpacity="0" /></radialGradient>
      </defs>
      {children}
    </svg>
  </AbsoluteFill>
);
const Full: React.FC<{f: string; o?: number}> = ({f, o}) => <rect width={W} height={H} fill={f} opacity={o} />;

const BT = (() => { const r = mulberry32(5), o: number[][] = []; for (let n = 0; n < 5000 && o.length < 190; n++) { const R = n < 300 ? 62 + r() * 34 : n < 1500 ? 40 + r() * 20 : 20 + r() * 16, x = r() * (W + 80) - 40, y = r() * (H + 80) - 40; if (o.every(([a, b, q]) => Math.hypot(a - x, b - y) > q + R + 5)) o.push([x, y, R, Math.floor(r() * 7), Math.floor(r() * 4), r()]); } return o; })();
export const X0493ButtonField: React.FC = () => {
  const t = useT(), C = ['#c92f3e', '#2f8a66', '#f6ead2', '#e0a93a', '#7a1828', '#8fc4a8', '#ffffff'];
  return (
    <Svg bg="#d8c9b0">
      <defs><pattern id="ln" width={12} height={12} patternUnits="userSpaceOnUse"><rect width={12} height={12} fill="#d3c3a8" /><path d="M0 3H12M0 9H12" stroke="#f2e6d0" strokeWidth={3} opacity={0.6} /><path d="M3 0V12M9 0V12" stroke="#a8947a" strokeWidth={2.4} opacity={0.4} /></pattern></defs><Full f="url(#ln)" />
      {BT.map(([x, y, R, ci, k, p], i) => { const d = Math.hypot(x - 960, y - 540) / 1100, q = mod(t * 2 - d * 0.7 - p * 0.06), j = Math.sin(Math.PI * clamp(q / 0.3)), a = p * 360 + 180 * ss(0, 0.3, q) + Math.floor(t * 2 - d * 0.7 - p * 0.06) * 180, c = C[ci], s = 1 + j * 0.14, dk = mix(c, '#1a0c10', 0.45), lt = mix(c, '#ffffff', 0.45); return <g key={i} transform={`translate(${f1(x)} ${f1(y - j * 15)})`}><circle cx={f1(4 + j * 10)} cy={f1(7 + j * 22)} r={f1(R * 1.02)} fill="#3a2818" opacity={0.3} /><g transform={`scale(${f1(s)})`}><circle r={f1(R)} fill={dk} /><circle cx={-R * 0.02} cy={-R * 0.035} r={f1(R * 0.965)} fill={c} /><g transform={`rotate(${f1(a)})`}>{k === 0 && ar(24, (m) => <circle key={m} cx={f1(Math.cos(m * TAU / 24) * R * 0.84)} cy={f1(Math.sin(m * TAU / 24) * R * 0.84)} r={f1(R * 0.045)} fill={dk} opacity={0.6} />)}{k === 1 && <path d={star(0, 0, R * 0.9, 12, 0.86)} fill={lt} opacity={0.5} />}{k === 2 && ar(6, (m) => <path key={m} d={`M0 ${f1(-R * 0.58)}C${f1(R * 0.2)} ${f1(-R * 0.7)} ${f1(R * 0.14)} ${f1(-R * 0.9)} 0 ${f1(-R * 0.9)}C${f1(-R * 0.14)} ${f1(-R * 0.9)} ${f1(-R * 0.2)} ${f1(-R * 0.7)} 0 ${f1(-R * 0.58)}Z`} fill={lt} transform={`rotate(${m * 60})`} opacity={0.8} />)}<circle r={f1(R * 0.56)} fill={dk} opacity={0.45} /><circle r={f1(R * 0.52)} fill={mix(c, '#000000', 0.08)} />{(i % 3 ? [[-1, -1], [1, -1], [-1, 1], [1, 1]] : [[-1.1, 0], [1.1, 0]]).map(([u, v], m) => <circle key={m} cx={f1(u * R * 0.19)} cy={f1(v * R * 0.19)} r={f1(R * 0.095)} fill="#2a1a14" />)}{i % 2 === 0 && <path d={i % 3 ? `M${f1(-R * 0.19)} ${f1(-R * 0.19)}L${f1(R * 0.19)} ${f1(R * 0.19)}M${f1(R * 0.19)} ${f1(-R * 0.19)}L${f1(-R * 0.19)} ${f1(R * 0.19)}` : `M${f1(-R * 0.21)} 0H${f1(R * 0.21)}`} stroke={C[(ci + 2) % 7]} strokeWidth={f1(R * 0.09)} strokeLinecap="round" />}</g><path d={`M${f1(-R * 0.72)} ${f1(-R * 0.34)}A${f1(R * 0.8)} ${f1(R * 0.8)} 0 0 1 ${f1(-R * 0.1)} ${f1(-R * 0.79)}`} stroke="#fff" strokeWidth={f1(R * 0.085)} strokeLinecap="round" fill="none" opacity={0.65} /></g></g>; })}
    </Svg>
  );
};
