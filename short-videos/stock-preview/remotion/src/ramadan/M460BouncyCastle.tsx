import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Istana lompat kembung berbentuk masjid: tiub angin beralun dan bola warna melantun di dalamnya. */
const CX = 960, BY = 930;
const st = (R: number, q: number, n: number) => 'M' + Array.from({length: n * 2}, (_, i) => { const a = (i / (n * 2)) * TAU - Math.PI / 2, k = i % 2 ? R * q : R; return `${(Math.cos(a) * k).toFixed(1)} ${(Math.sin(a) * k).toFixed(1)}`; }).join('L') + 'Z';
const BALL = (() => { const r = mulberry32(17), c = ['#ff5a4e', '#ffd03f', '#3fb8e8', '#7bd05a', '#ff8fc0']; return Array.from({length: 15}, (_, i) => ({x: -330 + (i / 14) * 660 + (r() - 0.5) * 30, k: 5 + Math.floor(r() * 4), p: r(), h: 110 + r() * 260, s: 25 + r() * 15, c: c[i % 5], d: (r() - 0.5) * 60})); })();
const GRS = (() => { const r = mulberry32(5); return Array.from({length: 120}, () => ({x: r() * W, y: 940 + r() * 130, h: 16 + r() * 28, p: r()})); })();

export const M460BouncyCastle: React.FC = () => {
  const t = useT();
  const jolt = BALL.reduce((s, b) => { const u = (t * b.k + b.p) % 1; return s + Math.exp(-((Math.min(u, 1 - u) / 0.05) ** 2)); }, 0) / 5;
  /** Anjakan mendatar dan tegak ikut ketinggian. */
  const sw = (y: number, p = 0) => (Math.max(0, BY - y) / 700) ** 1.4 * (15 * wave(t, 2, p) + 6 * wave(t, 5, p)), by = (y: number) => (Math.max(0, BY - y) / 700) * 8 * wave(t, 5, 0.2);
  const tube = (x: number, y: number, w: number, h: number, g: string, k: string, p = 0) => { const X = x + sw(y, p), Y = y + by(y), b = 5 * wave(t, 5, y / 300); return <g key={k}><rect x={X - w / 2 - b / 2} y={Y - h / 2} width={w + b} height={h} rx={h / 2} fill={`url(#${g})`} /><rect x={X - w / 2 + h * 0.4} y={Y - h * 0.32} width={w - h * 0.8} height={h * 0.16} rx={h * 0.08} fill="#fff" opacity={0.6} /></g>; };
  const dome = (x: number, y: number, s: number, g: string, k: string, p = 0) => { const X = x + sw(y, p), Y = y + by(y), q = 1 + 0.03 * wave(t, 5, p + 0.3); return <g key={k} transform={`translate(${X} ${Y}) rotate(${sw(y, p) * 0.22}) scale(${s * q} ${s / q})`}><path d="M-100 0C-136 -84 -46 -124 0 -196C46 -124 136 -84 100 0Q0 26 -100 0Z" fill={`url(#${g})`} />{[-58, 0, 58].map((a) => <path key={a} d={`M${a} ${10 - Math.abs(a) * 0.08}C${a * 1.45} -86 ${a * 0.55} -126 0 -190`} stroke="#000" strokeWidth={5} fill="none" opacity={0.12} />)}<path d="M-82 -26C-96 -76 -52 -104 -28 -134" stroke="#fff" strokeWidth={15} fill="none" strokeLinecap="round" opacity={0.65} /><path d="M0 -196V-214" stroke="#e09a1f" strokeWidth={10} /><path transform="translate(0 -246)" d="M9 -30A32 32 0 1 0 30 17A26 26 0 1 1 9 -30Z" fill="#ffd03f" stroke="#e09a1f" strokeWidth={4} /></g>; };
  const col = (x: number, n: number, y0: number, w: number, gs: string[], k: string, p = 0) => Array.from({length: n}, (_, i) => tube(x, y0 - i * 56, w - i * 1.5, 66, gs[i % gs.length], `${k}${i}`, p));
  return (
    <AbsoluteFill style={{background: '#7ecbf2'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs>
          <linearGradient id="sk" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#4fb0ea" /><stop offset="1" stopColor="#d9f3fb" /></linearGradient>
          {([['r', '#ff8a7a', '#f0463e', '#a81f22'], ['y', '#ffec9a', '#ffc72e', '#c98a10'], ['b', '#8fdcff', '#2f9fe0', '#15619a'], ['g', '#b8ee8a', '#67c247', '#2f7f28'], ['w', '#ffffff', '#f3efe6', '#b9b3c4']] as string[][]).map(([i, a, b, c]) => <linearGradient key={i} id={i} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor={a} /><stop offset=".45" stopColor={b} /><stop offset="1" stopColor={c} /></linearGradient>)}
          <linearGradient id="gr" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#8fd45a" /><stop offset="1" stopColor="#3f8f3a" /></linearGradient><linearGradient id="ins" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#1f5f96" /><stop offset="1" stopColor="#3f94cf" /></linearGradient><radialGradient id="bs" cx=".35" cy=".28" r=".8"><stop offset="0" stopColor="#fff" stopOpacity=".85" /><stop offset=".3" stopColor="#fff" stopOpacity=".1" /><stop offset="1" stopColor="#1a0a20" stopOpacity=".42" /></radialGradient>
        </defs>
        <rect width={W} height={H} fill="url(#sk)" />
        {[[260, 200, 1.2, 0], [1640, 150, 1.4, 0.4], [1500, 420, 0.8, 0.7]].map(([x, y, s, p], i) => <path key={i} transform={`translate(${x + 26 * wave(t, 1, p)} ${y}) scale(${s})`} d="M-120 30C-150 24 -150 -18 -108 -16C-104 -58 -44 -66 -26 -32C-4 -66 60 -56 60 -14C108 -22 120 26 86 30Z" fill="#fff" opacity={0.92} />)}
        <path d="M0 860Q500 780 1000 850T1920 830V1080H0Z" fill="#a9dd7a" /><path d="M0 900Q600 860 1200 905T1920 890V1080H0Z" fill="url(#gr)" />
        {GRS.map((g, i) => <path key={i} d={`M${g.x} ${g.y}q${4 * wave(t, 2, g.p)} ${-g.h * 0.6} ${9 * wave(t, 2, g.p)} ${-g.h}`} stroke="#2f7a30" strokeWidth={4} strokeLinecap="round" fill="none" opacity={0.55} />)}
        <ellipse cx={CX} cy={BY + 36} rx={650} ry={36} fill="#1f4f22" opacity={0.4} />
        <g transform="translate(106 108) scale(.89)">
        <path d={`M${CX - 400} ${BY - 20}L${CX - 380 + sw(470)} ${470 + by(470)}H${CX + 380 + sw(470)}L${CX + 400} ${BY - 20}Z`} fill="url(#ins)" />{Array.from({length: 9}, (_, i) => { const x = -340 + i * 85; return <path key={i} d={`M${CX + x} ${BY - 40}Q${CX + x + sw(600)} 680 ${CX + x + sw(480)} ${480 + by(480)}`} stroke="#fff" strokeWidth={5} opacity={0.17} fill="none" />; })}
        {tube(CX, 474, 800, 74, 'r', 'top')}{tube(CX, 418, 640, 66, 'y', 'top2')}
        {dome(CX, 396, 1.62, 'g', 'dm')}
        {/* bola */}
        {BALL.map((b, i) => { const u = (t * b.k + b.p) % 1, y = BY - 96 - b.s - 4 * u * (1 - u) * b.h, n = Math.min(u, 1 - u), sq = 0.24 * Math.exp(-((n / 0.04) ** 2)); return <g key={i} transform={`translate(${CX + b.x + b.d * wave(t, 1, b.p)} ${y + sq * b.s}) scale(${1 + sq} ${1 - sq})`}><circle r={b.s} fill={b.c} /><g transform={`rotate(${360 * (t * 2 + b.p)})`}><path d={st(b.s * 0.6, 0.46, 5)} fill="#fff" opacity={0.9} /></g><circle r={b.s} fill="url(#bs)" /></g>; })}
        {/* lantai hadapan + tangga */}
        {tube(CX, BY - 58 + jolt * 5, 860, 92, 'b', 'f1')}{tube(CX, BY + 2, 960, 84, 'y', 'f2')}
        {[-1, 1].map((d) => <g key={d}>{col(CX + d * 436, 9, BY - 6, 128, ['r', 'w'], `c${d}`, d * 0.06)}{tube(CX + d * 436, BY - 6 - 9 * 56 - 6, 160, 58, 'y', `cp${d}`, d * 0.06)}{dome(CX + d * 436, BY - 6 - 9 * 56 - 34, 0.68, 'b', `d${d}`, d * 0.06)}</g>)}
        {/* lengkung pintu hadapan */}
        <g transform={`translate(${CX + sw(560) * 0.7} ${by(560)})`}><path d="M-300 836V640C-300 540 -110 560 0 470C110 560 300 540 300 640V836" transform="translate(0 30)" stroke="#a81f22" strokeWidth={70} fill="none" strokeLinecap="round" /><path d="M-300 836V640C-300 540 -110 560 0 470C110 560 300 540 300 640V836" transform="translate(0 24)" stroke="#f0463e" strokeWidth={66} fill="none" strokeLinecap="round" /><path d="M-300 836V640C-300 540 -110 560 0 470C110 560 300 540 300 640V836" transform="translate(-6 10)" stroke="#ff9a8a" strokeWidth={18} fill="none" strokeLinecap="round" opacity={0.85} />{[[-300, 740], [-262, 610], [-140, 566], [140, 566], [262, 610], [300, 740]].map(([x, y], i) => <path key={i} d={st(20, 0.46, 5)} transform={`translate(${x} ${y + 20}) rotate(${10 * wave(t, 2, i * 0.2)})`} fill="#ffe07a" />)}</g>
        <path d={`M${CX - 116} ${BY + 34}Q${CX} ${BY + 6} ${CX + 116} ${BY + 34}L${CX + 160} ${BY + 104}Q${CX} ${BY + 126} ${CX - 160} ${BY + 104}Z`} fill="url(#g)" /><path d={`M${CX - 126} ${BY + 56}Q${CX} ${BY + 32} ${CX + 126} ${BY + 56}M${CX - 142} ${BY + 80}Q${CX} ${BY + 60} ${CX + 142} ${BY + 80}`} stroke="#2f7f28" strokeWidth={5} fill="none" opacity={0.6} />
        {[-1, 1].map((d) => <path key={d} d={`M${CX + d * 470} ${BY - 470}L${CX + d * 720} ${BY + 40}`} stroke="#fff" strokeWidth={4} opacity={0.8} />)}{[-1, 1].map((d) => <path key={d} d={`M${CX + d * 720} ${BY + 46}l${-d * 8} -26`} stroke="#7a5230" strokeWidth={12} strokeLinecap="round" />)}</g>
      </svg>
    </AbsoluteFill>
  );
};
