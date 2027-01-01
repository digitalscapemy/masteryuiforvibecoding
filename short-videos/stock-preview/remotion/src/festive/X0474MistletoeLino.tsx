import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

const mod = (v: number, m = 1) => ((v % m) + m) % m;
const rng = (seed: number, n: number, fn: (r: () => number, i: number) => any): any[] => { const r = mulberry32(seed); return Array.from({length: n}, (_, i) => fn(r, i)); };
const ar = (n: number, fn: (i: number) => any): any[] => Array.from({length: n}, (_, i) => fn(i));
const f1 = (n: number) => Math.round(n * 100) / 100;
/** Hablur salji enam lengan (garis). */
const flake = (x: number, y: number, r: number, a = 0) => ar(6, (i) => { const q = a + (i * TAU) / 6, c = Math.cos(q), s = Math.sin(q), P = (u: number, v: number) => `${f1(x + (c * u - s * v) * r)} ${f1(y + (s * u + c * v) * r)}`; return `M${P(0, 0)}L${P(1, 0)}M${P(0.45, 0)}L${P(0.68, 0.2)}M${P(0.45, 0)}L${P(0.68, -0.2)}M${P(0.7, 0)}L${P(0.88, 0.15)}M${P(0.7, 0)}L${P(0.88, -0.15)}`; }).join('');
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

export const X0474MistletoeLino: React.FC = () => {
  const t = useT(), G1 = '#1f5a45', G2 = '#2f7a5a';
  const lf = (l: number, k: number) => <g><path d={`M0 0C${l * 0.16} ${-l * 0.2} ${l * 0.62} ${-l * 0.26} ${l * 0.94} ${-l * 0.1}C${l * 1.04} ${-l * 0.02} ${l * 1.02} ${l * 0.1} ${l * 0.9} ${l * 0.12}C${l * 0.56} ${l * 0.2} ${l * 0.2} ${l * 0.16} 0 0Z`} fill={k % 2 ? G1 : G2} /><path d={`M${l * 0.08} 0Q${l * 0.5} ${-l * 0.05} ${l * 0.92} ${l * 0.01}`} stroke="#f6ecd4" strokeWidth={5} fill="none" strokeLinecap="round" />{ar(9, (i) => <path key={i} d={`M${f1(l * (0.18 + i * 0.08))} ${f1(-l * 0.04)}l${f1(l * 0.07)} ${f1(-l * 0.07 - (i % 2) * 4)}M${f1(l * (0.2 + i * 0.08))} ${f1(l * 0.02)}l${f1(l * 0.06)} ${f1(l * 0.055 + (i % 2) * 4)}`} stroke="#f6ecd4" strokeWidth={3.4} strokeLinecap="round" />)}</g>;
  const node = (x: number, y: number, a: number, l: number, d: number, k: number): React.ReactNode => { const r = a + wave(t, 1, d * 0.13 + k * 0.07) * (3 + d * 2.4); return <g key={k + '-' + d} transform={`translate(${f1(x)} ${f1(y)}) rotate(${f1(r)})`}><path d={`M0 0Q${l * 0.5} 9 ${l} 0`} stroke={G1} strokeWidth={17 - d * 3.4} fill="none" strokeLinecap="round" /><path d={`M6 -3Q${l * 0.5} 4 ${l - 8} -3`} stroke="#f6ecd4" strokeWidth={3} strokeDasharray="15 10" fill="none" />{d < 3 ? [node(l, 0, -34, l * 0.82, d + 1, k * 2 + 1), node(l, 0, 32, l * 0.8, d + 1, k * 2 + 2)] : [<g key="a" transform={`translate(${l} 0) rotate(-36)`}>{lf(132, k)}</g>, <g key="b" transform={`translate(${l} 0) rotate(30)`}>{lf(140, k + 1)}</g>]}{d > 0 && [[-2, -19], [18, 15], [-20, 16]].slice(0, 2 + (k % 2)).map(([u, v], i) => <g key={i}><circle cx={l + u} cy={v} r={19} fill={G1} /><circle cx={l + u} cy={v} r={15.5} fill="#fffdf4" /><path d={`M${l + u - 6} ${v + 8}a10 10 0 0 0 14 -5`} stroke="#a9b89a" strokeWidth={4} fill="none" strokeLinecap="round" /><circle cx={l + u + 1} cy={v - 1} r={2.6} fill={G1} /></g>)}</g>; };
  return (
    <Svg bg="#f6ecd4">
      <rect width={W} height={H} fill="#f6ecd4" />{rng(3, 90, (r, i) => <path key={i} d={`M${f1(r() * W)} ${f1(r() * H)}l${f1(30 + r() * 120)} ${f1((r() - 0.5) * 16)}`} stroke="#e2cfa4" strokeWidth={f1(2 + r() * 4)} strokeLinecap="round" opacity={0.6} />)}
      <rect x={70} y={70} width={1780} height={940} fill="none" stroke={G1} strokeWidth={9} strokeDasharray="420 7 190 5 610 8" /><circle cx={1300} cy={540} r={440} fill="#e9b9a4" opacity={0.5} />{ar(40, (i) => { const a = (i / 40) * TAU; return <path key={i} d={`M${f1(1300 + Math.cos(a) * 408)} ${f1(540 + Math.sin(a) * 408)}L${f1(1300 + Math.cos(a) * (446 + (i % 3) * 7))} ${f1(540 + Math.sin(a) * (446 + (i % 3) * 7))}`} stroke="#f6ecd4" strokeWidth={6} />; })}
      <path d="M1300 70V170" stroke="#b3282f" strokeWidth={15} /><g transform={`rotate(${f1(wave(t, 1) * 3)} 1300 170)`}>{node(1300, 180, 90, 128, 0, 1)}{node(1300, 190, 142, 116, 1, 9)}{node(1300, 190, 38, 116, 1, 12)}
        <path d="M1300 196C1180 90 1090 130 1120 200C1140 252 1230 240 1300 196C1370 240 1460 252 1480 200C1510 130 1420 90 1300 196Z" fill="#c9303a" /><path d={`M1290 200C1250 270 ${f1(1236 + wave(t, 2) * 9)} 320 ${f1(1196 + wave(t, 2) * 14)} 372L${f1(1240 + wave(t, 2) * 14)} 366L${f1(1262 + wave(t, 2) * 14)} 402C1290 340 1304 270 1306 204ZM1312 200C1350 270 ${f1(1366 + wave(t, 2, 0.1) * 9)} 320 ${f1(1410 + wave(t, 2, 0.1) * 14)} 366L${f1(1366 + wave(t, 2, 0.1) * 14)} 366L${f1(1348 + wave(t, 2, 0.1) * 14)} 404C1316 340 1300 270 1296 204Z`} fill="#c9303a" />{[[1150, 176, 60, 10], [1176, 216, 70, -6], [1450, 176, -60, 10], [1424, 216, -70, -6]].map(([x, y, a, b], i) => <path key={i} d={`M${x} ${y}q${a * 0.5} ${b} ${a} ${b * 0.6}`} stroke="#f6ecd4" strokeWidth={5} fill="none" strokeLinecap="round" />)}<circle cx={1300} cy={198} r={25} fill="#8f1a26" /></g>
      {ar(12, (i) => { const k = mod(t + i / 12), x = 180 + (i * 397) % 640; return <path key={i} d={flake(x + wave(t, 1, i * 0.1) * 16, 110 + k * 860, 15 + (i % 3) * 7, t * TAU / 6)} stroke={i % 2 ? '#c9303a' : G2} strokeWidth={5} strokeLinecap="round" opacity={f1(Math.min(1, k * 8, (1 - k) * 8))} />; })}
    </Svg>
  );
};
