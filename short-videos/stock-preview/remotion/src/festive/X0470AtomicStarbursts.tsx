import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, useT, W, wave} from '../lib';

const ar = (n: number, fn: (i: number) => any): any[] => Array.from({length: n}, (_, i) => fn(i));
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

export const X0470AtomicStarbursts: React.FC = () => {
  const t = useT(), C = ['#1f8a8a', '#e2642e', '#e6a92e', '#8a3a2e', '#2f5f6e'];
  return (
    <Svg bg="#f6ecd6">
      <g transform={`translate(${f1(-t * 960)} ${f1(-t * 720)})`}>{ar(7, (j) => ar(8, (i) => { const J = j % 1, h = ((i % 2) * 2 + (j % 2)) % 4, x = i * 480 + (j % 2) * 240, y = j * 360, c = C[(i * 0 + h) % 5]; return <g key={j + '-' + i}><path d={`M${x} ${y - 180}C${x + 50} ${y - 50} ${x + 90} ${y - 40} ${x + 240} ${y}C${x + 90} ${y + 40} ${x + 50} ${y + 50} ${x} ${y + 180}C${x - 50} ${y + 50} ${x - 90} ${y + 40} ${x - 240} ${y}C${x - 90} ${y - 40} ${x - 50} ${y - 50} ${x} ${y - 180}Z`} fill={j % 2 ? '#efdfbe' : '#f0e2c2'} opacity={0.8 + J * 0} />
        {h < 2 || true ? <g transform={`translate(${x} ${y}) rotate(${f1((j % 2 ? -1 : 1) * t * 90)})`}>{ar(16, (q) => { const a = (q / 16) * TAU, l = (q % 4 === 0 ? 132 : q % 2 ? 66 : 96) * (0.86 + 0.14 * wave(t, 2, h * 0.25)); return <g key={q}><path d={`M${f1(Math.cos(a) * 24)} ${f1(Math.sin(a) * 24)}L${f1(Math.cos(a) * l)} ${f1(Math.sin(a) * l)}`} stroke={q % 4 === 0 ? c : '#3a2c26'} strokeWidth={q % 4 === 0 ? 7 : 3.4} strokeLinecap="round" /><circle cx={f1(Math.cos(a) * l)} cy={f1(Math.sin(a) * l)} r={q % 4 === 0 ? 13 : q % 2 ? 5 : 8} fill={q % 4 === 0 ? c : q % 2 ? '#3a2c26' : C[(h + 2) % 5]} /></g>; })}<path d={star(0, 0, 40, 4, 0.5)} fill={C[(h + 1) % 5]} /><circle r={11} fill="#f6ecd6" /></g> : null}
        {[[240, 0]].map(([a], q) => { const k = wave(t, 2, h * 0.25 + 0.4); return <g key={q} transform={`translate(${x + a} ${y})`}><path d={star(0, 0, 50 + 12 * k, 4, 0.16)} fill={C[(h + 3) % 5]} /><path d={star(0, 0, 26 + 9 * k, 4, 0.22, -45)} fill="#3a2c26" /><circle r={7} fill="#f6ecd6" /></g>; })}
        {[[-122, -96, 0], [122, 96, 1], [122, -96, 2], [-122, 96, 3]].map(([a, b, q]) => <g key={q} transform={`translate(${x + a} ${y + b}) rotate(${f1(q * 45 + wave(t, 1, q * 0.25) * 22)})`}>{q % 2 ? <path d="M0 -20C12 -6 12 6 0 20C-12 6 -12 -6 0 -20Z" fill={C[(h + q) % 5]} /> : <g><circle r={10} fill="none" stroke={C[(h + q + 1) % 5]} strokeWidth={5} /><circle r={3.4} fill="#3a2c26" /></g>}</g>)}</g>; }))}</g>
    </Svg>
  );
};
