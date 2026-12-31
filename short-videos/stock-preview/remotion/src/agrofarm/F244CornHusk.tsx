import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Pop grafik tegas: kelobot jagung terkupas dan menutup semula dua kali, latar sinar berputar. */
const K = '#1a1412', Y = '#ffd21f', DY = '#f5a400', G = '#35b04a', DG = '#127a3c', LG = '#a6e04a', RD = '#ff4b3a', CR = '#fff6d8';
const CX = 960, BY = 960;
/** Kelobot: helaian dari pangkal, melengkung keluar mengikut bukaan. */
const leaf = (side: number, open: number, len: number, w: number, curl: number) => {
  const L: string[] = [], R: string[] = [], mid: string[] = [], n = 26; let x = 0, y = 0, a = -Math.PI / 2 + side * (0.05 + open * 0.38);
  for (let i = 0; i <= n; i++) { const s = i / n, k = w * Math.sin(Math.PI * (0.13 + s * 0.87)) ** 0.8 * (1 - open * 0.12); L.push(`${(x + Math.sin(a) * k).toFixed(1)} ${(y - Math.cos(a) * k).toFixed(1)}`); R.unshift(`${(x - Math.sin(a) * k).toFixed(1)} ${(y + Math.cos(a) * k).toFixed(1)}`); mid.push(`${x.toFixed(1)} ${y.toFixed(1)}`); a += side * open * curl * s * 0.145 - side * (1 - open) * 0.006; x += Math.cos(a) * len / n; y += Math.sin(a) * len / n; }
  return {d: `M${L.join('L')}L${R.join('L')}Z`, m: `M${mid.join('L')}`};
};

export const F244CornHusk: React.FC = () => {
  const t = useT(), c = (t * 2 + 0.42) % 1, e0 = 0.5 - 0.5 * Math.cos(TAU * c), op = e0 * e0 * (3 - 2 * e0), over = 1 + 0.03 * Math.sin(TAU * c * 2);
  const Husk: React.FC<{s: number; o: number; l: number; w: number; cu: number; f: string; f2: string; dx: number}> = ({s, o, l, w, cu, f, f2, dx}) => { const q = leaf(s, op * o, l, w, cu), q2 = leaf(s, op * o, l, w * 0.5, cu); return <g transform={`translate(${CX + dx} ${BY})`}><path d={q.d} fill={f} stroke={K} strokeWidth={13} strokeLinejoin="round" /><path d={q2.d} fill={f2} opacity={0.7} /><path d={q.m} stroke={K} strokeWidth={6} fill="none" strokeLinecap="round" /></g>; };
  return (
    <AbsoluteFill style={{background: RD}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs>
          <pattern id="dt" width="30" height="30" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><circle cx={15} cy={15} r={7.5} fill="#e02f22" /></pattern>
          <pattern id="dt2" width="22" height="22" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><circle cx={11} cy={11} r={5} fill={DY} /></pattern>
          <clipPath id="cob"><path d={`M${CX - 128} ${BY - 60}C${CX - 162} ${BY - 330} ${CX - 140} ${BY - 640} ${CX - 60} ${BY - 800}Q${CX} ${BY - 880} ${CX + 60} ${BY - 800}C${CX + 140} ${BY - 640} ${CX + 162} ${BY - 330} ${CX + 128} ${BY - 60}Z`} /></clipPath>
        </defs>
        <rect width={W} height={H} fill={RD} /><rect width={W} height={H} fill="url(#dt)" />
        {/* sinar: 14 bilah, dua petak setiap loop */}
        <g transform={`rotate(${t * 360 / 14 * 2} ${CX} 540)`}>{Array.from({length: 14}, (_, i) => { const a = i / 14 * TAU, b = a + TAU / 28; return <path key={i} d={`M${CX} 540L${CX + Math.cos(a) * 1300} ${540 + Math.sin(a) * 1300}L${CX + Math.cos(b) * 1300} ${540 + Math.sin(b) * 1300}Z`} fill="#ff7a3a" />; })}</g>
        <circle cx={CX} cy={540} r={440 + op * 26} fill={K} /><circle cx={CX} cy={540} r={426 + op * 26} fill={CR} /><circle cx={CX} cy={540} r={426 + op * 26} fill="url(#dt2)" opacity={0.4} />
        {/* kelobot belakang */}
        <Husk s={-1} o={0.62} l={900} w={104} cu={1.1} f={DG} f2={G} dx={-20} /><Husk s={1} o={0.62} l={900} w={104} cu={1.1} f={DG} f2={G} dx={20} />
        {/* rambut jagung */}
        {Array.from({length: 15}, (_, i) => { const q = (i - 7) / 7, s = wave(t, 2, i * 0.07) * 18; return <path key={i} d={`M${CX + q * 20} ${BY - 800}C${CX + q * 40} ${BY - 890} ${CX + q * 90 + s} ${BY - 910} ${CX + q * 150 + s} ${BY - 880 + Math.abs(q) * 60}`} stroke={K} strokeWidth={13} fill="none" strokeLinecap="round" />; })}{Array.from({length: 15}, (_, i) => { const q = (i - 7) / 7, s = wave(t, 2, i * 0.07) * 18; return <path key={i} d={`M${CX + q * 20} ${BY - 800}C${CX + q * 40} ${BY - 890} ${CX + q * 90 + s} ${BY - 910} ${CX + q * 150 + s} ${BY - 880 + Math.abs(q) * 60}`} stroke={i % 2 ? '#c4553a' : '#ff9d5c'} strokeWidth={6} fill="none" strokeLinecap="round" />; })}
        {/* tongkol */}
        <g transform={`translate(${CX} ${BY}) scale(${2 - over} ${over}) translate(${-CX} ${-BY})`}>
          <path d={`M${CX - 128} ${BY - 60}C${CX - 162} ${BY - 330} ${CX - 140} ${BY - 640} ${CX - 60} ${BY - 800}Q${CX} ${BY - 880} ${CX + 60} ${BY - 800}C${CX + 140} ${BY - 640} ${CX + 162} ${BY - 330} ${CX + 128} ${BY - 60}Z`} fill={DY} stroke={K} strokeWidth={14} />
          <g clipPath="url(#cob)">{Array.from({length: 19}, (_, r) => Array.from({length: 7}, (_, k) => { const y = BY - 76 - r * 43, v = r / 18, hw = 150 * Math.sqrt(Math.max(0.05, 1 - Math.max(0, (v - 0.42) / 0.66) ** 2.2)), th = ((k - 3) / 3.5) * 1.35, x = CX + Math.sin(th) * hw * 1.02, w = Math.cos(th) * hw * 0.42, pop = Math.max(0, Math.sin(TAU * (t * 2 - v * 0.8 + k * 0.04))) ** 6, l = pop * 0.9; return <g key={r + '-' + k}><rect x={x - w / 2} y={y - 21} width={w} height={41} rx={Math.min(w / 2, 15)} fill={k > 4 ? DY : Y} stroke={K} strokeWidth={5} /><rect x={x - w * 0.28} y={y - 14} width={w * 0.42} height={11} rx={5} fill={CR} opacity={k > 4 ? 0.4 : 0.95} /><rect x={x - w / 2 + 2} y={y - 19} width={Math.max(0, w - 4)} height={37} rx={Math.min(w / 2, 13)} fill="#fff" opacity={l} /></g>; }))}</g>
        </g>
        {/* kelobot hadapan */}
        <Husk s={-1} o={1} l={840} w={122} cu={1.5} f={G} f2={LG} dx={-58} /><Husk s={1} o={1} l={840} w={122} cu={1.5} f={G} f2={LG} dx={58} />
        <Husk s={-1} o={1.2} l={560} w={92} cu={2} f={LG} f2="#d3f27a" dx={-30} /><Husk s={1} o={1.2} l={560} w={92} cu={2} f={LG} f2="#d3f27a" dx={30} />
        {/* pangkal */}
        <path d={`M${CX - 122} ${BY - 40}C${CX - 116} ${BY + 40} ${CX - 60} ${BY + 60} ${CX - 40} ${BY + 60}V1100H${CX + 40}V${BY + 60}C${CX + 60} ${BY + 60} ${CX + 116} ${BY + 40} ${CX + 122} ${BY - 40}C${CX + 60} ${BY + 4} ${CX - 60} ${BY + 4} ${CX - 122} ${BY - 40}Z`} fill={DG} stroke={K} strokeWidth={13} strokeLinejoin="round" /><path d={`M${CX - 84} ${BY}C${CX - 40} ${BY + 26} ${CX + 20} ${BY + 26} ${CX + 60} ${BY + 14}`} stroke={LG} strokeWidth={9} fill="none" strokeLinecap="round" />
        {/* percikan grafik bila terbuka */}
        {Array.from({length: 12}, (_, i) => { const a = -Math.PI + (i + 0.5) / 12 * Math.PI, q = 470 + op * 110, l = op * 90; return <path key={i} d={`M${CX + Math.cos(a) * q} ${540 + Math.sin(a) * q}L${CX + Math.cos(a) * (q + l + 1)} ${540 + Math.sin(a) * (q + l + 1)}`} stroke={i % 2 ? CR : Y} strokeWidth={17} strokeLinecap="round" opacity={op > 0.1 ? 1 : 0} />; })}
        {[[240, 220, 1.2], [1690, 250, 1], [200, 830, 0.9], [1720, 820, 1.25], [420, 520, 0.6], [1510, 540, 0.6]].map(([x, y, s], i) => { const r = mulberry32(i + 4); return <g key={i} transform={`translate(${x} ${y + wave(t, 2, i * 0.17) * 22}) rotate(${r() * 60 - 30 + wave(t, 1, i * 0.21) * 24}) scale(${s})`}><path d="M-50 -34C-30 -58 30 -58 50 -34C58 10 30 58 0 64C-30 58 -58 10 -50 -34Z" fill={Y} stroke={K} strokeWidth={11} /><path d="M-20 40C-10 18 10 18 20 40C10 58 -10 58 -20 40Z" fill={CR} /><path d="M-28 -30C-12 -42 10 -42 24 -34" stroke="#fff" strokeWidth={11} strokeLinecap="round" fill="none" /></g>; })}
      </svg>
    </AbsoluteFill>
  );
};
