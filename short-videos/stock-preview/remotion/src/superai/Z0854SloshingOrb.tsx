// @ts-nocheck
import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

const fr = (x: number) => ((x % 1) + 1) % 1;
const pl = (P: number[][], z = 1) => 'M' + P.map((p) => `${p[0].toFixed(1)} ${p[1].toFixed(1)}`).join('L') + (z ? 'Z' : '');
const rg = <T,>(n: number, f: (i: number) => T): T[] => Array.from({length: n}, (_, i) => f(i));
const LG: React.FC<{id: string; s: any[][]; h?: boolean; u?: number[]}> = ({id, s, h, u}) => <linearGradient id={id} {...(u ? {gradientUnits: 'userSpaceOnUse', x1: u[0], y1: u[1], x2: u[2], y2: u[3]} : {x1: 0, y1: 0, x2: h ? 1 : 0, y2: h ? 0 : 1})}>{s.map((q, i) => <stop key={i} offset={q[0]} stopColor={q[1]} stopOpacity={q[2] ?? 1} />)}</linearGradient>;
const RG: React.FC<{id: string; s: any[][]; c?: number[]; u?: number[]}> = ({id, s, c = [0.5, 0.5, 0.5], u}) => <radialGradient id={id} {...(u ? {gradientUnits: 'userSpaceOnUse', cx: u[0], cy: u[1], r: u[2]} : {cx: c[0], cy: c[1], r: c[2]})}>{s.map((q, i) => <stop key={i} offset={q[0]} stopColor={q[1]} stopOpacity={q[2] ?? 1} />)}</radialGradient>;
const CX = 660, CY = 500, R = 320, BU = rg(26, (i) => { const r = mulberry32(i + 9); return [(r() - 0.5) * 420, r(), 5 + r() * 15, 1 + Math.floor(r() * 2), r()]; });
/** bola kaca separuh berisi cecair berkocak: cecair condong dan berbuih. */
export const Z0854SloshingOrb: React.FC = () => {
  const t = useT();
  const a = 15 * wave(t, 2), lvl = 26, sf = (am, ph, k) => pl([...rg(41, (i) => { const x = -R - 30 + i * (2 * R + 60) / 40; return [x, lvl + am * Math.sin(x / 74 + ph + TAU * k * t) + 10 * wave(t, 2, 0.25) * Math.cos(x / 190)]; }), [R + 30, R + 40], [-R - 30, R + 40]]);
  return (
    <AbsoluteFill>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs><clipPath id="c"><circle cx={CX} cy={CY} r={R - 10} /></clipPath><RG id="gl" c={[0.36, 0.3, 0.8]} s={[[0, '#fff', 0.5], [0.4, '#fff', 0.1], [0.85, '#fff', 0.04], [1, '#fff', 0.5]]} /><LG id="lq" s={[[0, '#2fc4b8'], [1, '#0a5560']]} /><LG id="ch" h s={[[0, '#6b5a52'], [0.35, '#fff6e6'], [0.6, '#b59a86'], [1, '#4d3b34']]} /></defs>
        <rect width={W} height={H} fill="#f6a13a" />
        {[['#fbe3b0', 0], ['#f8bf5a', 74], ['#ee7b2c', 148], ['#c9452a', 222], ['#7c2a2a', 296]].map(([c, d], i) => <path key={i} d={`M${1120 + d} 1080V${640}A${500 - d * 0} ${500} 0 0 1 ${1620 + d} 140H1960`} fill="none" stroke={c} strokeWidth={76} transform={`translate(0 ${d})`} opacity={0.96} />)}
        {rg(6, (i) => <circle key={i} cx={CX} cy={CY} r={470 - i * 20} fill={['#fbe3b0', '#f8bf5a', '#ee7b2c', '#c9452a', '#7c2a2a', '#fbe3b0'][i]} transform={`translate(${6 * wave(t, 1)} 0)`} />)}
        <path d={`M0 930H1920V1080H0Z`} fill="#7c2a2a" /><path d="M0 930H1920V946H0Z" fill="#a83c30" /><ellipse cx={CX} cy={962} rx={250} ry={22} fill="#3f1214" opacity={0.6} />
        <path d={`M${CX - 130} ${CY + 290}Q${CX} ${CY + 360} ${CX + 130} ${CY + 290}L${CX + 176} 952Q${CX} 984 ${CX - 176} 952Z`} fill="url(#ch)" />
        <circle cx={CX} cy={CY} r={R} fill="#fff8ea" opacity={0.55} />
        <g clipPath="url(#c)"><g transform={`translate(${CX} ${CY}) rotate(${a})`}><path d={sf(20, 1.4, -2)} fill="#8fe6da" opacity={0.75} transform="translate(0 -14)" /><path d={sf(24, 0, 2)} fill="url(#lq)" />{rg(3, (i) => <path key={i} d={sf(14, i, i % 2 ? 2 : -2)} fill="#07404a" opacity={0.2} transform={`translate(0 ${70 + i * 66})`} />)}</g>
          {BU.map(([x, p, z, k, q], i) => { const u = fr(t * k + p), y = CY + 300 - u * (270 - Math.abs(x) * 0.1); return <g key={i} opacity={Math.min(1, u * 8, (1 - u) * 8)}><circle cx={CX + x + 14 * wave(t, 3, q)} cy={y} r={z * (0.5 + 0.5 * u)} fill="#d5fff8" fillOpacity={0.3} stroke="#d5fff8" strokeWidth={3} /></g>; })}</g>
        <circle cx={CX} cy={CY} r={R} fill="url(#gl)" stroke="#fff8ea" strokeWidth={9} /><path d={`M${CX - 240} ${CY - 110}A265 265 0 0 1 ${CX - 70} ${CY - 256}`} stroke="#fff" strokeWidth={26} strokeLinecap="round" fill="none" opacity={0.85} /><circle cx={CX - 10} cy={CY - 268} r={13} fill="#fff" opacity={0.85} /><path d={`M${CX + 264} ${CY + 60}A272 272 0 0 1 ${CX + 130} ${CY + 238}`} stroke="#fff" strokeWidth={9} strokeLinecap="round" fill="none" opacity={0.5} />
      </svg>
    </AbsoluteFill>
  );
};
