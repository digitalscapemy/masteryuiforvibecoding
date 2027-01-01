// @ts-nocheck
import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, useT, W, wave} from '../lib';

const cl = (x: number, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const ss = (a: number, b: number, x: number) => { const k = cl((x - a) / (b - a)); return k * k * (3 - 2 * k); };
const lp = (a: number, b: number, k: number) => a + (b - a) * k;
const fr = (x: number) => ((x % 1) + 1) % 1;
const rg = <T,>(n: number, f: (i: number) => T): T[] => Array.from({length: n}, (_, i) => f(i));
const LG: React.FC<{id: string; s: any[][]; h?: boolean; u?: number[]}> = ({id, s, h, u}) => <linearGradient id={id} {...(u ? {gradientUnits: 'userSpaceOnUse', x1: u[0], y1: u[1], x2: u[2], y2: u[3]} : {x1: 0, y1: 0, x2: h ? 1 : 0, y2: h ? 0 : 1})}>{s.map((q, i) => <stop key={i} offset={q[0]} stopColor={q[1]} stopOpacity={q[2] ?? 1} />)}</linearGradient>;
/** Lengkung licin melalui titik (Catmull-Rom). */
const sm = (P: number[][], z = false) => { const n = P.length, g = (i: number) => (z ? P[(i + n) % n] : P[Math.max(0, Math.min(n - 1, i))]); let d = `M${P[0][0].toFixed(1)} ${P[0][1].toFixed(1)}`; for (let i = 0; i < (z ? n : n - 1); i++) { const a = g(i - 1), b = g(i), c = g(i + 1), e = g(i + 2); d += `C${(b[0] + (c[0] - a[0]) / 6).toFixed(1)} ${(b[1] + (c[1] - a[1]) / 6).toFixed(1)} ${(c[0] - (e[0] - b[0]) / 6).toFixed(1)} ${(c[1] - (e[1] - b[1]) / 6).toFixed(1)} ${c[0].toFixed(1)} ${c[1].toFixed(1)}`; } return d + (z ? 'Z' : ''); };
const U = 400, V = 270, O = [610, 600];
/** panel kaca antara muka bertindih terpisah: lapisan naik dan rapat. */
export const Z0908StackedPanels: React.FC = () => {
  const t = useT();
  const e = 0.5 - 0.5 * Math.cos(TAU * t), gp = lp(54, 146, ss(0.05, 0.95, e));
  const Pn = ({k, ch, f}) => { const y = O[1] + 150 - k * gp + 7 * wave(t, 2, k * 0.2); return <g transform={`matrix(0.72 0.415 -0.72 0.415 ${O[0]} ${y})`}><rect x={-U + 16} y={-V + 16} width={2 * U} height={2 * V} rx={34} fill="#2b4c9a" opacity={0.12} /><rect x={-U} y={-V} width={2 * U} height={2 * V} rx={34} fill={f} stroke="#fff" strokeWidth={5} /><path d={`M${-U + 34} ${V}H${U - 34}Q${U} ${V} ${U} ${V - 34}V${-V + 34}`} stroke="#8fb0f5" strokeWidth={7} fill="none" opacity={0.7} transform="translate(5 5)" />{ch}</g>; };
  return (
    <AbsoluteFill>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs><LG id="bg" u={[0, 0, W, H]} s={[[0, '#f3f7ff'], [1, '#c6d8fb']]} /><LG id="p0" s={[[0, '#dfe9ff', 0.95], [1, '#bcd0fb', 0.95]]} /><LG id="p1" s={[[0, '#ffffff', 0.72], [1, '#cfe0ff', 0.6]]} /><LG id="p2" s={[[0, '#eef4ff', 0.66], [1, '#a9c6ff', 0.55]]} /><LG id="p3" s={[[0, '#ffffff', 0.6], [1, '#d9e6ff', 0.5]]} /></defs>
        <rect width={W} height={H} fill="url(#bg)" />{rg(5, (i) => <circle key={i} cx={610} cy={560} r={300 + i * 110} fill="none" stroke="#fff" strokeWidth={4} opacity={0.45} />)}<ellipse cx={610} cy={960} rx={520} ry={80} fill="#5b7fd0" opacity={0.2} />
        <Pn k={0} f="url(#p0)" ch={<g>{rg(6, (i) => rg(4, (j) => <rect key={`${i}${j}`} x={-350 + i * 120} y={-222 + j * 116} width={96} height={92} rx={16} fill={(i * 3 + j) % 5 === 0 ? '#3f7bff' : '#9dbcf9'} opacity={0.35 + 0.35 * (0.5 + 0.5 * wave(t, 2, (i + j) * 0.12))} />))}</g>} />
        {[[-1, -1], [1, -1], [1, 1], [-1, 1]].map(([a, b], i) => { const x = O[0] + (a * (U - 30) - b * (V - 30)) * 0.72, y = O[1] + 150 + (a * (U - 30) + b * (V - 30)) * 0.415; return <path key={i} d={`M${x} ${y}V${y - 3 * gp}`} stroke="#3f7bff" strokeWidth={4} strokeDasharray="4 12" strokeLinecap="round" strokeDashoffset={t * 160} opacity={0.6} />; })}
        <Pn k={1} f="url(#p1)" ch={<g><rect x={-350} y={-220} width={200} height={440} rx={22} fill="#3f7bff" opacity={0.16} />{rg(5, (i) => <g key={i}><circle cx={-310} cy={-170 + i * 84} r={18} fill="#3f7bff" opacity={i === Math.floor(fr(t * 1) * 5) ? 1 : 0.35} /><rect x={-276} y={-180 + i * 84} width={96} height={20} rx={10} fill="#3f7bff" opacity={0.3} /></g>)}{rg(3, (i) => <rect key={i} x={-120 + i * 160} y={-220} width={140} height={110} rx={18} fill={['#ff9a5c', '#5fd0b8', '#8f7bff'][i]} opacity={0.75} />)}<rect x={-120} y={-80} width={460} height={300} rx={22} fill="#fff" opacity={0.6} /></g>} />
        <Pn k={2} f="url(#p2)" ch={<g>{rg(9, (i) => { const h = 70 + 200 * (0.5 + 0.5 * wave(t, 1, i * 0.13)); return <rect key={i} x={-100 + i * 48} y={200 - h} width={30} height={h} rx={10} fill={i % 3 === 1 ? '#ff9a5c' : '#3f7bff'} opacity={0.85} />; })}<circle cx={-240} cy={-60} r={92} fill="none" stroke="#fff" strokeWidth={34} opacity={0.7} /><circle cx={-240} cy={-60} r={92} fill="none" stroke="#5fd0b8" strokeWidth={34} strokeDasharray={`${578 * (0.55 + 0.25 * wave(t, 1))} 600`} strokeLinecap="round" transform="rotate(-90 -240 -60)" />{rg(3, (i) => <rect key={i} x={-340} y={90 + i * 44} width={200 - i * 40} height={20} rx={10} fill="#fff" opacity={0.85} />)}</g>} />
        <Pn k={3} f="url(#p3)" ch={<g><rect x={-350} y={-226} width={700} height={64} rx={32} fill="#3f7bff" opacity={0.85} /><circle cx={-312} cy={-194} r={16} fill="#fff" /><path d={sm(rg(9, (i) => [-340 + i * 85, 40 + 100 * wave(t, 1, i * 0.17) * (0.4 + i * 0.07)]))} stroke="#3f7bff" strokeWidth={12} fill="none" strokeLinecap="round" /><path d={sm(rg(9, (i) => [-340 + i * 85, 90 + 76 * wave(t, 1, i * 0.21 + 0.4)]))} stroke="#ff9a5c" strokeWidth={9} fill="none" strokeLinecap="round" opacity={0.9} />{rg(3, (i) => <rect key={i} x={60 + i * 96} y={180} width={74} height={40} rx={20} fill={i === 1 ? '#3f7bff' : '#fff'} opacity={0.9} />)}<g transform={`translate(${-60 + 190 * wave(t, 1)} ${10 + 70 * wave(t, 2)})`}><path d="M0 0L16 62L32 40L58 36Z" fill="#14275c" stroke="#fff" strokeWidth={6} strokeLinejoin="round" /></g></g>} />
      </svg>
    </AbsoluteFill>
  );
};
