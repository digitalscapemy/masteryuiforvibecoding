import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Kain batik tulis: sulur ubi keledek menjalar di dua jalur bertentangan, isen titik menyala bergilir. */
const P = 960, CR = '#f3e4c3', IN = '#14214f', SO = '#a9602a', MD = '#2f4a94';
const HEART = 'M0 0C-14 -22 -58 -26 -74 -58C-92 -98 -58 -132 -28 -122C-12 -116 -4 -132 0 -150C4 -132 12 -116 28 -122C58 -132 92 -98 74 -58C58 -26 14 -22 0 0Z';
const Leaf: React.FC<{x: number; y: number; a: number; s: number; f?: string; t: number; p: number}> = ({x, y, a, s, f = MD, t, p}) => (
  <g transform={`translate(${x} ${y}) rotate(${a + wave(t, 1, p) * 6}) scale(${s})`}><path d={HEART} fill={f} stroke={CR} strokeWidth={6} strokeLinejoin="round" /><path d="M0 -6V-126M0 -34L-46 -62M0 -34L46 -62M0 -64L-40 -98M0 -64L40 -98" stroke={CR} strokeWidth={4} fill="none" strokeLinecap="round" />
    {[[-26, -40], [26, -40], [-52, -84], [52, -84], [-20, -92], [20, -92], [-34, -76], [34, -76]].map(([u, v], i) => <circle key={i} cx={u} cy={v} r={3.6 + 1.6 * wave(t, 2, p + i * 0.12)} fill={CR} />)}</g>
);
const Tuber: React.FC<{x: number; y: number; a: number; s: number; t: number; p: number}> = ({x, y, a, s, t, p}) => (
  <g transform={`translate(${x} ${y}) rotate(${a + wave(t, 1, p) * 3}) scale(${s})`}><path d="M-150 6C-120 -56 -50 -74 10 -68C80 -60 124 -36 170 -4C118 44 60 70 -10 66C-70 62 -124 46 -150 6Z" fill={SO} stroke={CR} strokeWidth={6} />
    {Array.from({length: 7}, (_, i) => <path key={i} d={`M${-104 + i * 36} ${-40 + Math.abs(i - 3) * 6}q${10 + (i % 2) * 6} ${34 - Math.abs(i - 3) * 4} 0 ${74 - Math.abs(i - 3) * 11}`} stroke={CR} strokeWidth={3.4} fill="none" />)}{Array.from({length: 18}, (_, i) => <circle key={i} cx={-116 + i * 14.4} cy={(i % 3 - 1) * (34 - Math.abs(i - 9) * 2.4)} r={3.2} fill={CR} />)}<path d="M-150 6L-190 14M170 -4C190 -8 204 -2 216 8" stroke={CR} strokeWidth={6} fill="none" strokeLinecap="round" /></g>
);
const Slice: React.FC<{x: number; y: number; s: number; r: number}> = ({x, y, s, r}) => <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}><circle r={62} fill={SO} stroke={CR} strokeWidth={6} /><circle r={46} fill={IN} stroke={CR} strokeWidth={3} />{Array.from({length: 12}, (_, i) => <path key={i} transform={`rotate(${i * 30})`} d="M0 -14C-7 -24 -5 -34 0 -41C5 -34 7 -24 0 -14Z" fill={CR} />)}<circle r={8} fill={CR} /></g>;
const vy = (x: number) => Math.sin((x / P) * TAU * 1) * 74;
const Band: React.FC<{t: number}> = ({t}) => {
  const vine = 'M' + Array.from({length: 97}, (_, i) => `${i * 10} ${vy(i * 10).toFixed(1)}`).join('L');
  const isen = (() => { const r = mulberry32(17); return Array.from({length: 260}, () => ({x: r() * P, y: -200 + r() * 400, s: 2.2 + r() * 2.6})); })().filter((q) => Math.abs(q.y - vy(q.x)) > 26);
  return (
    <g>{isen.map((q, i) => <circle key={i} cx={q.x} cy={q.y} r={q.s * (1 + 0.5 * wave(t, 2, q.x / P))} fill={CR} opacity={0.8} />)}
      <path d={vine} stroke={CR} strokeWidth={24} fill="none" /><path d={vine} stroke={SO} strokeWidth={13} fill="none" /><path d={vine} stroke={CR} strokeWidth={3} strokeDasharray="12 8" fill="none" />
      {[[330, 40, 1, 62], [820, -44, -1, 54]].map(([x, y, d, r], i) => <path key={i} d={`M${x} ${vy(x)}q${70 * d} ${y * 1.6} ${96 * d} ${y * 2.4}c${10 * d} ${y} ${-r * d} ${y * 1.1} ${-r * d} ${y * 0.2}c0 ${-y * 0.6} ${r * 0.7 * d} ${-y * 0.6} ${r * 0.7 * d} 0`} stroke={CR} strokeWidth={6} fill="none" strokeLinecap="round" />)}
      <Leaf x={90} y={vy(90)} a={8} s={0.98} t={t} p={0} /><Leaf x={210} y={vy(210)} a={160} s={0.86} f={SO} t={t} p={0.2} /><Leaf x={480} y={vy(480)} a={-14} s={1.02} t={t} p={0.4} f={SO} /><Leaf x={600} y={vy(600)} a={198} s={0.9} t={t} p={0.55} /><Leaf x={880} y={vy(880)} a={188} s={1} t={t} p={0.8} />
      <Tuber x={330} y={-118} a={-10} s={0.66} t={t} p={0.3} /><Tuber x={760} y={112} a={12} s={0.72} t={t} p={0.7} /><Slice x={720} y={-128} s={0.86} r={t * 360} /><Slice x={376} y={142} s={0.74} r={-t * 360} /></g>
  );
};
const crack = (() => { const r = mulberry32(33); return Array.from({length: 74}, () => { let x = r() * W, y = r() * H, a = r() * TAU, d = `M${x} ${y}`; const n = 5 + Math.floor(r() * 9); for (let i = 0; i < n; i++) { a += (r() - 0.5) * 1.3; x += Math.cos(a) * (20 + r() * 40); y += Math.sin(a) * (20 + r() * 40); d += `L${x.toFixed(0)} ${y.toFixed(0)}`; } return {d, w: 0.8 + r() * 1.8, o: 0.12 + r() * 0.22}; }); })();
const Edge: React.FC<{y: number; t: number; f?: number}> = ({y, t, f = 1}) => <g transform={`translate(${-120 + ((((f * t) % 1) + 1) % 1) * 120} ${y}) scale(1 ${f})`}><path d="M0 0H2200" stroke={CR} strokeWidth={5} />{Array.from({length: 18}, (_, i) => <g key={i} transform={`translate(${i * 120} 0)`}><path d="M0 0L60 58L120 0Z" fill={SO} stroke={CR} strokeWidth={4} /><path d="M24 0L60 34L96 0Z" fill={IN} stroke={CR} strokeWidth={3} /><circle cx={60} cy={12} r={5} fill={CR} /><circle cx={0} cy={36} r={6} fill={CR} /></g>)}</g>;

export const F186SweetPotatoBatik: React.FC = () => {
  const t = useT();
  return (
    <AbsoluteFill style={{background: IN}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs><radialGradient id="dy" cx="0.5" cy="0.5" r="0.7"><stop offset="0" stopColor="#2b3f8c" stopOpacity="0.75" /><stop offset="1" stopColor="#0c1538" stopOpacity="0.4" /></radialGradient><pattern id="wv" width="6" height="6" patternUnits="userSpaceOnUse"><path d="M0 1.5H6M1.5 0V6" stroke="#fff" strokeWidth="1" opacity="0.07" /></pattern></defs>
        <rect width={W} height={H} fill="url(#dy)" />
        <g transform={`translate(${-t * P} 196)`}>{[0, 1, 2].map((i) => <g key={i} transform={`translate(${i * P} 0)`}><Band t={t} /></g>)}</g>
        <g transform={`translate(${W + t * P} 884) scale(-1 1)`}>{[0, 1, 2].map((i) => <g key={i} transform={`translate(${i * P} 0)`}><Band t={t} /></g>)}</g>
        <rect y={396} width={W} height={288} fill={IN} /><rect y={396} width={W} height={288} fill="#1c2c66" opacity={0.7} /><Edge y={398} t={t} f={-1} /><Edge y={682} t={t} />
        {crack.map((c, i) => <path key={i} d={c.d} stroke={i % 3 ? '#6e86d6' : CR} strokeWidth={c.w} fill="none" opacity={c.o} />)}
        <rect width={W} height={H} fill="url(#wv)" />
      </svg>
    </AbsoluteFill>
  );
};
