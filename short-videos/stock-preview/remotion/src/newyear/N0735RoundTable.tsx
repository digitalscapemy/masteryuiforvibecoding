import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, useT, W, wave} from '../lib';

const ss = (a: number, b: number, v: number) => { const q = Math.max(0, Math.min(1, (v - a) / (b - a))); return q * q * (3 - 2 * q); };
const md = (v: number, m = 1) => ((v % m) + m) % m;

/** Kerusi meluncur masuk mengelilingi meja mesyuarat bulat, dilihat dari atas. */
export const N0735RoundTable: React.FC = () => {
  const t = useT();
  const N = 10, rt = wave(t, 1) * 4;
  const Ch = ({c}: any) => <g><rect x={-64} y={-50} width={128} height={112} rx={34} fill="#0c231e" opacity={0.4} transform="translate(10 14)" />{[-58, 58].map((x) => <rect key={x} x={x - 11} y={-30} width={22} height={74} rx={11} fill="#22302c" />)}<rect x={-54} y={-46} width={108} height={96} rx={30} fill={c[0]} /><rect x={-40} y={-36} width={80} height={66} rx={22} fill="#fff" opacity={0.16} /><path d="M-62 40Q0 88 62 40L54 66Q0 106 -54 66Z" fill={c[1]} /></g>;
  return (
    <AbsoluteFill style={{background: '#1f4a40'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
<defs><pattern id="p" width="160" height="160" patternUnits="userSpaceOnUse"><rect width="160" height="160" fill="#285a4d" /><path d="M0 0H80V80H0ZM80 80H160V160H80Z" fill="#245246" /></pattern><radialGradient id="l"><stop offset="0" stopColor="#fff2cc" stopOpacity="0.5" /><stop offset="1" stopColor="#fff2cc" stopOpacity="0" /></radialGradient><radialGradient id="w"><stop offset="0" stopColor="#d9a468" /><stop offset="1" stopColor="#a8703c" /></radialGradient></defs>
<rect width={W} height={H} fill="url(#p)" /><circle cx={960} cy={540} r={490} fill="#e6d3b0" /><circle cx={960} cy={540} r={462} fill="none" stroke="#c98a5a" strokeWidth={9} /><circle cx={960} cy={540} r={440} fill="none" stroke="#c98a5a" strokeWidth={4} strokeDasharray="20 14.56" transform={`rotate(${t * 36} 960 540)`} /><circle cx={960} cy={540} r={900} fill="url(#l)" />
{Array.from({length: N}, (_, i) => { const T = md(t + 0.55 - 0), o = ss(0.02 + i * 0.035, 0.14 + i * 0.035, T) * (1 - ss(0.72 + i * 0.016, 0.84 + i * 0.016, T)), a = (i * 360) / N, R = 560 - o * 218, tw = (1 - o) * 50; return <g key={i} transform={`translate(960 540) rotate(${a}) translate(0 ${R}) rotate(${tw})`}><Ch c={i % 2 ? ['#ef8f5a', '#c9683a'] : ['#f2c14e', '#c9952a']} /></g>; })}
<g transform={`rotate(${rt} 960 540)`}><circle cx={972} cy={558} r={300} fill="#0c231e" opacity={0.4} /><circle cx={960} cy={540} r={300} fill="#7a4a24" /><circle cx={960} cy={536} r={292} fill="url(#w)" />{[90, 150, 210, 262].map((q, i) => <circle key={q} cx={960} cy={536} r={q} fill="none" stroke="#8f5c2e" strokeWidth={3} strokeDasharray={`${q * 1.6} ${q * 0.3}`} opacity={0.5} transform={`rotate(${i * 50} 960 536)`} />)}
  {Array.from({length: 5}, (_, i) => <g key={i} transform={`translate(960 536) rotate(${i * 72}) translate(0 196)`}><rect x={-44} y={-32} width={88} height={64} rx={6} fill="#5c3418" opacity={0.3} transform="translate(4 6)" /><rect x={-44} y={-32} width={88} height={64} rx={6} fill="#fffaf0" /><path d="M-30 -14H30M-30 2H20M-30 18H6" stroke="#c9b898" strokeWidth={5} /><rect x={54} y={-26} width={8} height={54} rx={4} fill={['#2f7f78', '#e0574a', '#3f6fb0'][i % 3]} /></g>)}{Array.from({length: 5}, (_, i) => <g key={i} transform={`translate(960 536) rotate(${i * 72 + 36}) translate(0 222)`}><circle r={28} fill="#5c3418" opacity={0.3} cx={4} cy={6} /><circle r={27} fill="#fff" /><circle r={19} fill={i % 2 ? '#7a4420' : '#c9a24a'} /></g>)}
  <circle cx={966} cy={546} r={74} fill="#5c3418" opacity={0.35} /><circle cx={960} cy={536} r={72} fill="#fffaf0" />{Array.from({length: 12}, (_, i) => <path key={i} d="M0 0C24 -34 26 -74 0 -104C-26 -74 -24 -34 0 0Z" fill={i % 2 ? '#4f9a5f' : '#6fb86a'} transform={`translate(960 536) rotate(${i * 30 + wave(t, 2, i * 0.1) * 4}) scale(${i % 2 ? 0.95 : 0.7})`} />)}<circle cx={960} cy={536} r={17} fill="#f2c14e" /></g>
      </svg>
    </AbsoluteFill>
  );
};
