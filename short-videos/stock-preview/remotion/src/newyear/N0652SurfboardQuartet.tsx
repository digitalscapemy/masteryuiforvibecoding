import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, useT, W, wave} from '../lib';

/** Garis tengah digit bulat, kotak 100×160. */
const DP: Record<number, string> = {2: 'M7 46C7 -16 93 -16 93 44C93 82 48 112 6 160H97', 0: 'M50 0C80 0 94 34 94 80S80 160 50 160S6 126 6 80S20 0 50 0Z', 8: 'M50 74C26 74 13 58 13 37S27 0 50 0S87 16 87 37S74 74 50 74C22 74 6 93 6 117S24 160 50 160S94 141 94 117S78 74 50 74Z'};
const YR = [2, 0, 2, 8];
const B = [['#ff6b57', '#fff3dc', '#ffd166'], ['#1fa7a0', '#fff3dc', '#ffb35c'], ['#ffc23c', '#fff3dc', '#ff6b57'], ['#3f6fd0', '#fff3dc', '#7fe0d0']];
const BD = 'M0 -330C84 -250 104 -90 96 80C90 210 62 300 0 330C-62 300 -90 210 -96 80C-104 -90 -84 -250 0 -330Z';
/** Empat papan luncur bertanda 2028 tercacak di pasir dengan ombak memecah di belakang. */
export const N0652SurfboardQuartet: React.FC = () => {
  const t = useT();
  const wv = (j: number) => `M-20 1100V${560 + j * 34}${Array.from({length: 50}, (_, i) => `L${i * 40} ${(560 + j * 34 + Math.sin(i * 0.3 + TAU * (t * (1 + (j % 2)) + j * 0.3)) * (8 + j * 3)).toFixed(1)}`).join('')}V1100Z`, sw = 0.5 - 0.5 * Math.cos(TAU * t * 2);
  return (
    <AbsoluteFill style={{background: '#ffd9a0'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
<defs><linearGradient id="g" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#ff9f7a" /><stop offset="0.55" stopColor="#ffe3a8" /></linearGradient></defs>
<rect width={W} height={H} fill="url(#g)" /><circle cx={960} cy={500} r={210} fill="#fff1c0" />{[0, 1, 2, 3].map((i) => <rect key={i} x={700} y={400 + i * 42} width={520} height={9 + i * 5} fill="#ffcf8f" />)}
<path d="M0 560L180 470L330 540L470 500L600 560ZM1480 560L1640 440L1800 510L1920 470V560Z" fill="#c9788a" />
{[0, 1, 2, 3].map((j) => <path key={j} d={wv(j)} fill={['#3fb6c4', '#2fa3b8', '#57c6cc', '#8fdcd8'][j]} />)}
<path d={`M-20 1100V${712 + sw * 34}Q240 ${690 + sw * 46} 480 ${718 + sw * 30}T960 ${706 + sw * 40}T1440 ${716 + sw * 30}T1940 ${700 + sw * 40}V1100Z`} fill="#fff" /><path d={`M-20 1100V${732 + sw * 34}Q240 ${712 + sw * 46} 480 ${738 + sw * 30}T960 ${726 + sw * 40}T1440 ${738 + sw * 30}T1940 ${722 + sw * 40}V1100Z`} fill="#e0b27c" /><path d="M-20 1100V800Q400 770 960 796T1940 780V1100Z" fill="#f2cf98" />{Array.from({length: 80}, (_, i) => <circle key={i} cx={(i * 241) % 1920} cy={820 + (i * 53) % 250} r={2 + (i % 3)} fill="#c99a62" />)}
{YR.map((d, n) => { const x = 360 + n * 400, c = B[n], a = [-5, 3, -3, 5][n]; return <g key={n}><path d={`M${x - 70} 880Q${x + 120} 860 ${x + 330} 960L${x + 250} 990Q${x + 80} 910 ${x - 60} 910Z`} fill="#b98450" opacity={0.5} /><g transform={`translate(${x} 570) rotate(${a + wave(t, 2, n * 0.2) * 1.1} 0 330)`}><path d={BD} fill={c[0]} /><clipPath id={'b' + n}><path d={BD} /></clipPath><g clipPath={`url(#b${n})`}>{[<path key="a" d="M-120 -140Q0 -220 120 -140V-60Q0 -140 -120 -60ZM-120 190Q0 110 120 190V270Q0 190 -120 270Z" fill={c[2]} />, <g key="b">{[-60, 0, 60].map((q) => <rect key={q} x={q - 13} y={-340} width={26} height={680} fill={c[2]} opacity={q ? 0.9 : 0.4} />)}</g>, <path key="c" d="M-120 -330L120 -90V-20L-120 -260ZM-120 60L120 300V370L-120 130Z" fill={c[2]} />, <g key="d"><circle cy={-200} r={74} fill={c[2]} /><path d="M-120 160Q-60 120 0 160T120 160V350H-120Z" fill={c[2]} /></g>][n]}<path d="M-96 80C-104 -90 -84 -250 0 -330C-60 -230 -76 -80 -70 80C-66 210 -40 290 0 330C-62 300 -90 210 -96 80Z" fill="#fff" opacity={0.28} /></g><path d="M0 -320V320" stroke="#5a2f1c" strokeWidth={4} opacity={0.5} /><ellipse rx={76} ry={112} fill={c[1]} /><g transform="translate(-44 -78) scale(0.88 0.98)"><path d={DP[d]} stroke={c[0]} strokeWidth={31} fill="none" strokeLinecap="round" strokeLinejoin="round" /></g></g><path d={`M${x - 130} 930Q${x - 60} 856 ${x} 868T${x + 130} 930Q${x} 956 ${x - 130} 930Z`} fill="#e6bd84" /></g>; })}
{[[-40, -20, 1], [1960, -20, -1]].map(([x, y, s], k) => <g key={k} transform={`translate(${x} ${y}) scale(${s} 1)`}>{[0, 1, 2, 3, 4].map((i) => <path key={i} transform={`rotate(${-6 + i * 20 + wave(t, 2, i * 0.11 + k * 0.3) * 4})`} d="M0 0Q200 -60 470 40Q400 40 380 66Q320 36 300 62Q240 30 210 56Q150 24 110 44Q50 14 0 20Z" fill={i % 2 ? '#1c7a66' : '#2f9a78'} />)}</g>)}
      </svg>
    </AbsoluteFill>
  );
};
