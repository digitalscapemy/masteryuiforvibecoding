import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Retro 70-an: wang kertas generik berpusar dan terpotong dalam pengisar dapur; badan bergegar, lampu berkelip. */
const r = mulberry32(160), CX = 640, BY = 690;
const NT = Array.from({length: 30}, (_, i) => ({a: r() * TAU, h: r(), k: 3 + Math.floor(r() * 3), rr: r() * 360, s: 0.5 + r() * 0.55, n: 1 + Math.floor(r() * 3), c: ['#7fae6b', '#5f9560', '#a9c77e'][i % 3]}));
const SC = Array.from({length: 60}, () => ({a: r() * TAU, h: r(), k: 5 + Math.floor(r() * 4), s: 0.6 + r(), c: ['#7fae6b', '#e9e2b8', '#4b7d50'][Math.floor(r() * 3)]}));
const wid = (h: number) => 118 + 104 * h;
export const W060BlenderCash: React.FC = () => {
  const t = useT(), vib = 3.6 * wave(t, 100), vy = 2.4 * wave(t, 130);
  const it = [...NT.map((n, i) => ({...n, i, q: 0})), ...SC.map((n, i) => ({...n, i: i + 100, q: 1, n: 2, rr: i * 47}))].map((n) => { const u = (n.h + t * n.n) % 1, hh = 0.06 + 0.86 * (0.5 - 0.5 * Math.cos(u * TAU)), a = n.a + t * TAU * n.k, z = Math.cos(a), R = wid(hh) * (0.42 + 0.46 * hh) * 0.94; return {...n, z, x: R * Math.sin(a), y: -hh * 420 + 28 * z, rot: n.rr + t * 360 * n.k + 30 * Math.sin(a * 2)}; }).sort((a, b) => a.z - b.z);
  return (
    <AbsoluteFill style={{background: '#f3d9a4'}}>
      <svg width={W} height={H}>
        <defs><clipPath id="w60j"><path d={`M${CX - 222} 170H${CX + 222}L${CX + 118} 640H${CX - 118}Z`} /></clipPath></defs>
        {[0, 1, 2, 3, 4].map((i) => <path key={i} d={`M0 ${1010 - i * 74}H${900 - i * 74}A370 370 0 0 0 ${1270 - i * 74} 640V0`} fill="none" stroke={['#7a3b1e', '#c4532a', '#e88a2e', '#f2b84b', '#2f8f86'][i]} strokeWidth={62} />)}
        <rect y={920} width={W} height={160} fill="#7a3b1e" /><rect y={920} width={W} height={20} fill="#9c5229" />{Array.from({length: 24}, (_, i) => <path key={i} d={`M${i * 84} 980q20 -22 42 0t42 0`} fill="none" stroke="#6a3119" strokeWidth={8} />)}
        <ellipse cx={CX + 20} cy={934} rx={270} ry={20} fill="#4b2210" opacity={0.6} />
        <g transform={`translate(${vib} ${vy})`}>
          <path d={`M${CX + 214} 230h70a34 34 0 0 1 34 34v196a34 34 0 0 1 -34 34h-128`} fill="none" stroke="#2f8f86" strokeWidth={40} strokeLinejoin="round" /><path d={`M${CX + 222} 218h62a42 42 0 0 1 38 28`} fill="none" stroke="#6cc2b6" strokeWidth={8} strokeLinecap="round" />
          <path d={`M${CX - 232} 160H${CX + 232}L${CX + 124} 650H${CX - 124}Z`} fill="#fbf1d8" opacity={0.82} />
          <g clipPath="url(#w60j)">
            <path d={`M${CX - 230} ${300 + 12 * wave(t, 3)}Q${CX - 90} ${350 + 10 * wave(t, 2)} ${CX} ${440 + 14 * wave(t, 4)}Q${CX + 90} ${350 + 10 * wave(t, 2, 0.3)} ${CX + 230} ${300 + 12 * wave(t, 3, 0.5)}V660H${CX - 230}Z`} fill="#cfe0a8" opacity={0.75} />
            {[0, 1, 2, 3, 4].map((i) => <path key={i} d={`M${CX - 210 + i * 18} ${340 + i * 58}Q${CX} ${400 + i * 58 + 14 * wave(t, 5, i * 0.2)} ${CX + 210 - i * 18} ${340 + i * 58}`} fill="none" stroke="#fff" strokeWidth={9} strokeLinecap="round" strokeDasharray="70 60" strokeDashoffset={-t * 130 * (14 + i * 2)} opacity={0.75} />)}
            {it.map((n) => <g key={n.i} transform={`translate(${CX + n.x} ${620 + n.y}) rotate(${n.rot}) scale(${(0.72 + 0.28 * n.z) * n.s})`}>{n.q ? <path d="M-22 -8L4 -13L24 -2L10 13L-16 9Z" fill={n.c} /> : <g><rect x={-82} y={-40} width={164} height={80} rx={7} fill={n.c} /><rect x={-70} y={-29} width={140} height={58} rx={4} fill="none" stroke="#eef0c8" strokeWidth={5} /><circle r={19} fill="#eef0c8" /><circle r={9} fill={n.c} /><path d="M-82 -40L-60 -26L-70 -10L-52 6L-72 22L-82 40Z" fill="#cfe0a8" /></g>}</g>)}
          </g>
          <g transform={`translate(${CX} 628)`}>{[0, 1].map((k) => { const a = t * TAU * 30 + k * Math.PI / 2, x = Math.cos(a) * 96; return <path key={k} d={`M${-x} ${k ? -20 : 0}L0 ${-12}L${x} ${k ? 0 : -20}L0 6Z`} fill={k ? '#8fa3a8' : '#d9e4e6'} />; })}<ellipse rx={98} ry={16} fill="#d9e4e6" opacity={0.35} /><rect x={-12} y={-20} width={24} height={34} rx={6} fill="#5d7074" /></g>
          <path d={`M${CX - 232} 160H${CX + 232}L${CX + 124} 650H${CX - 124}Z`} fill="none" stroke="#fff" strokeWidth={13} strokeLinejoin="round" /><path d={`M${CX - 186} 212L${CX - 108} 590`} stroke="#fff" strokeWidth={19} strokeLinecap="round" opacity={0.85} />
          {[0, 1, 2, 3].map((i) => <path key={i} d={`M${CX + 178 - i * 21} ${260 + i * 92}h-36`} stroke="#c4532a" strokeWidth={9} strokeLinecap="round" />)}
          <rect x={CX - 250} y={112} width={500} height={54} rx={20} fill="#c4532a" /><rect x={CX - 78} y={70} width={156} height={54} rx={20} fill="#c4532a" /><rect x={CX - 230} y={122} width={300} height={11} rx={5} fill="#ee8a5c" />
          <path d={`M${CX - 140} 646h280l66 250a30 30 0 0 1 -28 34H${CX - 178}a30 30 0 0 1 -28 -34Z`} fill="#e88a2e" /><path d={`M${CX + 60} 646h80l66 250a30 30 0 0 1 -28 34h-96Z`} fill="#c96f1d" /><rect x={CX - 152} y={640} width={304} height={30} rx={12} fill="#7a3b1e" /><path d={`M${CX - 126} 690l-44 190`} stroke="#ffc27a" strokeWidth={13} strokeLinecap="round" />
          <circle cx={CX} cy={800} r={62} fill="#7a3b1e" /><circle cx={CX} cy={800} r={49} fill="#f3d9a4" /><g transform={`rotate(${58 + 8 * wave(t, 8)} ${CX} 800)`}><rect x={CX - 7} y={756} width={14} height={48} rx={7} fill="#c4532a" /></g>{[-120, 120].map((x, i) => <circle key={x} cx={CX + x} cy={860} r={17} fill={wave(t, 10, i * 0.5) > 0 ? '#fff0b0' : '#9c5229'} />)}
        </g>
        {Array.from({length: 14}, (_, i) => { const u = (t * 3 + i / 14) % 1, d = i % 2 ? 1 : -1, x = CX + d * (120 + 420 * u), y = 120 - 330 * Math.sin(u * Math.PI) * 0.35 + 900 * u * u * 0.86; return <path key={i} transform={`translate(${x} ${y}) rotate(${u * 720 + i * 50}) scale(${Math.min(1, u * 8) * (u > 0.9 ? (1 - u) * 10 : 1)})`} d="M-22 -10L6 -14L24 0L4 14L-20 9Z" fill={i % 3 ? '#7fae6b' : '#4b7d50'} />; })}
      </svg>
    </AbsoluteFill>
  );
};
