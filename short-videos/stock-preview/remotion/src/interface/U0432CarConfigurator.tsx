// @ts-nocheck
import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, W, useT} from '../lib';

const cl = (x: number, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const ss = (a: number, b: number, x: number) => { const k = cl((x - a) / (b - a)); return k * k * (3 - 2 * k); };
const mx = (a: number, b: number, k: number) => a + (b - a) * k;
const A = <T,>(n: number, f: (i: number) => T) => Array.from({length: n}, (_, i) => f(i));
const hx = (c: string) => [1, 3, 5].map((i) => parseInt(c.slice(i, i + 2), 16));
const col = (a: string, b: string, k: number) => { const p = hx(a), q = hx(b); return `rgb(${p.map((v, i) => Math.round(v + (q[i] - v) * k)).join()})`; };
const pts = (p: number[][], z = true) => 'M' + p.map((q) => q.map((v) => v.toFixed(1)).join(' ')).join('L') + (z ? 'Z' : '');
const RG: any = ({id, c, ...r}: any) => <radialGradient id={id} {...r}>{c.split(',').map((s: string, i: number, a: string[]) => <stop key={i} offset={i / (a.length - 1)} stopColor={s} />)}</radialGradient>;

const PR = [[-2.15, 0.35], [-2.2, 0.75], [-2.05, 0.98], [-1.35, 1.06], [-0.75, 1.46], [0.25, 1.5], [1.0, 1.1], [1.9, 0.92], [2.2, 0.7], [2.2, 0.35]];
const wy = (z) => z > 1.08 ? 0.92 - (z - 1.08) * 0.62 : 0.92;

/** kereta jaring berputar di bilik pamer | kereta berputar, warna panel bertukar | pentas pamer | tiga suku | jaring 3D | sian, hitam | atas */
export const U0432CarConfigurator: React.FC = () => {
  const t = useT();
  const a = TAU * t, ca = Math.cos(a), sa = Math.sin(a), F = 1500;
  const p = (x, y, z) => { const X = x * ca - y * sa, Y = x * sa + y * ca, d = 7.4 - Y; return [1000 + X * F / d, 660 - (z - 0.5) * F / d + Y * 46 + (Y > 0 ? 0 : 0) - 6, d]; };
  const C = ['#38e1ff', '#ff5d8f', '#ffc44d', '#7dff9a'], q = t * 4, n = Math.floor(q + 1e-6) % 4, cc = col(C[n], C[(n + 1) % 4], ss(0.75, 1, q - Math.floor(q + 1e-6)));
  const side = (s, k) => PR.map(([x, z]) => p(x * k, s * wy(z), z));
  const wh = (x, s, r) => A(25, (i) => p(x + r * Math.cos(i * TAU / 24), s * 0.95, 0.36 + r * Math.sin(i * TAU / 24)));
  const ln = (u, o = 1, w = 2.5, c = cc) => <path d={pts(u.map((v) => v.slice(0, 2)), false)} fill="none" stroke={c} strokeWidth={w} opacity={o} strokeLinejoin="round" />;
  return (
    <AbsoluteFill style={{background: '#03070f'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{position: 'absolute'}}>
        <defs><RG id="bg" cx="0.5" cy="0.6" r="0.7" c="#10284a,#07101f,#03070f" /><RG id="gl" c={`${C[0]}55,${C[0]}00`} /></defs>
        <rect width={W} height={H} fill="url(#bg)" />
        {[1, 1.35, 1.75].map((k, i) => <path key={k} d={pts(A(73, (j) => { const b = j * TAU / 72, d = 7.4 - 2.5 * k * Math.sin(b); return [1000 + 2.5 * k * Math.cos(b) * F / d, 660 + 0.5 * F / d + 2.5 * k * Math.sin(b) * 46 - 6]; }))} fill={i ? 'none' : '#0b1a33'} stroke={cc} strokeWidth={i ? 2 : 4} opacity={i ? 0.3 : 0.9} strokeDasharray={i ? '6 16' : undefined} />)}
        {A(36, (i) => { const u = p(2.5 * Math.cos(i * TAU / 36), 2.5 * Math.sin(i * TAU / 36), 0), v = p(2.3 * Math.cos(i * TAU / 36), 2.3 * Math.sin(i * TAU / 36), 0); return <path key={i} d={pts([u.slice(0, 2), v.slice(0, 2)], false)} stroke={cc} strokeWidth={3} opacity={0.5} />; })}
        {[-1, 1].map((s) => <path key={s} d={pts(side(s, 1).map((v) => v.slice(0, 2)))} fill={cc} opacity={0.07} />)}<path d={pts([...PR.slice(4, 6).map(([x, z]) => p(x, wy(z), z).slice(0, 2)), ...PR.slice(4, 6).reverse().map(([x, z]) => p(x, -wy(z), z).slice(0, 2))])} fill={cc} opacity={0.12} />
        {A(7, (i) => { const k = -1 + i / 3; return <g key={i}>{ln(PR.map(([x, z]) => p(x, k * wy(z), z)), i === 0 || i === 6 ? 1 : 0.28, i === 0 || i === 6 ? 4 : 2)}</g>; })}
        {A(19, (i) => { const f = i / 2, j = Math.min(8, Math.floor(f)), u = f - j, x = mx(PR[j][0], PR[j + 1][0], u), z = mx(PR[j][1], PR[j + 1][1], u); return <g key={i}>{ln([p(x, -wy(z), z), p(x, wy(z), z)], i % 2 ? 0.25 : 0.7, 2)}</g>; })}
        {[-1, 1].sort((u, v) => p(0, v, 0)[2] - p(0, u, 0)[2]).map((s) => <g key={s}>{ln([p(-2.15, s * 0.92, 0.35), p(-1.75, s * 0.92, 0.35)], 1, 4)}{ln([p(-0.95, s * 0.92, 0.3), p(0.95, s * 0.92, 0.3)], 1, 4)}{ln([p(1.75, s * 0.92, 0.35), p(2.2, s * 0.92, 0.35)], 1, 4)}{ln([p(-1.2, s * 0.9, 1.08), p(-0.7, s * 0.74, 1.4), p(0.2, s * 0.72, 1.43), p(0.85, s * 0.9, 1.1), p(-1.2, s * 0.9, 1.08)], 0.9, 3)}{ln([p(-0.2, s * 0.72, 1.43), p(-0.2, s * 0.92, 1.08), p(-0.2, s * 0.92, 0.3)], 0.6)}{ln([p(-2.1, s * 0.92, 0.78), p(2.1, s * 0.92, 0.74)], 0.5)}
          {[-1.35, 1.35].map((x) => <g key={x}><path d={pts(wh(x, s, 0.38).map((v) => v.slice(0, 2)))} fill="#050c18" stroke={cc} strokeWidth={5} />{ln(wh(x, s, 0.25), 0.8)}{A(5, (i) => <g key={i}>{ln([p(x, s * 0.95, 0.36), p(x + 0.25 * Math.cos(i * TAU / 5), s * 0.95, 0.36 + 0.25 * Math.sin(i * TAU / 5))], 0.9, 3)}</g>)}</g>)}</g>)}
        {C.map((c, i) => <g key={c} transform={`translate(${835 + i * 110} 985)`}><circle r={30} fill={c} /><circle r={42} fill="none" stroke="#fff" strokeWidth={5} opacity={cl(1 - Math.abs(((q + 0.12 - i + 2 + 4) % 4) - 2.1) * 2 + 0.6)} /></g>)}
      </svg>
    </AbsoluteFill>
  );
};
