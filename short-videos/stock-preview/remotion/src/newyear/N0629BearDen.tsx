import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

const cl = (v: number, a = 0, b = 1) => Math.max(a, Math.min(b, v));
const ss = (a: number, b: number, v: number) => { const q = Math.max(0, Math.min(1, (v - a) / (b - a))); return q * q * (3 - 2 * q); };
const md = (v: number, m = 1) => ((v % m) + m) % m;
const r = mulberry32(629);
const ST = Array.from({length: 90}, () => [r() * W, 520 + r() * 560, 5 + r() * 18, r()]);
const RT = [[300, 520, 90], [700, 505, -60], [1250, 500, 70], [1660, 520, -80]];
/** Beruang tidur dalam sarang bawah tanah sementara tunas kembang di atas salji. */
export const N0629BearDen: React.FC = () => {
  const t = useT();
  const br = wave(t, 2), T = md(t + 0.6), k = 0.001 + 0.999 * ss(0.05, 0.45, T) * (1 - ss(0.8, 0.98, T)), sun = 0.5 - 0.5 * Math.cos(TAU * T);
  return (
    <AbsoluteFill style={{background: '#cfe4ef'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
<defs><linearGradient id="g" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#a9cfe6" /><stop offset="1" stopColor="#fdeedd" /></linearGradient><linearGradient id="e" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#8a5a36" /><stop offset="1" stopColor="#3f2414" /></linearGradient><radialGradient id="d" cx="0.5" cy="0.35" r="0.7"><stop offset="0" stopColor="#8a5f3a" /><stop offset="1" stopColor="#2b170c" /></radialGradient><radialGradient id="b" cx="0.4" cy="0.25" r="0.9"><stop offset="0" stopColor="#a8693a" /><stop offset="1" stopColor="#5c3317" /></radialGradient><radialGradient id="s"><stop offset="0" stopColor="#fff6c8" stopOpacity="0.9" /><stop offset="1" stopColor="#fff6c8" stopOpacity="0" /></radialGradient></defs>
<rect width={W} height={H} fill="url(#g)" /><circle cx={360} cy={210} r={250 + sun * 60} fill="url(#s)" /><circle cx={360} cy={210} r={70} fill="#fff3c2" />
<path d="M0 420L240 300L460 400L760 270L1040 400L1400 290L1680 390L1920 310V560H0Z" fill="#dcebf3" />{[[120, 1], [520, 0.8], [1120, 0.75], [1540, 1.1], [1800, 0.9]].map(([x, s], i) => <g key={i} transform={`translate(${x} 480) scale(${s})`}><rect x={-10} y={-40} width={20} height={60} fill="#6b4630" />{[0, 1, 2].map((j) => <g key={j}><path d={`M${-90 + j * 20} ${-30 - j * 70}L0 ${-170 - j * 60}L${90 - j * 20} ${-30 - j * 70}Z`} fill="#4f7d6c" /><path d={`M${-44 + j * 10} ${-100 - j * 66}L0 ${-170 - j * 60}L${44 - j * 10} ${-100 - j * 66}Q0 ${-80 - j * 66} ${-44 + j * 10} ${-100 - j * 66}Z`} fill="#fff" /></g>)}</g>)}
<path d="M0 500Q480 460 960 480T1920 490V1080H0Z" fill="url(#e)" /><path d="M0 720Q600 680 1200 730T1920 700V1080H0Z" fill="#4e2d19" opacity={0.6} />{ST.map(([x, y, q, c], i) => <ellipse key={i} cx={x} cy={y} rx={q} ry={q * 0.7} fill={c > 0.5 ? '#a97c54' : '#35200f'} opacity={0.7} />)}
{RT.map(([x, y, d], i) => <path key={i} d={`M${x} ${y}q${d * 0.2} 80 ${d} 130t${-d * 0.3} 130M${x} ${y + 50}q${-d * 0.5} 40 ${-d * 0.8} 90`} stroke="#c69a6b" strokeWidth={9} fill="none" strokeLinecap="round" />)}
<path d="M470 800C470 640 680 590 960 590C1250 590 1450 650 1450 800C1450 950 1240 1000 960 1000C680 1000 470 950 470 800Z" fill="url(#d)" /><path d="M520 900Q960 980 1400 900Q1330 996 960 1000Q600 996 520 900Z" fill="#c9a04e" />{Array.from({length: 46}, (_, i) => <path key={i} d={`M${540 + i * 19} ${940 + Math.sin(i) * 20}l${20 + (i % 3) * 10} ${-14 + (i % 5) * 7}`} stroke={i % 2 ? '#e6c677' : '#9c7630'} strokeWidth={5} />)}
<g transform="translate(960 830)"><path d={`M-330 90C-360 ${-60 - br * 8} -210 ${-170 - br * 18} -20 ${-166 - br * 18}C170 ${-160 - br * 14} 300 -70 310 90Q0 130 -330 90Z`} fill="url(#b)" /><path d="M-300 92Q-330 40 -270 20Q-200 20 -190 96Z" fill="#7a4522" /><circle cx={-312} cy={30} r={26} fill="#7a4522" /><g transform={`translate(210 ${24 - br * 4}) rotate(${6 + br * 1.5})`}><circle cx={-64} cy={-78} r={34} fill="#7a4522" /><circle cx={-64} cy={-76} r={18} fill="#c98e5a" /><circle cx={62} cy={-84} r={34} fill="#7a4522" /><circle cx={62} cy={-82} r={18} fill="#c98e5a" /><ellipse rx={112} ry={92} fill="url(#b)" /><ellipse cx={34} cy={30} rx={58} ry={42} fill="#dcae7c" /><ellipse cx={50} cy={10} rx={22} ry={15} fill="#1d0f08" /><path d="M-62 -10q20 16 40 0M40 -22q18 14 36 0" stroke="#1d0f08" strokeWidth={7} fill="none" strokeLinecap="round" /><path d={`M50 26v12q-14 ${14 + br * 3} -30 4`} stroke="#1d0f08" strokeWidth={5} fill="none" /></g><path d="M60 96Q110 30 250 74Q300 96 250 112H80Z" fill="#8a5028" /></g>
{[0, 1, 2].map((i) => { const u = md(t * 2 + i / 3); return <circle key={i} cx={1260 + u * 70} cy={800 - u * 150} r={9 + u * 22} fill="none" stroke="#ffeec9" strokeWidth={5} opacity={Math.sin(Math.PI * u) * 0.8} />; })}
<path d="M0 470Q240 430 480 462T960 452T1440 462T1920 450V520Q1700 540 1440 520T960 528T480 524T0 530Z" fill="#fff" /><path d="M860 458Q960 ${440} 1060 456L1030 500Q960 522 890 500Z" fill="#8a5a36" opacity={k} />
<g transform={`translate(960 500)`}><path d={`M0 20Q${wave(t, 2) * 6} ${-60 * k} ${wave(t, 2) * 8} ${-10 - 170 * k}`} stroke="#4c9a4a" strokeWidth={15} fill="none" strokeLinecap="round" />{[-1, 1].map((s) => <path key={s} transform={`translate(${wave(t, 2) * 6} ${-80 * k}) scale(${s * k} ${k}) rotate(${-20 - 10 * k})`} d="M0 0Q50 -70 140 -50Q100 20 0 0Z" fill={s > 0 ? '#7cc95a' : '#5fb14c'} />)}<g transform={`translate(${wave(t, 2) * 8} ${-10 - 176 * k}) scale(${ss(0.5, 1, k)})`}>{Array.from({length: 7}, (_, i) => <ellipse key={i} cy={-30} rx={17} ry={34} fill={i % 2 ? '#ffb3c8' : '#ff8fb0'} transform={`rotate(${i * 51.4})`} />)}<circle r={18} fill="#ffd24a" /></g></g>
{Array.from({length: 26}, (_, i) => { const u = md(i * 0.217 + t); return <circle key={i} cx={(i * 283) % 1920 + wave(u, 2, i * 0.2) * 30} cy={u * 480 - 10} r={5 + (i % 3) * 2} fill="#fff" opacity={cl((1 - u) * 6)} />; })}
      </svg>
    </AbsoluteFill>
  );
};
