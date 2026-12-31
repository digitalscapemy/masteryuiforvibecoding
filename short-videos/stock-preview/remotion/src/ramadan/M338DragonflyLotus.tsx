import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, useT, W, wave} from '../lib';

/** Pepatung art nouveau: garis lentur berubah tebal, sayap mengipas laju, teratai dan daun beralun. */
const K = '#1f3d36';
const Fill: React.FC<{d: string; f: string; w?: number; o?: number}> = ({d, f, w = 5, o = 1}) => <path d={d} fill={f} stroke={K} strokeWidth={w} strokeLinejoin="round" opacity={o} />;
const Wing: React.FC<{l: number; w: number}> = ({l, w}) => <g><path d={`M0 0C${l * 0.24} ${-w} ${l * 0.8} ${-w * 1.05} ${l} ${-w * 0.2}C${l * 1.03} ${w * 0.3} ${l * 0.6} ${w * 0.62} 0 0Z`} fill="url(#wg)" stroke={K} strokeWidth={4.5} /><path d={`M0 0C${l * 0.3} ${-w * 0.5} ${l * 0.7} ${-w * 0.6} ${l} ${-w * 0.2}M0 0C${l * 0.34} ${-w * 0.1} ${l * 0.7} ${-w * 0.1} ${l * 0.93} ${w * 0.16}`} stroke={K} strokeWidth={2.6} fill="none" />{Array.from({length: 11}, (_, i) => { const u = 0.14 + i * 0.075; return <path key={i} d={`M${l * u} ${-w * 0.8 * Math.sin(Math.PI * Math.min(1, u * 0.86 + 0.08))}Q${l * (u + 0.03)} ${-w * 0.2} ${l * u} ${w * 0.4 * Math.sin(Math.PI * u)}`} stroke={K} strokeWidth={1.8} fill="none" opacity={0.6} />; })}<path d={`M${l * 0.86} ${-w * 0.72}L${l * 0.95} ${-w * 0.42}L${l * 0.9} ${-w * 0.36}L${l * 0.82} ${-w * 0.7}Z`} fill="#c9793a" stroke={K} strokeWidth={2} /></g>;
const Lotus: React.FC<{s: number; t: number; ph: number; c: string[]}> = ({s, t, ph, c}) => { const o = 0.5 + 0.5 * wave(t, 1, ph); return <g transform={`scale(${s})`}>
  {[3, 2, 1].map((k) => [-1, 1].map((q) => <g key={`${k}${q}`} transform={`rotate(${q * (k * 19 + o * k * 5)})`}><Fill d="M0 10C-52 -30 -46 -130 0 -190C46 -130 52 -30 0 10Z" f={c[k % 2]} /><path d="M0 -6C-14 -60 -12 -120 0 -168M0 -6C14 -60 12 -120 0 -168" stroke={K} strokeWidth={1.8} fill="none" opacity={0.5} /></g>))}
  <Fill d="M0 14C-46 -24 -42 -110 0 -166C42 -110 46 -24 0 14Z" f={c[2]} /><path d="M0 0V-146M0 0C-20 -40 -20 -90 0 -146M0 0C20 -40 20 -90 0 -146" stroke={K} strokeWidth={1.8} fill="none" opacity={0.5} />
  {[-1, 1].map((q) => <g key={q} transform={`rotate(${q * (64 + o * 8)})`}><Fill d="M0 12C-34 -10 -34 -90 0 -140C34 -90 34 -10 0 12Z" f={c[0]} /></g>)}<Fill d="M-46 4Q0 40 46 4Q30 30 0 34Q-30 30 -46 4Z" f="#8fae6a" /></g>; };
export const M338DragonflyLotus: React.FC = () => {
  const t = useT(), dx = 1180 + wave(t, 1) * 90, dy = 380 + wave(t, 2, 0.1) * 40, rot = -24 + wave(t, 1, 0.25) * 9, fl = wave(t, 40), f2 = wave(t, 40, 0.3), sw = (p: number) => wave(t, 1, p) * 20;
  const stemPath = (x: number, y0: number, x1: number, y1: number, p: number) => `M${x} ${y0}C${x - 60 + sw(p) * 0.3} ${y0 - (y0 - y1) * 0.35} ${x1 + 80 + sw(p)} ${y1 + (y0 - y1) * 0.35} ${x1 + sw(p)} ${y1}`;
  const L: [number, number, number, number, number, number, string[]][] = [[470, 1100, 420, 600, 1.3, 0, ['#f2b8a8', '#e8927e', '#fbe0cf']], [820, 1100, 900, 800, 0.8, 0.3, ['#f7d9a8', '#eebf78', '#fff3d6']], [1640, 1100, 1700, 700, 1.05, 0.55, ['#f2b8a8', '#e8927e', '#fbe0cf']]];
  return (
    <AbsoluteFill style={{background: '#f4ead0'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs><linearGradient id="wg" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#bfe0cf" stopOpacity="0.85" /><stop offset="1" stopColor="#f6fbe8" stopOpacity="0.6" /></linearGradient><linearGradient id="b" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#f7efd8" /><stop offset="1" stopColor="#dfe3c0" /></linearGradient></defs>
        <rect width={W} height={H} fill="url(#b)" />
        {/* bulatan nouveau + sabit */}
        <circle cx={1180} cy={420} r={350} fill="#e9c98a" stroke={K} strokeWidth={6} /><circle cx={1180} cy={420} r={326} fill="#f3dca8" stroke={K} strokeWidth={2.5} />
        {Array.from({length: 48}, (_, i) => <g key={i} transform={`translate(1180 420) rotate(${i * 7.5 + 7.5 * t})`}><path d={`M0 -340A3 3 0 0 1 0 -334`} stroke={K} strokeWidth={6} strokeLinecap="round" /></g>)}
        <path transform="translate(1180 420) scale(2.5)" d="M34 -80A88 88 0 1 0 80 36A71 71 0 1 1 34 -80Z" fill="#fbf4df" stroke={K} strokeWidth={1.8} />
        {/* rambut air: garis mengalir panjang */}
        {Array.from({length: 13}, (_, i) => { const y = 838 + i * 21, a = 10 + i * 1.7; return <path key={i} d={'M' + Array.from({length: 61}, (_, k) => { const x = -20 + k * 33; return `${x} ${(y + a * Math.sin(TAU * (x / (560 + (i % 3) * 80) - t * (1 + (i % 2)) + i * 0.13))).toFixed(1)}`; }).join('L')} stroke={i % 3 ? '#6f9a86' : K} strokeWidth={i % 3 ? 3 : 4.6} fill="none" opacity={0.75} />; })}
        {/* daun besar */}
        {[[180, 1010, 210, 0.1], [700, 1050, 190, 0.4], [1360, 1030, 220, 0.2], [1850, 1040, 190, 0.7], [1050, 1078, 150, 0.6]].map(([x, y, w, p], i) => { const b = wave(t, 2, p) * 5; return <g key={i} transform={`translate(${x + wave(t, 1, p) * 9} ${y + b})`}><path d={`M${-w} 0C${-w} ${-w * 0.34} ${w} ${-w * 0.34} ${w} 0C${w} ${w * 0.32} ${-w} ${w * 0.32} ${-w} 0Z`} fill={i % 2 ? '#7fae86' : '#5f9a7c'} stroke={K} strokeWidth={5} /><path d={`M${-w * 0.96} ${w * 0.05}C${-w * 0.8} ${w * 0.3} ${w * 0.8} ${w * 0.3} ${w * 0.96} ${w * 0.05}C${w * 0.6} ${w * 0.18} ${-w * 0.6} ${w * 0.18} ${-w * 0.96} ${w * 0.05}Z`} fill="#c3d6a0" />{Array.from({length: 12}, (_, k) => { const a = (k / 12) * TAU + 0.2; return <path key={k} d={`M0 -4Q${w * 0.4 * Math.cos(a) + 10} ${w * 0.1 * Math.sin(a) - 8} ${w * 0.86 * Math.cos(a)} ${w * 0.2 * Math.sin(a)}`} stroke={K} strokeWidth={2.4} fill="none" opacity={0.7} />; })}</g>; })}
        {/* rumput lidi bermata */}
        {[[110, 0.1, 700, 40], [170, 0.2, 560, -30], [250, 0.3, 820, 60], [1780, 0.5, 760, -60], [1860, 0.6, 600, 30], [1560, 0.4, 480, -40]].map(([x, p, h, b], i) => <g key={i}><path d={`M${x - 9} 1100C${x - 6} ${1100 - h * 0.5} ${x + b + sw(p) * 0.6} ${1100 - h * 0.8} ${x + b * 1.6 + sw(p) * 1.3} ${1100 - h}C${x + b + 18 + sw(p) * 0.6} ${1100 - h * 0.76} ${x + 14} ${1100 - h * 0.5} ${x + 11} 1100Z`} fill={i % 2 ? '#8fb07a' : '#4f8a70'} stroke={K} strokeWidth={4} /></g>)}
        {L.map(([x, y0, x1, y1, s, p, c], i) => { const d = stemPath(x, y0, x1, y1, p); return <g key={i}><path d={d} stroke={K} strokeWidth={24} fill="none" /><path d={d} stroke="#6fa37a" strokeWidth={14} fill="none" /><g transform={`translate(${x1 + sw(p)} ${y1}) rotate(${sw(p) * 0.3})`}><Lotus s={s} t={t} ph={p} c={c} /></g></g>; })}
        {/* kuntum */}
        {[[620, 1100, 640, 720, 0.7, 0.2], [1500, 1100, 1480, 830, 0.6, 0.8]].map(([x, y0, x1, y1, s, p], i) => { const d = stemPath(x, y0, x1, y1, p); return <g key={i}><path d={d} stroke={K} strokeWidth={16} fill="none" /><path d={d} stroke="#6fa37a" strokeWidth={8} fill="none" /><g transform={`translate(${x1 + sw(p)} ${y1}) scale(${s}) rotate(${sw(p) * 0.5})`}><Fill d="M0 14C-56 -20 -44 -120 0 -170C44 -120 56 -20 0 14Z" f="#e8927e" w={7} /><path d="M0 12C-10 -40 -30 -90 0 -166M0 12C30 -30 26 -90 0 -166" stroke={K} strokeWidth={4} fill="none" /></g></g>; })}
        {/* bayang pepatung */}
        <ellipse cx={dx - 60} cy={962} rx={150 - wave(t, 2, 0.1) * 14} ry={16} fill={K} opacity={0.2} />
        {/* pepatung */}
        <g transform={`translate(${dx} ${dy}) rotate(${rot}) scale(1.18)`}>
          {[[-1, -26, 300, 62, fl], [-1, 18, 270, 70, f2]].map(([, a, l, w, f], i) => <g key={i} opacity={0.75} transform={`translate(-12 ${i * 26 - 20}) scale(-1 1) rotate(${a + 4}) scale(1 ${0.72 + 0.28 * f})`}><Wing l={l} w={w} /></g>)}
          <path d={`M-8 20C-10 90 ${-26 + wave(t, 2) * 14} 200 ${-60 + wave(t, 2, -0.1) * 30} 330`} stroke={K} strokeWidth={26} fill="none" strokeLinecap="round" /><path d={`M-8 20C-10 90 ${-26 + wave(t, 2) * 14} 200 ${-60 + wave(t, 2, -0.1) * 30} 330`} stroke="#2f9a9a" strokeWidth={16} fill="none" strokeLinecap="round" strokeDasharray="26 7" />
          <Fill d="M0 -54C-34 -44 -38 10 -8 46C26 14 34 -40 0 -54Z" f="#2f9a9a" /><path d="M-22 -20Q0 -6 22 -22M-22 4Q-4 18 18 0" stroke="#e9c98a" strokeWidth={7} fill="none" />
          {[[1, -26, 310, 64, fl], [1, 16, 280, 72, f2]].map(([, a, l, w, f], i) => <g key={i} transform={`translate(12 ${i * 26 - 20}) rotate(${a + 4}) scale(1 ${0.72 + 0.28 * f})`}><Wing l={l} w={w} /></g>)}
          <Fill d="M0 -96C-30 -96 -38 -70 -28 -54Q0 -40 28 -54C38 -70 30 -96 0 -96Z" f="#c9793a" /><circle cx={-20} cy={-80} r={17} fill="#8a2f2a" stroke={K} strokeWidth={4} /><circle cx={20} cy={-80} r={17} fill="#8a2f2a" stroke={K} strokeWidth={4} /><circle cx={-25} cy={-86} r={5} fill="#fff3d6" /><circle cx={15} cy={-86} r={5} fill="#fff3d6" /><path d="M-10 40q-20 20 -14 40M8 40q16 22 8 42" stroke={K} strokeWidth={4} fill="none" />
        </g>
        {/* bingkai cambuk */}
        <path d={`M30 30H${W - 30}V${H - 30}H30Z`} fill="none" stroke={K} strokeWidth={7} />{[[30, 30, 1, 1], [W - 30, 30, -1, 1]].map(([x, y, a, b], i) => <g key={i} transform={`translate(${x} ${y}) scale(${a} ${b})`} fill="none" stroke={K} strokeWidth={6}><path d="M0 230C40 150 20 60 110 60C170 60 170 130 120 130C90 130 90 96 116 98M230 0C150 40 60 20 60 110" /><path d="M0 0L60 60" /></g>)}
      </svg>
    </AbsoluteFill>
  );
};
