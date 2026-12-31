import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, useT, W, wave} from '../lib';

/** Poster sarkas vintaj: pinggan berputar atas tiang, satu demi satu hampir jatuh kemudian stabil. */
const RD = '#c23a2b', CR = '#f6e6c4', NV = '#1e2c4a', GD = '#e3a83b', TE = '#3f8a86';
const PO = [{x: 330, h: 430, r: 118, c: [NV, GD]}, {x: 640, h: 560, r: 140, c: [RD, CR]}, {x: 960, h: 480, r: 128, c: [TE, CR]}, {x: 1280, h: 600, r: 146, c: [GD, NV]}, {x: 1590, h: 450, r: 122, c: [RD, GD]}];
export const W486SpinningPlates: React.FC = () => {
  const t = useT(), BY = 960;
  return (
    <AbsoluteFill><svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
      <defs><pattern id="gr" width="7" height="7" patternUnits="userSpaceOnUse"><circle cx={2} cy={2} r={0.9} fill="#5a2a12" opacity={0.2} /><circle cx={5.5} cy={5} r={0.8} fill="#fff" opacity={0.22} /></pattern><radialGradient id="v" cx="0.5" cy="0.5" r="0.75"><stop offset="0.6" stopColor="#4a1d0c" stopOpacity="0" /><stop offset="1" stopColor="#4a1d0c" stopOpacity="0.5" /></radialGradient></defs>
      <rect width={W} height={H} fill={CR} /><g transform="translate(960 40)">{Array.from({length: 36}, (_, i) => <path key={i} transform={`rotate(${i * 10 + t * 20})`} d="M0 0L-150 1700H150Z" fill={i % 2 ? RD : CR} opacity={i % 2 ? 0.9 : 1} />)}</g>
      <rect y={200} width={W} height={800} fill={CR} opacity={0.12} />
      {/* bumbung khemah */}
      <path d={`M0 0H1920V120` + Array.from({length: 16}, (_, i) => `Q${1920 - i * 120 - 60} ${206 + 10 * wave(t, 2, i * 0.13)} ${1920 - i * 120 - 120} 120`).join('') + 'Z'} fill={NV} />{Array.from({length: 16}, (_, i) => <path key={i} d={`M${i * 120} 120Q${i * 120 + 60} ${206 + 10 * wave(t, 2, (15 - i) * 0.13)} ${i * 120 + 120} 120L${i * 120 + 120} 0H${i * 120}Z`} fill={i % 2 ? GD : NV} stroke={CR} strokeWidth={4} />)}
      {Array.from({length: 17}, (_, i) => <g key={i}><circle cx={i * 120} cy={122} r={14} fill={(Math.floor(t * 20) + i) % 2 ? '#fff6d0' : GD} stroke={NV} strokeWidth={5} /></g>)}
      {/* lantai pentas */}
      <ellipse cx={960} cy={1010} rx={1080} ry={120} fill={NV} /><path d="M-120 1010A1080 120 0 0 0 2040 1010V1100H-120Z" fill={RD} />{Array.from({length: 13}, (_, i) => <path key={i} transform={`translate(${110 + i * 142} ${1050 + 16 * Math.sin((i / 12) * Math.PI)})`} d="M0 -22L7 -7L22 -7L10 3L14 19L0 10L-14 19L-10 3L-22 -7L-7 -7Z" fill={GD} />)}<ellipse cx={960} cy={1000} rx={960} ry={82} fill="#2c4068" />
      {PO.map((p, i) => {
        const c = 0.1 + i * 0.19, d = ((t - c) % 1 + 1) % 1, wob = d < 0.3 ? Math.sin((d / 0.3) * Math.PI) ** 1.5 : 0, rs = d > 0.26 && d < 0.4 ? Math.sin(((d - 0.26) / 0.14) * Math.PI) : 0, pr = TAU * 6 * t + i, tilt = 5 + 23 * wob, bend = 26 * wob * Math.sin(TAU * 5 * t + i) + 4 * wave(t, 2, i * 0.2), tx = p.x + bend, ty = BY - p.h + 10 * wob, ta = tilt * Math.cos(pr), sq = 0.2 + 0.1 * Math.sin(pr) * (0.3 + wob), sp = TAU * (8 + 0) * t;
        const RX = p.r, seg = 12; return <g key={i}>
          <ellipse cx={p.x + 26} cy={BY + 30} rx={74} ry={13} fill="#101a30" opacity={0.7} />
          <path d={`M${p.x} ${BY + 22}Q${p.x} ${BY - p.h * 0.5} ${tx} ${ty}`} stroke={NV} strokeWidth={21} fill="none" strokeLinecap="round" /><path d={`M${p.x} ${BY + 22}Q${p.x} ${BY - p.h * 0.5} ${tx} ${ty}`} stroke={CR} strokeWidth={11} fill="none" strokeLinecap="round" /><path d={`M${p.x} ${BY + 22}Q${p.x} ${BY - p.h * 0.5} ${tx} ${ty}`} stroke={RD} strokeWidth={11} fill="none" strokeDasharray="26 26" /><path d={`M${p.x - 56} ${BY + 34}Q${p.x} ${BY - 26} ${p.x + 56} ${BY + 34}Z`} fill={GD} stroke={NV} strokeWidth={7} strokeLinejoin="round" />
          <g transform={`translate(${tx} ${ty - 6}) rotate(${ta})`}><path d={`M${-RX * 0.4} ${RX * sq * 0.5}Q0 ${RX * 0.36} ${RX * 0.4} ${RX * sq * 0.5}Z`} fill={NV} /><path d={`M${-RX} 0A${RX} ${RX * sq} 0 0 0 ${RX} 0Q${RX * 0.62} ${RX * (sq + 0.16)} 0 ${RX * (sq + 0.18)}Q${-RX * 0.62} ${RX * (sq + 0.16)} ${-RX} 0Z`} fill={NV} /><ellipse rx={RX} ry={RX * sq} fill={p.c[0]} stroke={NV} strokeWidth={8} />{Array.from({length: seg}, (_, k) => { const a = (k / seg) * TAU + sp, b = a + TAU / seg / 2, P = (r: number, q: number) => `${(Math.cos(q) * RX * r).toFixed(1)} ${(Math.sin(q) * RX * sq * r).toFixed(1)}`; return <path key={k} d={`M${P(0.66, a)}L${P(0.95, a)}A${RX * 0.95} ${RX * sq * 0.95} 0 0 1 ${P(0.95, b)}L${P(0.66, b)}A${RX * 0.66} ${RX * sq * 0.66} 0 0 0 ${P(0.66, a)}Z`} fill={p.c[1]} />; })}<ellipse rx={RX * 0.56} ry={RX * sq * 0.56} fill={CR} /><ellipse rx={RX * 0.34} ry={RX * sq * 0.34} fill={p.c[0]} />{[0, 1, 2].map((k) => { const a = sp + (k / 3) * TAU; return <ellipse key={k} cx={Math.cos(a) * RX * 0.45} cy={Math.sin(a) * RX * sq * 0.45} rx={8} ry={4} fill={NV} />; })}<path d={`M${-RX * 0.9} ${-RX * sq * 0.35}A${RX} ${RX * sq} 0 0 1 ${-RX * 0.3} ${-RX * sq * 0.94}`} stroke="#fff" strokeWidth={6} fill="none" strokeLinecap="round" /></g>
          {wob > 0.35 && [-1, 1].map((s) => <path key={s} d={`M${tx + s * (RX + 34)} ${ty - 44}q${s * 24} 40 0 84`} stroke={NV} strokeWidth={11} fill="none" strokeLinecap="round" opacity={Math.min(1, (wob - 0.35) * 3)} />)}
          {rs > 0.02 && Array.from({length: 7}, (_, k) => <path key={k} transform={`translate(${tx} ${ty - 10}) rotate(${-75 + k * 25})`} d={`M-7 ${-RX - 26}L0 ${-RX - 74 * rs - 20}L7 ${-RX - 26}Z`} fill={GD} stroke={NV} strokeWidth={5} opacity={rs} />)}</g>;
      })}
      <rect width={W} height={H} fill="url(#gr)" /><rect width={W} height={H} fill="url(#v)" /><rect x={24} y={24} width={W - 48} height={H - 48} fill="none" stroke={CR} strokeWidth={9} opacity={0.0} />
    </svg></AbsoluteFill>
  );
};
