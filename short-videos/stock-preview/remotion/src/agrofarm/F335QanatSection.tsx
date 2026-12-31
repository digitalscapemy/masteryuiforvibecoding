import React from 'react';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Kolaj lapisan pasir: keratan qanat, air gunung mengalir melalui terowong ke kebun kurma. */
const r = mulberry32(66);
const LY = [['#e3b26b', 392], ['#d1954f', 500], ['#b97643', 618], ['#9a5a38', 760], ['#76412c', 900]] as const;
const ground = (x: number) => 200 + 260 * (1 - Math.exp(-Math.max(0, x - 60) / 420)) + 26 * Math.sin(x / 190) * Math.min(1, x / 500);
const strat = (y: number, k: number) => (x: number) => Math.max(ground(x) + 14, y + 20 * Math.sin(x / (210 + k * 30) + k * 1.7) - (1 - Math.min(1, x / 700)) * (200 - k * 22));
const path = (f: (x: number) => number) => 'M-20 1100' + Array.from({length: 66}, (_, i) => { const x = -20 + i * 30; return `L${x} ${f(x).toFixed(1)}`; }).join('') + 'V1100Z';
const GR = Array.from({length: 620}, () => ({x: r() * W, y: r(), s: 1.2 + r() * 3.4, c: r()}));
const TY = (x: number) => 706 + (x - 200) * 0.026; // lantai terowong condong
const SH = [430, 640, 850, 1060, 1270];
export const F335QanatSection: React.FC = () => {
  const t = useT();
  const x0 = 190, x1 = 1500;
  const water = (dy: number, a: number) => Array.from({length: 45}, (_, i) => { const x = x0 + ((x1 - x0) * i) / 44; return `L${x.toFixed(1)} ${(TY(x) - dy + a * Math.sin(TAU * (i / 5.5 - 5 * t))).toFixed(1)}`; }).join('');
  return (
    <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{background: '#f6e7c8'}}>
      <defs>
        <linearGradient id="sk" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#a9d3d6" /><stop offset="1" stopColor="#fbeccb" /></linearGradient>
        <linearGradient id="lt" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#fff3c4" stopOpacity="0.9" /><stop offset="1" stopColor="#fff3c4" stopOpacity="0.12" /></linearGradient>
        <clipPath id="gd"><path d={path(ground)} /></clipPath>
      </defs>
      <rect width={W} height={H} fill="url(#sk)" />
      <circle cx={1420} cy={150} r={78} fill="#fff6da" /><circle cx={1420} cy={150} r={112} fill="#fff6da" opacity={0.35} />
      {/* gunung kertas jauh */}
      <path d="M-20 470L140 250L300 372L470 226L700 420L900 340L1160 452L1420 380L1700 462L1940 410V640H-20Z" fill="#dcae82" opacity={0.6} /><path d="M-20 420L90 60L190 -20L330 180L470 330L620 460V640H-20Z" fill="#b9805a" /><path d="M90 60L190 -20L262 84L214 70L186 120L150 62L112 104Z" fill="#fffaf0" /><path d="M190 -20L330 180L470 330L620 460V640H330Z" fill="#9a6247" opacity={0.5} />
      {[[620, 130, 1], [1010, 210, 0.7]].map(([x, y, s], i) => <path key={i} transform={`translate(${x + wave(t, 1, i * 0.4) * 60} ${y}) scale(${s})`} d="M-130 20H140C160 0 130 -20 104 -14C96 -44 40 -50 24 -24C0 -44 -48 -36 -52 -8C-90 -20 -140 -4 -130 20Z" fill="#fffaf0" opacity={0.85} />)}
      {/* lapisan tanah koyak kertas */}
      <path d={path(ground)} fill="#6b3a1f" opacity={0.25} transform="translate(0 -9)" /><path d={path(ground)} fill="#f2cd8a" />
      {LY.map(([c, y], i) => <g key={i}><path d={path((x) => strat(y, i)(x) - 5)} fill="#fff1d2" opacity={0.8} /><path d={path(strat(y, i))} fill={c} /></g>)}
      <g clipPath="url(#gd)">{GR.map((g, i) => { const y = ground(g.x) + 20 + g.y * (1080 - ground(g.x)); return <circle key={i} cx={g.x} cy={y} r={g.s} fill={g.c > 0.5 ? '#fff1d2' : '#4a2413'} opacity={0.3} />; })}</g>
      {/* akuifer biru di kaki gunung */}
      <path d={`M-20 ${560 + wave(t, 1) * 5}C60 ${540 + wave(t, 1, 0.2) * 5} 150 590 ${x0 + 20} ${TY(x0) - 34}V${TY(x0) + 10}C120 790 40 800 -20 800Z`} fill="#2f93b5" /><path d={`M-20 ${590 + wave(t, 1) * 5}C50 580 120 630 170 ${TY(x0)}C100 750 30 760 -20 760Z`} fill="#5cbcd2" />
      {Array.from({length: 22}, (_, i) => { const u = (t * 2 + i * 0.618) % 1, x = 10 + (i * 37) % 150 + u * 30; return <path key={i} transform={`translate(${x} ${ground(x) + 40 + u * (520 - ground(x) * 0.6 + (i % 5) * 20)}) scale(${0.7 * Math.min(1, u * 6, (1 - u) * 6)})`} d="M0 -20C7 -6 13 0 13 8A13 13 0 0 1 -13 8C-13 0 -7 -6 0 -20Z" fill="#2f93b5" />; })}
      {/* terowong */}
      <path d={`M${x0} ${TY(x0) - 78}` + Array.from({length: 45}, (_, i) => { const x = x0 + ((x1 - x0) * i) / 44; return `L${x} ${TY(x) - 78 + 5 * Math.sin(i * 1.9)}`; }).join('') + `L${x1} ${TY(x1) + 12}L${x0} ${TY(x0) + 12}Z`} fill="#3a1c10" />
      {/* telaga udara */}
      {SH.map((x, i) => { const g = ground(x), b = TY(x) - 60; return <g key={x}><path d={`M${x - 26} ${g + 4}L${x - 19} ${b}H${x + 19}L${x + 26} ${g + 4}Z`} fill="#3a1c10" /><path d={`M${x - 12} ${g}L${x - 34} ${TY(x) - 8}H${x + 34}L${x + 12} ${g}Z`} fill="url(#lt)" opacity={0.42 + 0.14 * wave(t, 1, i * 0.2)} /><path d={`M${x - 74} ${g + 12}C${x - 60} ${g - 26} ${x - 40} ${g - 34} ${x - 24} ${g - 4}L${x - 20} ${g + 16}ZM${x + 74} ${g + 12}C${x + 60} ${g - 26} ${x + 40} ${g - 34} ${x + 24} ${g - 4}L${x + 20} ${g + 16}Z`} fill="#d1954f" /><path d={`M${x - 60} ${g - 4}Q${x - 44} ${g - 26} ${x - 28} ${g - 6}M${x + 60} ${g - 4}Q${x + 44} ${g - 26} ${x + 28} ${g - 6}`} stroke="#fff1d2" strokeWidth={5} fill="none" /></g>; })}
      {/* kerekan + baldi pada telaga ketiga */}
      {(() => { const x = SH[2], g = ground(x), d = 0.5 - 0.5 * Math.cos(TAU * t), y = g - 30 + d * (TY(x) - 24 - g + 10); return <g><path d={`M${x - 40} ${g + 4}L${x - 30} ${g - 100}M${x + 40} ${g + 4}L${x + 30} ${g - 100}`} stroke="#6b3a1f" strokeWidth={11} strokeLinecap="round" /><rect x={x - 46} y={g - 108} width={92} height={17} rx={8} fill="#8f5530" /><g transform={`translate(${x + 54} ${g - 100}) rotate(${d * 1080})`}><path d="M0 0H26" stroke="#6b3a1f" strokeWidth={8} /><circle cx={26} r={6} fill="#6b3a1f" /></g><path d={`M${x} ${g - 98}V${y - 14}`} stroke="#fff1d2" strokeWidth={4} /><path d={`M${x - 14} ${y - 14}H${x + 14}L${x + 10} ${y + 12}H${x - 10}Z`} fill="#c9552f" /></g>; })()}
      {/* air mengalir */}
      <path d={`M${x0} ${TY(x0) + 12}${water(24, 4)}L${x1} ${TY(x1) + 12}Z`} fill="#2f93b5" /><path d={`M${x0} ${TY(x0) + 12}${water(13, 3)}L${x1} ${TY(x1) + 12}Z`} fill="#5cbcd2" />
      <path d={`M${x0} ${TY(x0) - 6}L${x1} ${TY(x1) - 6}`} stroke="#e8fbf8" strokeWidth={5} strokeDasharray="42 70 16 60" strokeDashoffset={-((t * 8) % 1) * 188} strokeLinecap="round" />
      {/* kolam + kebun kurma: lembah di kanan */}
      <path d="M1440 640C1500 560 1580 548 1640 560H1940V1100H1440Z" fill="#c98f4e" /><path d="M1440 640C1500 560 1580 548 1640 560H1940V600H1660C1590 596 1520 640 1470 700Z" fill="#7f9a48" />
      <path d={`M1480 ${TY(1500) - 78}H1560V${TY(1500) + 26}H1480Z`} fill="#3a1c10" /><path d="M1530 650C1530 610 1590 610 1590 650V780H1530Z" fill="#9a5a38" /><path d="M1500 770H1880L1850 850H1530Z" fill="#8f5530" /><path d={`M1480 ${TY(1500) - 20}C1540 ${TY(1500) - 18} 1556 770 1560 800H1520C1516 780 1510 ${TY(1500) + 12} 1480 ${TY(1500) + 12}Z`} fill="#5cbcd2" /><path d={`M1512 ${786 + wave(t, 2) * 2}H1874L1850 850H1530Z`} fill="#2f93b5" />
      <path d="M1440 900C1560 880 1760 910 1940 890V1100H1440Z" fill="#9a5a38" /><path d="M1440 896C1560 876 1760 906 1940 886" stroke="#fff1d2" strokeWidth={5} fill="none" opacity={0.8} /><path d="M1440 1000C1580 985 1760 1010 1940 990V1100H1440Z" fill="#76412c" /><path d="M1440 996C1580 981 1760 1006 1940 986" stroke="#fff1d2" strokeWidth={5} fill="none" opacity={0.8} />
      <path d={`M1420 ${TY(1430) - 78}H1500V${TY(1500) + 12}H1420Z`} fill="#3a1c10" /><path d={`M1420 ${TY(1430) - 22}H1486V${TY(1500) + 12}H1420Z`} fill="#5cbcd2" /><path d={`M1424 ${TY(1430) - 6}H1484`} stroke="#e8fbf8" strokeWidth={5} strokeDasharray="30 17" strokeDashoffset={-((t * 24) % 1) * 47} strokeLinecap="round" />
      {[0, 1, 2].map((i) => { const u = (t * 4 + i / 3) % 1; return <path key={i} d={`M${1580 + u * 180} 802h${46 * (1 - u) + 14}`} stroke="#e8fbf8" strokeWidth={6} strokeLinecap="round" opacity={Math.sin(Math.PI * u)} />; })}
      {[[1660, 590, 1.05, 0.1], [1780, 578, 1.3, 0.4], [1890, 592, 1, 0.7]].map(([x, y, s, ph], i) => { const w = wave(t, 1, ph) * 5; return <g key={i} transform={`translate(${x} ${y}) scale(${s})`}><path d={`M-12 10C-8 -80 ${-10 + w} -150 ${w - 7} -210H${w + 7}C${10 + w} -150 8 -80 12 10Z`} fill="#8f5530" />{Array.from({length: 7}, (_, k) => <path key={k} d={`M-10 ${-14 - k * 27}l10 9l10 -9`} stroke="#4a2413" strokeWidth={4} fill="none" />)}<g transform={`translate(${w} -212)`}>{[-176, -150, -122, -92, -62, -32, -6, 20, 160].map((a, k) => <path key={k} transform={`rotate(${a + wave(t, 2, ph + k * 0.08) * 4})`} d="M0 0C34 -24 84 -22 120 18C78 0 36 2 0 10Z" fill={k % 2 ? '#5d7f3a' : '#3f632e'} />)}{[-14, 14].map((d) => <g key={d}>{[0, 1, 2, 3, 4].map((k) => <circle key={k} cx={d + (k % 2 ? 6 : -5)} cy={16 + k * 8} r={6} fill="#c9552f" />)}</g>)}</g></g>; })}
      {Array.from({length: 9}, (_, i) => { const x = 1640 + i * 34, w = wave(t, 2, i * 0.13) * 4; return <path key={i} d={`M${x} 768C${x - 14} 744 ${x - 10 + w} 726 ${x + w} 712C${x + 12 + w} 728 ${x + 14} 746 ${x} 768Z`} fill={i % 2 ? '#7f9a48' : '#a5b85c'} />; })}
    </svg>
  );
};
void H;
