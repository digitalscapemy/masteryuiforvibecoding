import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, useT, W, wave} from '../lib';

/** satu gunung disapu bar menukar gaya lukisan | bar sapu */
const mod = (x: number, m = 1) => ((x % m) + m) % m;
const ss = (a: number, b: number, x: number) => { const k = Math.min(1, Math.max(0, (x - a) / (b - a))); return k * k * (3 - 2 * k); };
const mix = (a: number, b: number, k: number) => a + (b - a) * k;
const N = (n: number) => Array.from({length: n}, (_, i) => i);
const pl = (p: number[][], z = true) => 'M' + p.map((a) => `${a[0].toFixed(1)} ${a[1].toFixed(1)}`).join('L') + (z ? 'Z' : '');
const Bg: React.FC<{c: string[]; r?: [number, number, number]; id?: string; a?: number}> = ({c, r, id = 'bg', a = 0}) => (
  <>
    <defs>{r ? <radialGradient id={id} gradientUnits="userSpaceOnUse" cx={r[0]} cy={r[1]} r={r[2]}>{c.map((k, i) => <stop key={i} offset={i / (c.length - 1)} stopColor={k} />)}</radialGradient>
      : <linearGradient id={id} x1={0} y1={0} x2={a} y2={1}>{c.map((k, i) => <stop key={i} offset={i / (c.length - 1)} stopColor={k} />)}</linearGradient>}</defs>
    <rect x={-5} y={-5} width={W + 10} height={H + 10} fill={`url(#${id})`} />
  </>
);

const S0: React.FC = () => {
  const t = useT();
const M1 = [[-10, 700], [260, 430], [420, 560], [700, 250], [930, 520], [1100, 420], [1330, 640], [1600, 380], [1940, 650]], M2 = [[-10, 760], [300, 640], [640, 720], [980, 620], [1330, 730], [1650, 640], [1940, 730]], TRX = N(15).map((i) => [70 + i * 132 + (i * 37) % 50, 850 + (i * 53) % 70, 0.7 + (i % 3) * 0.2]), shp = (p: number[][]) => pl([...p, [1940, 1100], [-10, 1100]]);
const snow = 'M700 250L628 334L664 330L694 366L730 326L772 358L786 352ZM1600 380L1548 446L1582 436L1606 470L1634 436L1660 450Z', S0 = (k: number) => {
  if (k === 0) return <><Bg id="k0" c={['#ffb37a', '#ffd9a0', '#fff0cf']} /><circle cx={1250} cy={300} r={82} fill="#fff8df" /><path d={shp(M1)} fill="#7a6fb0" /><path d={snow} fill="#fff" /><path d={shp(M2)} fill="#4f5a98" /><path d="M-10 860H1940V1100H-10Z" fill="#8fb8dc" />{N(9).map((i) => <path key={i} d={`M${mod(i * 230 + 120 * wave(t, 1, i * 0.1), 1920)} ${890 + i * 20}h120`} stroke="#fff" strokeWidth={6} strokeLinecap="round" opacity={0.7} />)}{TRX.map(([x, y, s], i) => <path key={i} d={`M${x} ${y}l${-46 * s} 0l${28 * s} ${-56 * s}h${-18 * s}l${36 * s} ${-70 * s}l${36 * s} ${70 * s}h${-18 * s}l${28 * s} ${56 * s}Z`} fill="#26396a" />)}</>;
  if (k === 1) return <><rect width={W} height={H} fill="#fbf7ec" /><g stroke="#1f2430" strokeWidth={6} fill="none" strokeLinejoin="round" strokeLinecap="round"><circle cx={1250} cy={300} r={82} />{N(12).map((i) => <path key={i} d="M0 -104V-136" transform={`translate(1250 300) rotate(${i * 30 + t * 90})`} />)}<path d={pl(M1, false)} /><path d={snow} /><path d={N(46).map((i) => `M${300 + i * 34} ${600 + (i * 29) % 60}l-26 60`).join('')} strokeWidth={3} /><path d={shp(M2)} fill="#fbf7ec" /><path d={N(40).map((i) => `M${20 + i * 49} ${780 + (i * 17) % 40}q14 -10 28 0`).join('')} strokeWidth={4} /><path d="M-10 860H1940V1100H-10Z" fill="#fbf7ec" />{N(9).map((i) => <path key={i} d={`M${mod(i * 230 + 120 * wave(t, 1, i * 0.1), 1920)} ${890 + i * 20}q30 -12 60 0t60 0`} strokeWidth={4} />)}{TRX.map(([x, y, s], i) => <path key={i} d={`M${x} ${y + 12}v-14h${-44 * s}l${26 * s} ${-54 * s}h${-16 * s}l${34 * s} ${-70 * s}l${34 * s} ${70 * s}h${-16 * s}l${26 * s} ${54 * s}h${-44 * s}`} fill="#fbf7ec" />)}</g></>;
  if (k === 2) return <><rect width={W} height={H} fill="#1fc4d6" />{N(13).flatMap((j) => N(33).map((i) => <circle key={`${i}${j}`} cx={i * 60 + (j % 2) * 30} cy={j * 48} r={4 + j * 1.2} fill="#ffe23f" />))}<g stroke="#15151c" strokeWidth={11} strokeLinejoin="round"><circle cx={1250} cy={300} r={82} fill="#ff4f7b" /><path d={shp(M1)} fill="#ff7a2f" /><path d={snow} fill="#fff" /><path d={shp(M2)} fill="#a63fe0" /><path d="M-10 860H1940V1100H-10Z" fill="#ffe23f" />{TRX.map(([x, y, s], i) => <path key={i} d={`M${x} ${y}l${-46 * s} 0l${46 * s} ${-130 * s}l${46 * s} ${130 * s}Z`} fill={i % 2 ? '#19d17a' : '#ff4f7b'} />)}</g>{N(9).map((i) => <path key={i} d={`M${mod(i * 230 + 120 * wave(t, 1, i * 0.1), 1920)} ${890 + i * 20}h110`} stroke="#15151c" strokeWidth={9} strokeLinecap="round" />)}</>;
  const Q = 30, yA = (p: number[][], x: number) => { for (let i = 0; i < p.length - 1; i++) if (x <= p[i + 1][0]) return mix(p[i][1], p[i + 1][1], (x - p[i][0]) / (p[i + 1][0] - p[i][0])); return p[p.length - 1][1]; }; return <><rect width={W} height={H} fill="#241b52" />{N(6).map((i) => <rect key={i} y={i * 120} width={W} height={120} fill={['#241b52', '#3a2370', '#5f2f88', '#933f92', '#cf5a8a', '#f2906f'][i]} />)}{N(6).flatMap((a) => N(6).map((b) => Math.hypot(a - 2.5, b - 2.5) < 3.2 ? <rect key={`${a}${b}`} x={1160 + a * Q} y={210 + b * Q} width={Q + 1} height={Q + 1} fill="#ffe9a8" /> : null))}{N(64).map((i) => { const x = i * Q, a = Math.round(yA(M1, x + 15) / Q) * Q, b = Math.round(yA(M2, x + 15) / Q) * Q; return <g key={i}><rect x={x} y={a} width={Q + 1} height={1100 - a} fill="#4a3f8f" />{a < 460 && <rect x={x} y={a} width={Q + 1} height={Q * 2} fill="#fff" />}<rect x={x} y={b} width={Q + 1} height={1100 - b} fill="#2f2a6b" /><rect x={x} y={870} width={Q + 1} height={230} fill={(i + Math.floor(t * 12)) % 5 ? '#3f5fb8' : '#6f8fe0'} /></g>; })}{N(9).map((i) => <rect key={i} x={Math.round(mod(i * 230 + 120 * wave(t, 1, i * 0.1), 1920) / Q) * Q} y={900 + (i % 6) * Q} width={Q * 3} height={Q / 2} fill="#9fc0ff" />)}{TRX.map(([x, y], i) => N(5).map((r) => <rect key={`${i}${r}`} x={Math.round(x / Q) * Q - Math.floor(r / 1.5) * Q} y={Math.round(y / Q) * Q - (5 - r) * Q} width={(1 + Math.floor(r / 1.5) * 2) * Q} height={Q + 1} fill={r % 2 ? '#1f7a6a' : '#2fa584'} />))}</>; };
const q = t * 4 + 0.5, n = Math.floor(q), u = ss(0.04, 0.96, q - n), x = -60 + u * 2040;
return <>
  {S0(mod(n, 4))}<defs><clipPath id="sw"><rect x={-10} y={-10} width={Math.max(0, x + 10)} height={H + 20} /></clipPath></defs><g clipPath="url(#sw)">{S0(mod(n + 1, 4))}</g>
  <rect x={x - 70} width={70} height={H} fill="#fff" opacity={0.18} /><rect x={x - 9} width={18} height={H} fill="#fff" /><circle cx={x} cy={540} r={52} fill="#fff" stroke="#2a2540" strokeWidth={9} /><path d={`M${x - 14} 522l-18 18l18 18M${x + 14} 522l18 18l-18 18`} stroke="#2a2540" strokeWidth={9} fill="none" strokeLinecap="round" strokeLinejoin="round" />
</>;
};

export const Z0716StyleSweep: React.FC = () => {
  
  return <AbsoluteFill><svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{position: 'absolute', inset: 0}}><S0 /></svg></AbsoluteFill>;
};
