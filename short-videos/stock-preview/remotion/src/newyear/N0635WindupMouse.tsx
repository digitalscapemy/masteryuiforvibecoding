import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, useT, W, wave} from '../lib';

const md = (v: number, m = 1) => ((v % m) + m) % m;
/** Garis tengah digit bulat, kotak 100×160. */
const DP: Record<number, string> = {2: 'M7 46C7 -16 93 -16 93 44C93 82 48 112 6 160H97', 0: 'M50 0C80 0 94 34 94 80S80 160 50 160S6 126 6 80S20 0 50 0Z', 8: 'M50 74C26 74 13 58 13 37S27 0 50 0S87 16 87 37S74 74 50 74C22 74 6 93 6 117S24 160 50 160S94 141 94 117S78 74 50 74Z'};
const YR = [2, 0, 2, 8];
const gear = (n: number, R: number, r: number) => `M${Array.from({length: n * 4}, (_, i) => { const a = ((i + 0.5) / (n * 4)) * TAU, q = i % 4 < 2 ? R : r; return `${(Math.cos(a) * q).toFixed(1)} ${(Math.sin(a) * q).toFixed(1)}`; }).join('L')}Z`;
const S = {stroke: '#eaf4ff', fill: 'none', strokeLinejoin: 'round', strokeLinecap: 'round'} as const;
/** Pelan teknikal tikus mainan kunci putar, gear berputar, plat bertanda 2028. */
export const N0635WindupMouse: React.FC = () => {
  const t = useT();
  const w = md(t), a = t * 360, sh = wave(t, 20) * 2;
  return (
    <AbsoluteFill style={{background: '#12427d'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
<defs><pattern id="g" width="40" height="40" patternUnits="userSpaceOnUse"><path d="M40 0H0V40" fill="none" stroke="#5f93d0" strokeWidth="1.2" opacity="0.5" /></pattern><pattern id="G" width="200" height="200" patternUnits="userSpaceOnUse"><path d="M200 0H0V200" fill="none" stroke="#8fb8ea" strokeWidth="2.4" opacity="0.5" /></pattern><radialGradient id="v"><stop offset="0" stopColor="#3a78c4" stopOpacity="0.6" /><stop offset="1" stopColor="#0b2c5a" stopOpacity="0.5" /></radialGradient></defs>
<rect width={W} height={H} fill="#12427d" /><rect width={W} height={H} fill="url(#v)" /><rect width={W} height={H} fill="url(#g)" /><rect width={W} height={H} fill="url(#G)" />
<rect x={40} y={40} width={1840} height={1000} {...S} strokeWidth={5} /><rect x={54} y={54} width={1812} height={972} {...S} strokeWidth={2} />
<g transform={`translate(0 ${sh * 0.5})`}><path d="M220 760C220 540 420 380 680 380C900 380 1060 520 1180 700C1200 730 1196 760 1160 760Z" {...S} strokeWidth={7} /><path d="M250 740C256 560 440 410 680 410C880 410 1030 540 1140 706" {...S} strokeWidth={2.5} strokeDasharray="14 10" />
  <circle cx={880} cy={420} r={104} {...S} strokeWidth={7} fill="#12427d" /><circle cx={880} cy={420} r={70} {...S} strokeWidth={3} /><circle cx={1040} cy={630} r={18} {...S} strokeWidth={6} fill="#eaf4ff" /><circle cx={1186} cy={734} r={20} {...S} strokeWidth={6} /><path d="M1130 740l120 -30M1130 752l124 0M1130 762l110 34" {...S} strokeWidth={3} />
  <path d={`M220 750C120 740 ${90 + wave(t, 4) * 20} 660 ${150 + wave(t, 4) * 24} 600S${200 + wave(t, 4, 0.2) * 30} 520 ${130 + wave(t, 4, 0.2) * 34} 480`} {...S} strokeWidth={7} />
  <g transform="translate(520 590)"><g transform={`rotate(${a})`}><path d={gear(24, 104, 86)} {...S} strokeWidth={5} /><circle r={62} {...S} strokeWidth={3} />{[0, 60, 120].map((q) => <path key={q} d="M-62 0H62" {...S} strokeWidth={4} transform={`rotate(${q})`} />)}</g><circle r={14} {...S} strokeWidth={5} /></g>
  <g transform="translate(676 560)"><g transform={`rotate(${-a * 2 + 15})`}><path d={gear(12, 58, 42)} {...S} strokeWidth={5} /></g><circle r={12} {...S} strokeWidth={4} /></g>
  <g transform="translate(764 640)"><g transform={`rotate(${a * 2 + 4})`}><path d={gear(12, 58, 42)} {...S} strokeWidth={5} /></g><circle r={12} {...S} strokeWidth={4} /></g>
  <path d="M520 486V300" {...S} strokeWidth={9} /><g transform="translate(520 250)"><g transform={`scale(${Math.cos(TAU * 2 * t) * 0.94 + (Math.cos(TAU * 2 * t) < 0 ? -0.06 : 0.06)} 1)`}><path d="M0 50V20M-90 -20C-90 -70 -20 -60 0 20C20 -60 90 -70 90 -20C90 30 20 40 0 20C-20 40 -90 30 -90 -20Z" {...S} strokeWidth={8} /><circle cx={-50} cy={-16} r={14} {...S} strokeWidth={4} /><circle cx={50} cy={-16} r={14} {...S} strokeWidth={4} /></g></g></g>
{[420, 940].map((x) => <g key={x} transform={`translate(${x} 790)`}><circle r={74} {...S} strokeWidth={7} fill="#12427d" /><g transform={`rotate(${a * 2})`}><circle r={50} {...S} strokeWidth={3} strokeDasharray="20 12" />{[0, 90].map((q) => <path key={q} d="M-50 0H50" {...S} strokeWidth={4} transform={`rotate(${q})`} />)}</g></g>)}
<path d="M120 866H1290" {...S} strokeWidth={5} />{Array.from({length: 29}, (_, i) => <path key={i} d={`M${md(i * 40 - t * 400, 1160) + 130} 866l-22 26`} {...S} strokeWidth={3} />)}
<g {...S} strokeWidth={3}><path d="M220 930H1196M220 912v36M1196 912v36M220 930l22 -9v18zM1196 930l-22 -9v18z" /><path d="M1290 380V760M1272 380h36M1272 760h36M1290 380l-9 22h18zM1290 760l-9 -22h18z" /><path d="M880 420L1060 250H1240" strokeDasharray="10 8" /><circle cx={1262} cy={250} r={20} /><path d="M676 560L640 190H800" strokeDasharray="10 8" /><circle cx={822} cy={190} r={20} /></g>
<g transform="translate(1370 130)"><rect width={450} height={400} {...S} strokeWidth={5} fill="#0f3a70" /><path d="M0 70H450M0 300H450M150 300V400M300 300V400" {...S} strokeWidth={3} /><rect x={24} y={24} width={180} height={18} fill="#eaf4ff" opacity={0.7} /><rect x={24} y={334} width={90} height={12} fill="#eaf4ff" opacity={0.6} /><rect x={24} y={360} width={60} height={12} fill="#eaf4ff" opacity={0.4} /><rect x={174} y={334} width={90} height={12} fill="#eaf4ff" opacity={0.6} /><circle cx={376} cy={350} r={28} {...S} strokeWidth={3} /><path d="M340 350h72M376 314v72" {...S} strokeWidth={2} />{YR.map((d, n) => <g key={n} transform={`translate(${34 + n * 101} 105) scale(0.82 1)`}><path d={DP[d]} {...S} strokeWidth={24} /><path d={DP[d]} {...S} stroke="#0f3a70" strokeWidth={16} /><path d={DP[d]} {...S} stroke="#ffd24a" strokeWidth={5} pathLength={100} strokeDasharray="14 11" strokeDashoffset={-w * 50} /></g>)}</g>
<g transform="translate(1595 760)"><circle r={170} {...S} strokeWidth={4} /><circle r={196} {...S} strokeWidth={2} strokeDasharray="6 12" transform={`rotate(${a})`} /><g transform={`rotate(${a * 1})`}>{[0, 120, 240].map((q) => <g key={q} transform={`rotate(${q})`}><circle cy={-96} r={44} {...S} strokeWidth={4} /><path d="M0 -52V-20M-26 -70L26 -122" {...S} strokeWidth={3} /></g>)}<circle r={22} {...S} strokeWidth={5} /></g><path d="M-220 0H220M0 -220V220" {...S} strokeWidth={1.6} strokeDasharray="30 8 6 8" /></g>
      </svg>
    </AbsoluteFill>
  );
};
