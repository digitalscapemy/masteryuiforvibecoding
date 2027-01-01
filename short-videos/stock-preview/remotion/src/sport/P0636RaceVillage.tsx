import React from 'react';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';
import {fr, G, mix, pl, seq, Sv} from './P0601StartCorral';

const r = mulberry32(181), GR = seq(420, () => [r() * W, r() * H, r()]), TE: {x: number; y: number; s: number; c: string; a: number}[] = [];
const PAL = ['#e8483f', '#ffffff', '#f4b73a', '#2f9e7a', '#3f86c9'];
[[150, 170], [410, 150], [670, 170], [930, 150], [1190, 170], [1450, 150], [1740, 190], [1760, 470], [1740, 750], [1500, 930], [1230, 950], [960, 930], [690, 950]].forEach(([x, y], i) => TE.push({x, y, s: 92 + (i % 3) * 10, c: PAL[(i * 3) % 5], a: (r() - 0.5) * 8}));
/** Kampung khemah pelari dari atas, kanopi bernafas. */
export const P0636RaceVillage: React.FC = () => {
  const t = useT();
  return (
    <Sv>
      <defs><G id="g" a={[0, 0, 1, 1]} s={[[0, '#8cc66a'], [1, '#5ea455']]} /></defs>
      <rect width={W} height={H} fill="url(#g)" />
      {seq(12, (i) => <rect key={i} x={i * 160} width={80} height={H} fill="#fff" opacity={0.05} />)}
      {GR.map(([x, y, a], i) => <path key={i} d={`M${x} ${y}l${4 + a * 5} ${-9}l4 9`} stroke={a > 0.5 ? '#4b8f47' : '#a9d98a'} strokeWidth={2.5} fill="none" />)}
      <path d="M-20 330H1480Q1580 330 1580 430V700Q1580 790 1490 790H560" stroke="#d8c08f" strokeWidth={104} fill="none" strokeLinejoin="round" /><path d="M-20 330H1480Q1580 330 1580 430V700Q1580 790 1490 790H560" stroke="#ecd9ae" strokeWidth={86} fill="none" />
      <path d="M-20 330H1480Q1580 330 1580 430V700Q1580 790 1490 790H560" stroke="#fff" strokeWidth={6} strokeDasharray="30 34" strokeDashoffset={-64 * 5 * t} fill="none" opacity={0.9} />
      {TE.map((e, i) => { const b = 1 + 0.02 * wave(t, 2, i * 0.17), s = e.s * b, n = 8, P = (k: number, q = 1) => { const a = ((k + 0.5) / n) * TAU, c = 1 / Math.max(Math.abs(Math.cos(a)), Math.abs(Math.sin(a))); return [Math.cos(a) * s * c * q, Math.sin(a) * s * c * q]; }; return (
        <g key={i} transform={`translate(${e.x} ${e.y}) rotate(${e.a})`}>
          <rect x={-e.s + 22} y={-e.s + 28} width={e.s * 2} height={e.s * 2} rx={6} fill="#23431f" opacity={0.3} />
          {seq(n, (k) => { const a = ((k + 1) / n) * TAU, li = -Math.cos(a - 0.9), c = k % 2 && e.c !== '#ffffff' ? '#ffffff' : e.c; const A = P(k), B = P(k + 1), co = k % 2 === 0 ? [[Math.sign(A[0]) * s, Math.sign(A[1]) * s]].filter(() => Math.sign(A[0]) * s * Math.sign(B[0]) * s < 0 === false && Math.sign(A[1]) !== 0) : []; void co; const mid = (() => { const q = ((k + 1) / n) * TAU, cc = 1 / Math.max(Math.abs(Math.cos(q)), Math.abs(Math.sin(q))); return [Math.cos(q) * s * cc, Math.sin(q) * s * cc]; })(); return <path key={k} d={pl([[0, 0], A, mid, B])} fill={mix(c, li > 0 ? '#ffffff' : '#1c2b4a', Math.abs(li) * (li > 0 ? 0.35 : 0.22))} />; })}
          {seq(16, (k) => { const u = (k % 4) / 4 - 0.375, d = Math.floor(k / 4), x = [u * 2 * s, s, u * 2 * s, -s][d], y = [-s, u * 2 * s, s, u * 2 * s][d]; return <circle key={k} cx={x} cy={y} r={7} fill={e.c === '#ffffff' ? '#e8483f' : e.c} />; })}
          <circle r={9} fill="#fff" stroke="#7b8794" strokeWidth={3} /></g>); })}
      {/* pentas + gerbang mula */}
      <g transform="translate(1000 560)"><rect x={-190} y={-98} width={400} height={210} rx={10} fill="#23431f" opacity={0.3} /><rect x={-206} y={-112} width={400} height={210} rx={8} fill="#39475a" /><rect x={-206} y={-112} width={400} height={52} fill="#e8483f" />{seq(8, (i) => <circle key={i} cx={-178 + i * 49} cy={-86} r={13} fill={fr(t * 2 - i / 8) < 0.5 ? '#ffe28a' : '#b93029'} />)}{seq(4, (i) => <path key={i} d={`M-206 ${-36 + i * 36}H194`} stroke="#4b5b71" strokeWidth={4} />)}{[[-60, 40, 54], [-6, 26, 54], [48, 50, 54]].map(([x, y, s], i) => <rect key={i} x={x} y={y - 26} width={s} height={s} fill={['#cfd6df', '#f4b73a', '#c98553'][i]} stroke="#232d3a" strokeWidth={3} />)}</g>
      <g transform="translate(290 330)"><rect x={6} y={-84} width={46} height={190} fill="#23431f" opacity={0.3} />{seq(2, (a) => seq(8, (b) => <rect key={`${a}${b}`} x={-20 + a * 20} y={-80 + b * 20} width={20} height={20} fill={(a + b) % 2 ? '#fff' : '#22282f'} />))}</g>
      {/* belon berpusing + payung */}
      {[[420, 560], [620, 620], [250, 800], [330, 970], [90, 640]].map(([x, y], i) => i < 2 ? <g key={i} transform={`translate(${x} ${y}) rotate(${(i ? -1 : 1) * 120 * t})`}><circle cx={14} cy={16} r={54} fill="#23431f" opacity={0.25} />{seq(6, (k) => <path key={k} d={`M0 0L${Math.cos((k / 6) * TAU) * 56} ${Math.sin((k / 6) * TAU) * 56}A56 56 0 0 1 ${Math.cos(((k + 1) / 6) * TAU) * 56} ${Math.sin(((k + 1) / 6) * TAU) * 56}Z`} fill={k % 2 ? '#fff' : i ? '#3f86c9' : '#f4b73a'} />)}</g> : <g key={i} transform={`translate(${x + 5 * wave(t, 2, i * 0.3)} ${y})`}><circle cx={16} cy={20} r={56} fill="#23431f" opacity={0.25} />{seq(7, (k) => <circle key={k} cx={Math.cos((k / 7) * TAU) * 30} cy={Math.sin((k / 7) * TAU) * 30} r={27} fill={k % 2 ? '#3d8446' : '#4f9a52'} />)}<circle cx={-10} cy={-12} r={25} fill="#74b866" /></g>)}
    </Sv>
  );
};
