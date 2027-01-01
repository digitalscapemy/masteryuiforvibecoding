import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, useT, W} from '../lib';

/** bas modular berpisah dan bercantum di simpang | modul pisah */
const mod = (x: number, m = 1) => ((x % m) + m) % m;
const ss = (a: number, b: number, x: number) => { const k = Math.min(1, Math.max(0, (x - a) / (b - a))); return k * k * (3 - 2 * k); };
const mix = (a: number, b: number, k: number) => a + (b - a) * k;
const N = (n: number) => Array.from({length: n}, (_, i) => i);
const pl = (p: number[][], z = true) => 'M' + p.map((a) => `${a[0].toFixed(1)} ${a[1].toFixed(1)}`).join('L') + (z ? 'Z' : '');

const S0: React.FC = () => {
  const t = useT();
const Y = (x: number, b: number) => 540 + b * 250 * (ss(1000, 1560, x) + ss(920, 360, x) * 0), PO = N(3);
const pos = (u: number, b: number) => { const x = -300 + u * 2560; return [x, 540 + b * 255 * ss(960, 1500, x)]; }, road = (b: number) => pl(N(61).map((i) => pos(i / 60, b)), false);
return <>
  <rect width={W} height={H} fill="#ffd21f" />{N(28).flatMap((j) => N(50).map((i) => { const x = i * 40 + (j % 2) * 20, y = j * 40, d = Math.min(...[-1, 0, 1].map((b) => Math.abs(y - (540 + b * 255 * ss(960, 1500, x))))), r = Math.max(0, 15 - Math.max(0, d - 90) * 0.085) * (0.86 + 0.14 * Math.cos(TAU * (t * 2 - x / 700))); return r > 1.5 && d > 84 ? <circle key={`${i}${j}`} cx={x} cy={y} r={r} fill="#1b1b1b" opacity={0.9} /> : null; }))}
  {[-1, 1, 0].map((b) => <path key={b} d={road(b)} stroke="#ffd21f" strokeWidth={196} fill="none" />)}{[-1, 1, 0].map((b) => <path key={b} d={road(b)} stroke="#1b1b1b" strokeWidth={170} fill="none" />)}{[-1, 1, 0].map((b) => <path key={b} d={road(b)} stroke="#3a3a3a" strokeWidth={150} fill="none" />)}{[-1, 0, 1].map((b) => <path key={b} d={road(b)} stroke="#ffd21f" strokeWidth={8} fill="none" strokeDasharray="40 34" />)}
  {N(3).flatMap((g) => PO.map((b) => { const B = b - 1, u0 = mod(t + g / 3), x0 = -300 + u0 * 2560, gap = mix(146, 176, ss(900, 1300, x0)), u = u0 - (b * gap) / 2560 + 0.06, p = pos(u, B), q = pos(u + 0.004, B), a = Math.atan2(q[1] - p[1], q[0] - p[0]) * 180 / Math.PI, j = 1 - ss(960, 1060, p[0]); return <g key={`${g}${b}`} transform={`translate(${p[0]} ${p[1]}) rotate(${a})`}><rect x={-60} y={-46} width={136} height={104} rx={26} fill="#000" opacity={0.4} transform="translate(8 10)" />{b < 2 && <rect x={-100} y={-24} width={50} height={48} fill="#8a8a8a" opacity={j} />}<rect x={-68} y={-52} width={136} height={104} rx={28} fill="#fff" stroke="#1b1b1b" strokeWidth={8} /><rect x={-40} y={-36} width={80} height={72} rx={18} fill={['#ff5a3c', '#35b6e8', '#ffd21f'][(b + g) % 3]} stroke="#1b1b1b" strokeWidth={6} /><path d="M48 -30Q58 0 48 30" stroke="#1b1b1b" strokeWidth={9} fill="none" strokeLinecap="round" />{N(4).map((i) => <circle key={i} cx={-18 + (i % 2) * 36} cy={-16 + Math.floor(i / 2) * 32} r={7} fill="#fff" />)}</g>; }))}
</>;
};

export const Z0699ModularBusSplit: React.FC = () => {
  
  return <AbsoluteFill><svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{position: 'absolute', inset: 0}}><S0 /></svg></AbsoluteFill>;
};
