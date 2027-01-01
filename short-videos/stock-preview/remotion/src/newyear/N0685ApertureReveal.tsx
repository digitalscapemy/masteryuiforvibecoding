import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, useT, W, wave} from '../lib';

/** Digit blok padat (evenodd), kotak 100×160. */
const BF: Record<number, string> = {2: 'M0 50V30Q0 0 30 0H70Q100 0 100 30V62Q100 78 88 88L40 126H100V160H0V122L66 68V40Q66 32 58 32H42Q34 32 34 40V50Z', 0: 'M30 0H70Q100 0 100 30V130Q100 160 70 160H30Q0 160 0 130V30Q0 0 30 0ZM34 42V118Q34 128 44 128H56Q66 128 66 118V42Q66 32 56 32H44Q34 32 34 42Z', 8: 'M30 0H70Q98 0 98 28V56Q98 72 86 79Q100 86 100 104V130Q100 160 70 160H30Q0 160 0 130V104Q0 86 14 79Q2 72 2 56V28Q2 0 30 0ZM36 38V56Q36 64 44 64H56Q64 64 64 56V38Q64 30 56 30H44Q36 30 36 38ZM34 102V120Q34 130 44 130H56Q66 130 66 120V102Q66 94 56 94H44Q34 94 34 102Z'};
const YR = [2, 0, 2, 8];
const N = 9;
/** Bilah iris kamera membuka mendedahkan 2028 bercahaya ambar. */
export const N0685ApertureReveal: React.FC = () => {
  const t = useT();
  const o = 0.5 - 0.5 * Math.cos(TAU * (t + 0.5)), R = 130 + o * 250, tw = (1 - o) * 46, CR = 520;
  return (
    <AbsoluteFill style={{background: '#0b0c10'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
<defs><radialGradient id="g"><stop offset="0.3" stopColor="#23262e" /><stop offset="1" stopColor="#08090c" /></radialGradient><radialGradient id="a"><stop offset="0" stopColor="#fff2c8" /><stop offset="0.4" stopColor="#ffb84a" /><stop offset="1" stopColor="#8a3a0c" /></radialGradient><linearGradient id="bl" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#5a606c" /><stop offset="0.5" stopColor="#2b2f38" /><stop offset="1" stopColor="#121419" /></linearGradient><linearGradient id="ri" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#6a707c" /><stop offset="0.5" stopColor="#1a1c22" /><stop offset="1" stopColor="#4a4f5a" /></linearGradient><clipPath id="c"><circle cx={960} cy={540} r={430} /></clipPath><radialGradient id="fl" cx="0.34" cy="0.28" r="0.5"><stop offset="0" stopColor="#bcd6ff" stopOpacity="0.5" /><stop offset="1" stopColor="#bcd6ff" stopOpacity="0" /></radialGradient></defs>
<rect width={W} height={H} fill="url(#g)" />{Array.from({length: 22}, (_, i) => <circle key={i} cx={(i * 397) % 1920 + wave(t, 1, i * 0.1) * 20} cy={(i * 251) % 1080} r={20 + (i * 17) % 50} fill={i % 3 ? '#ffb84a' : '#6fa8ff'} opacity={0.05 + 0.03 * wave(t, 2, i * 0.2)} />)}
<circle cx={960} cy={540} r={530} fill="url(#ri)" /><circle cx={960} cy={540} r={500} fill="#0b0c10" /><g transform={`rotate(${tw * 1.2} 960 540)`}>{Array.from({length: 90}, (_, i) => <path key={i} d="M960 18V38" stroke="#8a909c" strokeWidth={i % 5 ? 4 : 8} transform={`rotate(${i * 4} 960 540)`} />)}{[0, 72, 144, 216, 288].map((q) => <circle key={q} cx={960} cy={58} r={7} fill={q ? '#e9edf3' : '#ff5a3c'} transform={`rotate(${q} 960 540)`} />)}</g><circle cx={960} cy={540} r={452} fill="url(#ri)" />
<g clipPath="url(#c)"><rect x={500} y={90} width={920} height={900} fill="url(#a)" />{[0, 1, 2, 3].map((i) => <circle key={i} cx={960} cy={540} r={110 + i * 90 + wave(t, 2, i * 0.2) * 8} fill="none" stroke="#fff2c8" strokeWidth={3} opacity={0.4} />)}
  <g transform="translate(960 540)">{YR.map((d, n) => <g key={n} transform={`translate(${-318 + n * 165} -116) scale(1.4 1.45)`}><path d={BF[d]} fillRule="evenodd" fill="#5a1f06" opacity={0.4} transform="translate(5 7)" /><path d={BF[d]} fillRule="evenodd" fill="#2b0f04" /></g>)}</g>
  {Array.from({length: N}, (_, i) => { const a = (i * 360) / N + tw; return <g key={i} transform={`translate(960 540) rotate(${a})`}><path d={`M${-R * 0.364 - 60} ${-R}L${CR} ${-R}Q${CR + 120} ${-R - 260} ${CR - 80} -760H-560Q-420 ${-R - 250} ${-R * 0.364 - 60} ${-R}Z`} fill="url(#bl)" stroke="#08090c" strokeWidth={4} /><path d={`M${-R * 0.364 - 50} ${-R - 5}L${CR} ${-R - 5}`} stroke="#9aa2b0" strokeWidth={4} opacity={0.7} /></g>; })}</g>
<circle cx={960} cy={540} r={432} fill="none" stroke="#08090c" strokeWidth={18} /><circle cx={960} cy={540} r={430} fill="url(#fl)" /><path d="M640 300A400 400 0 0 1 860 160" stroke="#dce9ff" strokeWidth={22} strokeLinecap="round" fill="none" opacity={0.4} /><circle cx={1180} cy={790} r={34} fill="#ff9a5a" opacity={0.25} /><circle cx={1230} cy={840} r={18} fill="#8fc0ff" opacity={0.35} />
      </svg>
    </AbsoluteFill>
  );
};
