import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, useT, W, wave} from '../lib';

const ss = (a: number, b: number, v: number) => { const q = Math.max(0, Math.min(1, (v - a) / (b - a))); return q * q * (3 - 2 * q); };
const md = (v: number, m = 1) => ((v % m) + m) % m;
const SK = [['#ff6b6b', '#fff3e0'], ['#3fb8af', '#ffe066'], ['#7b61c9', '#ffb3d1'], ['#ffa63d', '#2f5d8a'], ['#4f8fe0', '#fff3e0']];
/** Boneka stoking berbelang muncul di pentas kadbod sambil berbual. */
export const N0641SockPuppets: React.FC = () => {
  const t = useT();
  return (
    <AbsoluteFill style={{background: '#f5e3c6'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
<defs><pattern id="w" width="60" height="60" patternUnits="userSpaceOnUse"><rect width="60" height="60" fill="#f7e7cd" /><circle cx={30} cy={30} r={5} fill="#ecd1a6" /></pattern><pattern id="kn" width="14" height="12" patternUnits="userSpaceOnUse"><path d="M0 2L7 8L14 2" stroke="#000" strokeWidth="2.4" fill="none" opacity="0.16" /></pattern><linearGradient id="b" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#d5a366" /><stop offset="1" stopColor="#b07c42" /></linearGradient><linearGradient id="cu" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#a92a3c" /><stop offset="0.5" stopColor="#e0485a" /><stop offset="1" stopColor="#a92a3c" /></linearGradient></defs>
<rect width={W} height={H} fill="url(#w)" /><rect x={130} y={80} width={1660} height={960} rx={14} fill="#8a5a2c" opacity={0.25} transform="translate(14 20)" /><rect x={130} y={80} width={1660} height={960} rx={14} fill="url(#b)" /><rect x={210} y={200} width={1500} height={530} fill="#33264d" />
{Array.from({length: 18}, (_, i) => <path key={i} transform={`translate(${260 + (i * 211) % 1400} ${230 + (i * 97) % 300}) scale(${0.8 + 0.4 * wave(t, 2, i * 0.17)})`} d="M0 -16L5 -5L16 -5L7 3L11 15L0 8L-11 15L-7 3L-16 -5L-5 -5Z" fill="#ffe08a" />)}
{SK.map(([c, d], n) => { const p = n * 0.2, v = md(t * 1 + p), up = ss(0.03, 0.11, v) * (1 - ss(0.86, 0.94, v)), m = Math.max(0, wave(t, 10, p * 1.7)) * (md(t * 5 + n * 0.4) < 0.62 ? 1 : 0.15), x = 372 + n * 294, sw = wave(t, 2, p) * 8; return <g key={n} transform={`translate(${x} ${1110 - up * 420}) rotate(${sw * up})`}><clipPath id={'s' + n}><path d="M-64 260V-90C-70 -170 -40 -190 20 -190C110 -190 150 -150 140 -110C132 -84 90 -84 66 -76L64 260Z" /></clipPath><path d="M-64 260V-90C-70 -170 -40 -190 20 -190C110 -190 150 -150 140 -110C132 -84 90 -84 66 -76L64 260Z" fill={c} /><g clipPath={`url(#s${n})`}>{[0, 1, 2, 3, 4, 5].map((i) => <rect key={i} x={-80} y={-50 + i * 54} width={170} height={26} fill={d} />)}<rect x={-80} y={-200} width={240} height={470} fill="url(#kn)" /></g>
  <g transform={`rotate(${m * 20} 40 -90)`}><path d="M30 -84C90 -84 130 -90 136 -70C130 -40 80 -34 50 -44Z" fill={c} /><path d="M40 -82C80 -80 120 -86 130 -72Q90 -66 50 -68Z" fill="#b8324a" /></g><path d="M44 -84C80 -84 130 -84 140 -108" stroke="#5c1f30" strokeWidth={6} fill="none" opacity={0.5} />
  {[[10, -186], [56, -190]].map(([a, b], i) => <g key={i}><circle cx={a} cy={b} r={27} fill="#fff" stroke="#33264d" strokeWidth={4} /><circle cx={a + 7 + wave(t, 1, p) * 5} cy={b + 5} r={12} fill="#1d1530" /><circle cx={a + 10 + wave(t, 1, p) * 5} cy={b} r={4} fill="#fff" /></g>)}{[-50, -34, -18, -2].map((q, i) => <path key={i} d={`M${q} ${-172 - i * 5}q${-20 + wave(t, 2, p + i * 0.1) * 10} -30 ${-8 + i * 4} -56`} stroke={d} strokeWidth={9} fill="none" strokeLinecap="round" />)}</g>; })}
<path d="M210 730H1710V1040H210Z" fill="url(#b)" /><rect y={1040} width={W} height={40} fill="url(#w)" /><path d="M130 720H1790V770H130Z" fill="#dfb078" />{Array.from({length: 46}, (_, i) => <path key={i} d={`M${140 + i * 36} 776V1034`} stroke="#9a6a36" strokeWidth={3} opacity={0.35} />)}
<g transform="translate(960 900)">{[-420, -210, 0, 210, 420].map((x, i) => <path key={x} transform={`translate(${x} 0) rotate(${wave(t, 1, i * 0.2) * 9}) scale(3)`} d="M0 -16L5 -5L16 -5L7 3L11 15L0 8L-11 15L-7 3L-16 -5L-5 -5Z" fill={SK[i][0]} stroke="#fff3e0" strokeWidth={2.4} />)}</g>
{[0, 1].map((s) => <g key={s} transform={s ? 'translate(1920 0) scale(-1 1)' : ''}>{[0, 1, 2].map((i) => <path key={i} d={`M${190 + i * 44} 190h46q${8 + wave(t, 1, i * 0.1 + s * 0.3) * 8} 260 ${-14 + wave(t, 1, i * 0.1 + s * 0.3) * 12} 536h-40q10 -260 -6 -536z`} fill="url(#cu)" />)}</g>)}
<path d={`M170 170H1750V250${Array.from({length: 10}, (_, i) => `q-79 ${70 + wave(t, 1, i * 0.1) * 8} -158 0`).join('')}Z`} fill="#c43850" /><path d="M170 150H1750V186H170Z" fill="#ffd166" />
      </svg>
    </AbsoluteFill>
  );
};
