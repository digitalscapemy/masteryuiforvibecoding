import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, useT, W, wave} from '../lib';

/** Keratan rentas bumi: anak panah merah berpilin menggerudi ke bawah, lapisan tanah naik satu tempoh penuh. */
const PER = 2160, CX = 640, r = mulberry32(17);
const COL = ['#e2b778', '#c98d53', '#a96a3f', '#d8a56a', '#8c5236', '#b77a4a', '#6f3f2c', '#9c6440', '#c79a63'];
const LAY = COL.map((c, i) => ({c, y: i * 240, ph: r(), a: 16 + r() * 22, n: 1 + (i % 3)}));
const wavy = (l: any) => 'M-20 0' + Array.from({length: 49}, (_, i) => `L${i * 40} ${(Math.sin((i / 48) * 6.283 * l.n + l.ph * 6.283) * l.a + Math.sin((i / 48) * 6.283 * (l.n + 4) + l.ph * 9) * 7).toFixed(1)}`).join('');
const DW = LAY.map(wavy);
const ST = Array.from({length: 150}, () => ({x: r() * W, y: r() * PER, s: 5 + r() * 26, a: r() * 360, k: r(), c: ['#f3dcae', '#5b3526', '#d9b98b', '#7b4a34'][Math.floor(r() * 4)]}));
const OB = [{x: 1500, y: 330, k: 0}, {x: 1180, y: 850, k: 1}, {x: 230, y: 620, k: 2}, {x: 1660, y: 1250, k: 1}, {x: 180, y: 1320, k: 0}, {x: 1290, y: 1620, k: 2}, {x: 1700, y: 1900, k: 0}, {x: 260, y: 1960, k: 1}];
const DEB = Array.from({length: 46}, () => ({a: r(), v: 0.5 + r(), s: 6 + r() * 16, n: 6 + Math.floor(r() * 5), d: r() > 0.5 ? 1 : -1, c: COL[Math.floor(r() * 9)]}));
const Ob: React.FC<{k: number}> = ({k}) => k === 0 ? <g><circle r={46} fill="none" stroke="#f1dcb4" strokeWidth={13} strokeDasharray="190 100" /><circle r={24} fill="none" stroke="#f1dcb4" strokeWidth={12} strokeDasharray="110 45" /><path d="M46 0a60 60 0 0 1 -20 46" stroke="#f1dcb4" strokeWidth={12} fill="none" /></g>
  : k === 1 ? <g transform="rotate(-24)"><rect x={-60} y={-9} width={120} height={18} rx={9} fill="#f4e4c3" />{[-60, 60].map((x) => <g key={x}><circle cx={x} cy={-11} r={15} fill="#f4e4c3" /><circle cx={x} cy={11} r={15} fill="#f4e4c3" /></g>)}</g>
  : <g><path d="M-44 26L-22 -34L20 -44L52 -6L34 34Z" fill="#7cc4c4" /><path d="M-22 -34L4 -2L20 -44M4 -2L52 -6M4 -2L-44 26M4 -2L34 34" stroke="#d9f4ee" strokeWidth={4} fill="none" /></g>;
export const W008ArrowDrill: React.FC = () => {
  const t = useT(), off = -t * PER, sh = wave(t, 40) * 3, tip = 760;
  return (
    <AbsoluteFill style={{background: COL[0]}}>
      <svg width={W} height={H}>
        <defs>
          <linearGradient id="w8a" x1="0" x2="1"><stop offset="0" stopColor="#8f1518" /><stop offset=".3" stopColor="#f2453d" /><stop offset=".48" stopColor="#ff8a78" /><stop offset=".7" stopColor="#d92c2a" /><stop offset="1" stopColor="#7c1014" /></linearGradient>
          <linearGradient id="w8t" x1="0" x2="1"><stop offset="0" stopColor="#1d0f0b" /><stop offset=".5" stopColor="#3d2219" /><stop offset="1" stopColor="#1d0f0b" /></linearGradient>
          <linearGradient id="w8v" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#2a130c" stopOpacity="0" /><stop offset="1" stopColor="#2a130c" stopOpacity=".5" /></linearGradient>
          <radialGradient id="w8g"><stop offset="0" stopColor="#ffd9a0" stopOpacity=".7" /><stop offset="1" stopColor="#ffb060" stopOpacity="0" /></radialGradient>
          <clipPath id="w8c"><rect x={CX - 118} y={-10} width={236} height={tip - 170} /></clipPath>
        </defs>
        {[0, 1].map((k) => <g key={k} transform={`translate(0 ${off + k * PER})`}>
          {LAY.map((l, i) => <g key={i} transform={`translate(0 ${l.y})`}><path d={`${DW[i]}V${310}H-20Z`} fill={l.c} /><path d={DW[i]} fill="none" stroke="#fff0cc" strokeOpacity={0.28} strokeWidth={5} /><path d={DW[i]} transform="translate(0 86)" fill="none" stroke="#3b1d12" strokeOpacity={0.14} strokeWidth={9} strokeDasharray="70 26 20 34" /></g>)}
          {ST.map((s, i) => <path key={i} transform={`translate(${s.x} ${s.y}) rotate(${s.a}) scale(${s.s / 20})`} d="M-20 4L-8 -14L14 -12L21 6L4 17Z" fill={s.c} opacity={0.35 + s.k * 0.4} />)}
          {OB.map((o, i) => <g key={i} transform={`translate(${o.x} ${o.y}) scale(1.25)`}><Ob k={o.k} /></g>)}
        </g>)}
        <rect width={W} height={H} fill="url(#w8v)" />
        <path d={`M${CX - 132} -10V${tip - 150}Q${CX} ${tip - 60} ${CX + 132} ${tip - 150}V-10Z`} fill="url(#w8t)" />
        {Array.from({length: 13}, (_, i) => { const y = ((i * 108 - t * PER) % 1404 + 1404) % 1404 - 120; return y < tip - 170 ? <g key={i} fill="#5a3324"><path d={`M${CX - 134} ${y}l24 14l-24 34Z`} /><path d={`M${CX + 134} ${y + 50}l-24 14l24 34Z`} /></g> : null; })}
        <circle cx={CX} cy={tip + 40} r={330 + 30 * wave(t, 8)} fill="url(#w8g)" />
        <g transform={`translate(${sh} ${wave(t, 20) * 5})`}>
          <rect x={CX - 78} y={-20} width={156} height={tip - 150} fill="url(#w8a)" />
          <g clipPath="url(#w8c)">{Array.from({length: 9}, (_, i) => { const y = -140 + ((i / 9 + t * 8 / 9 * 2) % 1) * 1080; return <g key={i}><path d={`M${CX - 112} ${y + 58}Q${CX} ${y + 78} ${CX + 112} ${y - 10}V${y + 24}Q${CX} ${y + 112} ${CX - 112} ${y + 90}Z`} fill="url(#w8a)" /><path d={`M${CX - 112} ${y + 58}Q${CX} ${y + 78} ${CX + 112} ${y - 10}`} stroke="#ffc1b0" strokeWidth={5} fill="none" /></g>; })}</g>
          <path d={`M${CX - 236} ${tip - 190}H${CX + 236}L${CX} ${tip + 78}Z`} fill="url(#w8a)" stroke="#6d0f12" strokeWidth={6} strokeLinejoin="round" />
          <path d={`M${CX - 236} ${tip - 190}H${CX + 236}L${CX + 214} ${tip - 164}H${CX - 214}Z`} fill="#ffb4a2" opacity={0.8} />
          {[0, 1, 2, 3].map((i) => { const u = (i / 4 + t * 8) % 1, w = 236 * (1 - u), y = tip - 160 + u * 230; return <path key={i} d={`M${CX - w * 0.96} ${y - 12}Q${CX} ${y + 34 * (1 - u)} ${CX + w * 0.9} ${y + 14}`} stroke="#7c1014" strokeWidth={9 * (1 - u * 0.6)} fill="none" opacity={Math.sin(u * Math.PI)} />; })}
        </g>
        {DEB.map((q, i) => { const u = (t * q.n + q.a) % 1, x = CX + q.d * (60 + u * 330 * q.v), y = tip + 50 - Math.abs(q.a) * 120 - Math.sin(u * Math.PI) * 150 * q.v + u * 110; return <path key={i} transform={`translate(${x} ${y}) rotate(${u * 420 * q.d}) scale(${(q.s / 14) * Math.sin(u * Math.PI)})`} d="M-14 4L-4 -12L12 -7L9 11Z" fill={q.c} stroke="#4a281b" strokeWidth={2} />; })}
      </svg>
    </AbsoluteFill>
  );
};
