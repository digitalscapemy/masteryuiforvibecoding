// @ts-nocheck
import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, useT, W, wave} from '../lib';

const cl = (x: number, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const ss = (a: number, b: number, x: number) => { const k = cl((x - a) / (b - a)); return k * k * (3 - 2 * k); };
const fr = (x: number) => ((x % 1) + 1) % 1;
const rg = <T,>(n: number, f: (i: number) => T): T[] => Array.from({length: n}, (_, i) => f(i));
const LG: React.FC<{id: string; s: any[][]; h?: boolean; u?: number[]}> = ({id, s, h, u}) => <linearGradient id={id} {...(u ? {gradientUnits: 'userSpaceOnUse', x1: u[0], y1: u[1], x2: u[2], y2: u[3]} : {x1: 0, y1: 0, x2: h ? 1 : 0, y2: h ? 0 : 1})}>{s.map((q, i) => <stop key={i} offset={q[0]} stopColor={q[1]} stopOpacity={q[2] ?? 1} />)}</linearGradient>;
const N = 24, X0 = 250, PW = 60, Y0 = 330, PH = 560, IM = [
  <g key="a"><rect width={1440} height={560} fill="#f7c02e" /><circle cx={720} cy={300} r={170} fill="#e8472c" />{Array.from({length: 18}, (_, i) => <path key={i} d="M-16 -200L0 -420L16 -200Z" fill="#fff3d0" transform={`translate(720 300) rotate(${i * 20})`} />)}<path d="M0 560V450Q360 380 720 450T1440 430V560Z" fill="#1f4e8c" /></g>,
  <g key="b"><rect width={1440} height={560} fill="#cfe8f5" />{Array.from({length: 7}, (_, i) => <path key={i} d={`M-120 ${150 + i * 74}${Array.from({length: 8}, () => 'q60 -70 120 0t120 0').join('')}V600H-120Z`} fill={['#8fc7e8', '#5aa5d8', '#2f7fc0', '#1f5f9e', '#174a80', '#103863', '#0b2848'][i]} transform={`translate(${(i % 2) * 60} 0)`} />)}<circle cx={1130} cy={120} r={66} fill="#fff" /></g>,
  <g key="c"><rect width={1440} height={560} fill="#fff6e4" />{Array.from({length: 13}, (_, i) => <path key={i} d={`M${i * 170 - 560} 560L${i * 170} 0H${i * 170 + 85}L${i * 170 - 475} 560Z`} fill={['#e8472c', '#1f4e8c', '#f7c02e'][i % 3]} />)}<circle cx={720} cy={280} r={150} fill="#fff6e4" /><circle cx={720} cy={280} r={104} fill="#1f4e8c" /></g>];
/** panel prisma tiga muka berputar menukar imej: bilah berputar berurutan. */
export const Z0946TrivisionPanel: React.FC = () => {
  const t = useT();
  const u = fr(t + 0.08) * 3, k = Math.floor(u), f = u - k;
  return (
    <AbsoluteFill>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs><LG id="bg" s={[[0, '#f2b98a'], [1, '#f8dcb8']]} />{IM.map((g, i) => <g key={i} id={`m${i}`}>{g}</g>)}{rg(N, (i) => <clipPath key={i} id={`c${i}`}><rect x={i * PW} width={PW} height={PH} /></clipPath>)}<LG id="mt" s={[[0, '#5d6b78'], [1, '#2b343d']]} /></defs>
        <rect width={W} height={H} fill="url(#bg)" /><circle cx={1500} cy={180} r={90} fill="#fff3dc" />{rg(4, (i) => <rect key={i} x={fr(i / 4 + t) * 2400 - 300} y={80 + i * 50} width={260} height={30} rx={15} fill="#fff3dc" opacity={0.75} />)}<path d="M0 1000V880H120V820H240V900H330V840H430V1000ZM1490 1000V850H1600V790H1710V880H1800V830H1920V1000Z" fill="#c9805c" opacity={0.6} /><rect y={990} width={W} height={90} fill="#7a4a3a" />
        {[420, 960, 1500].map((x) => <g key={x}><rect x={x - 20} y={900} width={40} height={110} fill="url(#mt)" /></g>)}<rect x={X0 - 50} y={Y0 - 50} width={N * PW + 100} height={PH + 100} rx={12} fill="#3b2218" opacity={0.3} transform="translate(16 22)" /><rect x={X0 - 50} y={Y0 - 50} width={N * PW + 100} height={PH + 100} rx={12} fill="url(#mt)" /><rect x={X0 - 8} y={Y0 - 8} width={N * PW + 16} height={PH + 16} fill="#12171c" />
        {rg(N, (i) => { const e = ss(0, 1, cl((f - 0.34 - i * 0.0155) / 0.26)), a = e * 120 / 57.2958, F = [0, 1].map((q) => { const th = a - q * TAU / 3, c = Math.cos(th), s = Math.sin(th), h = PW / 2, ap = h / Math.sqrt(3), xl = -h * c + ap * s * 1, xr = h * c + ap * s; return {q, xl, xr, c, s}; }).filter((v) => v.c > 0.01); return <g key={i} transform={`translate(${X0 + i * PW + PW / 2} ${Y0})`}>{F.map(({q, xl, xr, s}) => { const im = (k + q) % 3, sc = (xr - xl) / PW; return <g key={q} transform={`translate(${xl} 0) scale(${sc} 1) translate(${-i * PW} 0)`}><g clipPath={`url(#c${i})`}><use href={`#m${im}`} /><rect x={i * PW} width={PW} height={PH} fill={s > 0 ? '#0a1420' : '#fff'} opacity={Math.abs(s) * (s > 0 ? 0.55 : 0.3)} /></g></g>; })}<path d={`M${-PW / 2} 0V${PH}`} stroke="#12171c" strokeWidth={2} opacity={0.35} /></g>; })}
        <rect x={X0 - 50} y={Y0 - 50} width={N * PW + 100} height={42} rx={10} fill="url(#mt)" /><rect x={X0 - 50} y={Y0 - 50} width={N * PW + 100} height={6} rx={3} fill="#a9b6c2" />{rg(7, (i) => <g key={i} transform={`translate(${X0 + 90 + i * 210} ${Y0 - 50})`}><path d="M0 0V-46Q0 -66 26 -62" stroke="#2b343d" strokeWidth={10} fill="none" /><path d="M14 -76H54L66 -44H6Z" fill="#2b343d" /><path d="M10 -44H62L120 130H-60Z" fill="#fff3c0" opacity={0.1 + 0.03 * wave(t, 2, i / 7)} /></g>)}
      </svg>
    </AbsoluteFill>
  );
};
