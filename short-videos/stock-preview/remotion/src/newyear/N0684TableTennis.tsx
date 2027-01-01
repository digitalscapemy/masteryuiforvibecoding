import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, useT, W, wave} from '../lib';

const md = (v: number, m = 1) => ((v % m) + m) % m;
/** Garis tengah digit bulat, kotak 100×160. */
const DP: Record<number, string> = {2: 'M7 46C7 -16 93 -16 93 44C93 82 48 112 6 160H97', 0: 'M50 0C80 0 94 34 94 80S80 160 50 160S6 126 6 80S20 0 50 0Z', 8: 'M50 74C26 74 13 58 13 37S27 0 50 0S87 16 87 37S74 74 50 74C22 74 6 93 6 117S24 160 50 160S94 141 94 117S78 74 50 74Z'};
const YR = [2, 0, 2, 8];

/** Empat bola ping pong bertanda 2028 melantun bergilir di atas meja merentas jaring. */
export const N0684TableTennis: React.FC = () => {
  const t = useT();
  const X = [330, 760, 1180, 1610];
  return (
    <AbsoluteFill style={{background: '#1f7a5a'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
<defs><radialGradient id="g" cx="0.5" cy="0.3" r="0.9"><stop offset="0" stopColor="#ffb37a" /><stop offset="1" stopColor="#d9603c" /></radialGradient><linearGradient id="ta" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#1b6f8f" /><stop offset="1" stopColor="#2a9cc0" /></linearGradient><radialGradient id="b" cx="0.35" cy="0.28" r="0.85"><stop offset="0" stopColor="#fff" /><stop offset="0.6" stopColor="#fdf3e6" /><stop offset="1" stopColor="#d3b79c" /></radialGradient><radialGradient id="r" cx="0.35" cy="0.3" r="0.9"><stop offset="0" stopColor="#f0524a" /><stop offset="1" stopColor="#a81f26" /></radialGradient><linearGradient id="w" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#f0c98c" /><stop offset="1" stopColor="#b98448" /></linearGradient></defs>
<rect width={W} height={H} fill="url(#g)" />{[[250, 250, 210], [1640, 220, 250], [960, 120, 150]].map(([x, y, q], i) => <circle key={i} cx={x} cy={y + wave(t, 1, i * 0.3) * 16} r={q} fill="#fff" opacity={0.09} />)}
<path d="M210 690H1710L1900 980H20Z" fill="url(#ta)" /><path d="M210 690H1710L1716 700H204ZM20 980H1900V1012H20Z" fill="#fff" /><path d="M20 1012H1900V1060H20Z" fill="#12506a" /><path d="M960 690V980M210 690L20 980M1710 690L1900 980" stroke="#fff" strokeWidth={11} />
{X.map((x, n) => { const v = md(t * 4 + n * 0.25 + 0.06), h = 4 * v * (1 - v), y = 800 - h * 560, sq = Math.max(0, 1 - Math.min(v, 1 - v) * 14), a = wave(t, 2, n * 0.25) * 12; return <g key={n}><ellipse cx={x + 10} cy={846} rx={110 - h * 46} ry={20 - h * 8} fill="#0c3a4e" opacity={0.55 - h * 0.35} /><ellipse cx={x} cy={846} rx={110 + (1 - sq) * 70} ry={20 + (1 - sq) * 12} fill="none" stroke="#fff" strokeWidth={7} opacity={sq * 0.7} /><g transform={`translate(${x} ${y - 60 + sq * 14}) scale(${1 + sq * 0.1} ${1 - sq * 0.12})`}><circle r={112} fill="url(#b)" /><path d="M-96 -58Q0 -12 96 -58" stroke="#e0c6ac" strokeWidth={4} fill="none" /><g transform={`rotate(${a}) translate(-46 -62) scale(0.92 0.86)`}><path d={DP[YR[n]]} stroke={['#e0443c', '#1b6f8f', '#e0443c', '#1b6f8f'][n]} strokeWidth={30} fill="none" strokeLinecap="round" strokeLinejoin="round" /></g><ellipse cx={-40} cy={-62} rx={26} ry={15} fill="#fff" transform="rotate(-36 -40 -62)" /></g></g>; })}
<g opacity={0.92}><path d="M944 560H976V880H944Z" fill="#f4f0e6" /><path d="M952 566L900 900H1020L968 566Z" fill="#fff" opacity={0.16} /><path d={Array.from({length: 12}, (_, i) => `M${952 - i * 4.4} ${590 + i * 26}H${968 + i * 4.4}`).join('')} stroke="#12506a" strokeWidth={4} /><path d="M930 556H990" stroke="#fff" strokeWidth={17} strokeLinecap="round" /></g>
{[[110, 930, -38, 'r'], [1800, 920, 36, 'k']].map(([x, y, a, c]: any, i) => <g key={i} transform={`translate(${x} ${y}) rotate(${a + wave(t, 4, i * 0.5) * 7}) scale(1.1)`}><rect x={-24} y={100} width={48} height={150} rx={18} fill="url(#w)" /><path d="M-60 90Q0 130 60 90L24 136H-24Z" fill="url(#w)" /><ellipse cy={-10} rx={118} ry={126} fill="#7a4a24" /><path d="M-112 -10A112 120 0 1 1 112 -10Q108 60 60 92H-60Q-108 60 -112 -10Z" fill={c === 'r' ? 'url(#r)' : '#23262e'} /><path d="M-80 -50Q-60 -100 0 -112" stroke="#fff" strokeWidth={11} fill="none" strokeLinecap="round" opacity={0.35} /></g>)}
      </svg>
    </AbsoluteFill>
  );
};
