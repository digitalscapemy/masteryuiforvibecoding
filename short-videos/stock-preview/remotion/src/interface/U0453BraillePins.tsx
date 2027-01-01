// @ts-nocheck
import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, W, useT} from '../lib';

const cl = (x: number, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const ss = (a: number, b: number, x: number) => { const k = cl((x - a) / (b - a)); return k * k * (3 - 2 * k); };
const A = <T,>(n: number, f: (i: number) => T) => Array.from({length: n}, (_, i) => f(i));
const pts = (p: number[][], z = true) => 'M' + p.map((q) => q.map((v) => v.toFixed(1)).join(' ')).join('L') + (z ? 'Z' : '');
const LG: any = ({id, c, h, d}: any) => <linearGradient id={id} x1="0" y1="0" x2={h || d ? 1 : 0} y2={h ? 0 : 1}>{c.split(',').map((s: string, i: number, a: string[]) => <stop key={i} offset={i / (a.length - 1)} stopColor={s} />)}</linearGradient>;
const RG: any = ({id, c, ...r}: any) => <radialGradient id={id} {...r}>{c.split(',').map((s: string, i: number, a: string[]) => <stop key={i} offset={i / (a.length - 1)} stopColor={s} />)}</radialGradient>;

/** paparan pin sentuh bergerak | pin timbul tenggelam bergelombang | makro alat | condong | render licin | perak, hitam | atas */
export const U0453BraillePins: React.FC = () => {
  const t = useT();
  const NX = 26, NY = 15, a = 0.62, P = (i, j) => { const k = 1 + j * 0.055; return [960 + (i - (NX - 1) / 2) * 62 * k, 330 + j * 36 * k + j * 2, k]; };
  const hh = (i, j) => { const u = Math.sin(TAU * (i / 13 - t + 0.12 * Math.sin(j * 0.7))), v = Math.sin(TAU * (j / 10 + t)) * Math.cos(i * 0.31); return 6 + 44 * ss(-0.5, 1.4, u + v * 0.8); };
  return (
    <AbsoluteFill style={{background: '#0c0d11'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{position: 'absolute'}}>
        <defs><LG id="bg" c="#17191f,#0c0d11" /><LG id="p" h c="#4e5564,#e9eef8,#9aa3b6,#3b404c" /><RG id="c" cx="0.4" cy="0.3" r="0.8" c="#ffffff,#c4ccdc,#6c7486" /><LG id="pl" c="#22252e,#31353f,#1b1d24" /></defs>
        <rect width={W} height={H} fill="url(#bg)" /><path d={pts([[90, 290], [1830, 290], [2260, 1120], [-340, 1120]])} fill="url(#pl)" /><path d="M90 290H1830" stroke="#59606f" strokeWidth={4} />
        {A(NY, (j) => <g key={j}>{A(NX, (i) => { const [x, y, k] = P(i, j), h = hh(i, j) * k, r = 17 * k, q = cl((hh(i, j) - 6) / 44); return x < -40 || x > 1960 ? null : <g key={i}><ellipse cx={x} cy={y} rx={r + 5} ry={(r + 5) * a} fill="#08090c" /><path d={`M${x - r} ${y - h}V${y}A${r} ${r * a} 0 0 0 ${x + r} ${y}V${y - h}Z`} fill="url(#p)" /><ellipse cx={x} cy={y - h} rx={r} ry={r * a} fill="url(#c)" /><ellipse cx={x} cy={y - h} rx={r} ry={r * a} fill="#ffb454" opacity={0.75 * q * q} /></g>; })}</g>)}
      </svg>
    </AbsoluteFill>
  );
};
