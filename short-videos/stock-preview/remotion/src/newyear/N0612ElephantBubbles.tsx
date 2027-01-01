import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, useT, W, wave} from '../lib';

const md = (v: number, m = 1) => ((v % m) + m) % m;
/** Garis tengah digit bulat, kotak 100×160. */
const DP: Record<number, string> = {2: 'M7 46C7 -16 93 -16 93 44C93 82 48 112 6 160H97', 0: 'M50 0C80 0 94 34 94 80S80 160 50 160S6 126 6 80S20 0 50 0Z', 8: 'M50 74C26 74 13 58 13 37S27 0 50 0S87 16 87 37S74 74 50 74C22 74 6 93 6 117S24 160 50 160S94 141 94 117S78 74 50 74Z'};
const YR = [2, 0, 2, 8];
const r = mulberry32(612);
const BL = Array.from({length: 24}, () => [r() * W, r() * 620, 80 + r() * 200, Math.floor(r() * 4)]);
const BUB = [[930, 420, 128], [1185, 300, 122], [1440, 400, 128], [1690, 270, 134]];
const MINI = Array.from({length: 15}, () => [r(), 8 + r() * 24, r()]);
/** Anak gajah meniup buih sabun berisi 2028 dari belalainya di tepi sungai waktu pagi, gaya cat air. */
export const N0612ElephantBubbles: React.FC = () => {
  const t = useT();
  const ear = wave(t, 2) * 7, tr = wave(t, 1) * 5;
  return (
    <AbsoluteFill style={{background: '#e9f3f4'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
<defs><linearGradient id="g" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#cfe7ef" /><stop offset="0.6" stopColor="#fdf3e4" /><stop offset="1" stopColor="#d9e9dc" /></linearGradient>{['#9fd0e0', '#f9cfc0', '#cfe3c0', '#d8cbe8'].map((c, i) => <radialGradient key={i} id={'b' + i}><stop offset="0" stopColor={c} stopOpacity="0.6" /><stop offset="0.8" stopColor={c} stopOpacity="0.35" /><stop offset="1" stopColor={c} stopOpacity="0" /></radialGradient>)}<radialGradient id="e" cx="0.4" cy="0.3" r="0.8"><stop offset="0" stopColor="#c3cfdb" /><stop offset="0.7" stopColor="#8fa1b5" /><stop offset="1" stopColor="#73869d" /></radialGradient><radialGradient id="bb" cx="0.5" cy="0.5" r="0.5"><stop offset="0" stopColor="#fff" stopOpacity="0.25" /><stop offset="0.8" stopColor="#bfe8ff" stopOpacity="0.3" /><stop offset="0.93" stopColor="#ffc6e6" stopOpacity="0.6" /><stop offset="1" stopColor="#8fd0ff" stopOpacity="0.9" /></radialGradient></defs>
<rect width={W} height={H} fill="url(#g)" />{BL.map(([x, y, q, c], i) => <circle key={i} cx={x + wave(t, 1, i * 0.1) * 14} cy={y} r={q} fill={`url(#b${c})`} />)}
<path d="M0 760Q260 640 560 730T1120 700T1920 740V860H0Z" fill="#a9cbb6" opacity={0.7} /><path d="M0 800Q400 720 900 790T1920 780V900H0Z" fill="#83b39c" opacity={0.7} />
<rect y={846} width={W} height={234} fill="#a6d3de" />{Array.from({length: 22}, (_, i) => <path key={i} d={`M${md(i * 197 + t * 2200 * (i % 2 ? 1 : -1), 2200) - 200} ${872 + i * 9.4}q50 -12 100 0t100 0`} stroke="#fff" strokeWidth={5} fill="none" opacity={0.65} />)}
<path d="M-20 1080V900Q180 850 420 880Q640 900 720 990Q700 1060 660 1080Z" fill="#7fa07a" /><path d="M-20 1080V940Q200 900 440 930Q600 950 640 1080Z" fill="#658a64" opacity={0.7} />
<g stroke="#5f7188" strokeWidth={4} strokeLinejoin="round"><path d={`M118 640Q${70 + wave(t, 2) * 20} 720 ${96 + wave(t, 2) * 30} 780`} fill="none" strokeWidth={10} />{[170, 250, 400, 480].map((x, i) => <path key={x} d={`M${x - 42} 760V930Q${x} 950 ${x + 42} 930V760Z`} fill={i % 2 ? '#9fb0c2' : '#7d90a6'} />)}<path d="M110 700C100 540 220 480 360 490C480 500 540 580 530 720C526 800 480 850 320 850C170 850 116 800 110 700Z" fill="url(#e)" />
  <g transform={`rotate(${tr} 520 560)`}><path d={`M560 590C640 640 720 630 742 560C756 510 750 470 772 430L812 440C800 480 808 540 790 590C750 700 640 720 540 680Z`} fill="url(#e)" /><path d="M640 640l10 34M690 624l20 32M730 586l34 18M744 536l42 8M752 486l44 6" fill="none" opacity={0.5} /><ellipse cx={792} cy={434} rx={24} ry={12} fill="#f3b9b0" /></g>
  <circle cx={500} cy={560} r={134} fill="url(#e)" /><g transform={`rotate(${ear} 440 530)`}><path d="M450 440C340 400 270 480 290 580C300 660 370 700 440 660C480 620 490 500 450 440Z" fill="#a8b7c8" /><path d="M430 470C360 450 310 510 326 580C336 630 380 650 420 630C450 600 460 520 430 470Z" fill="#f3b9b0" opacity={0.75} stroke="none" /></g></g>
<circle cx={566} cy={534} r={14} fill="#2b3442" /><circle cx={571} cy={529} r={5} fill="#fff" /><path d="M552 506q16 -12 32 -2" stroke="#5f7188" strokeWidth={5} fill="none" /><ellipse cx={556} cy={590} rx={24} ry={14} fill="#f7a8a0" opacity={0.6} /><path d="M560 660q26 24 56 14" stroke="#5f7188" strokeWidth={5} fill="none" />
{MINI.map(([p, q, k], i) => { const u = md(p + t * 2), x = 795 + tr * -3 + u * 900, y = 420 - u * 380 + wave(u, 2, k) * 50 * u; return <g key={i} opacity={Math.sin(Math.PI * u)}><circle cx={x} cy={y} r={q * (0.4 + u)} fill="url(#bb)" /><circle cx={x - q * 0.3} cy={y - q * 0.3} r={q * 0.15} fill="#fff" /></g>; })}
{BUB.map(([x, y, q], n) => { const sx = 1 + 0.03 * wave(t, 4, n * 0.2); return <g key={n} transform={`translate(${x + wave(t, 1, n * 0.3) * 14} ${y + wave(t, 2, n * 0.22) * 22}) scale(${sx} ${2 - sx})`}><circle r={q} fill="url(#bb)" stroke="#fff" strokeWidth={3} /><g transform="translate(-44 -70) scale(0.88)"><path d={DP[YR[n]]} fill="none" stroke={['#e8705f', '#4b93b8', '#e59a3a', '#8b6bb8'][n]} strokeWidth={26} strokeLinecap="round" strokeLinejoin="round" opacity={0.88} /><path d={DP[YR[n]]} fill="none" stroke="#fff" strokeWidth={5} opacity={0.45} /></g><path d={`M${-q * 0.76} ${-q * 0.3}Q${-q * 0.6} ${-q * 0.72} ${-q * 0.2} ${-q * 0.8}`} stroke="#fff" strokeWidth={10} strokeLinecap="round" fill="none" opacity={0.85} /><circle cx={q * 0.55} cy={q * 0.55} r={9} fill="#fff" opacity={0.7} /></g>; })}
      </svg>
    </AbsoluteFill>
  );
};
