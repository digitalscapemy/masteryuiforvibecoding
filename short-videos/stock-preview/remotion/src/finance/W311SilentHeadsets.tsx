import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, useT, W, wave} from '../lib';

/** Pusat panggilan senyap: gelombang bunyi di atas setiap set kepala mengecil satu demi satu hingga rata, kemudian hidup semula. */
const ss = (x: number) => { const v = Math.min(1, Math.max(0, x)); return v * v * (3 - 2 * v); };
const X = [250, 605, 960, 1315, 1670];
const Head: React.FC<{l: number}> = ({l}) => (
  <g>
    <ellipse cy={304} rx={118} ry={16} fill="#03060f" opacity={0.7} /><path d="M-70 300C-70 284 70 284 70 300V306H-70Z" fill="#2a3557" /><rect x={-9} y={-20} width={18} height={310} fill="url(#p311)" /><path d="M-34 -28C-34 -44 34 -44 34 -28V-12H-34Z" fill="#34416a" />
    <path d="M-104 120C-128 -78 128 -78 104 120" fill="none" stroke="#1b2440" strokeWidth={34} strokeLinecap="round" /><path d="M-104 120C-128 -78 128 -78 104 120" fill="none" stroke="#4a5a8c" strokeWidth={22} strokeLinecap="round" /><path d="M-98 70C-104 -52 60 -60 84 10" fill="none" stroke="#93a5dc" strokeWidth={5} strokeLinecap="round" opacity={0.7} />
    {[-1, 1].map((s) => <g key={s} transform={`translate(${s * 108} 140)`}><rect x={-30} y={-62} width={60} height={124} rx={28} fill="#141b33" /><rect x={s > 0 ? -4 : -30} y={-58} width={34} height={116} rx={17} fill="url(#c311)" /><circle cx={s * 13} r={9} fill="#ffc940" opacity={0.16 + 0.84 * l} /></g>)}
    <path d="M-118 186C-124 262 -70 268 -28 250" fill="none" stroke="#4a5a8c" strokeWidth={9} strokeLinecap="round" /><rect x={-42} y={236} width={46} height={24} rx={12} fill="#10162b" transform="rotate(-18 -20 248)" /><circle cx={-20} cy={248} r={5} fill="#ffc940" opacity={0.2 + 0.8 * l} />
  </g>
);
export const W311SilentHeadsets: React.FC = () => {
  const t = useT();
  return (
    <AbsoluteFill style={{background: '#090e20'}}><svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
      <defs><radialGradient id="b311" cx=".5" cy=".62" r=".7"><stop offset="0" stopColor="#223059" /><stop offset="1" stopColor="#080c1c" /></radialGradient><linearGradient id="p311" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#55659a" /><stop offset="1" stopColor="#1c2544" /></linearGradient><linearGradient id="c311" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#5f71aa" /><stop offset="1" stopColor="#28325a" /></linearGradient><radialGradient id="g311"><stop offset="0" stopColor="#ffc940" stopOpacity=".38" /><stop offset="1" stopColor="#ffc940" stopOpacity="0" /></radialGradient><linearGradient id="d311" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#27345e" /><stop offset="1" stopColor="#0c1226" /></linearGradient></defs>
      <rect width={W} height={H} fill="url(#b311)" /><rect y={886} width={W} height={194} fill="url(#d311)" /><rect y={886} width={W} height={5} fill="#5c70ad" opacity={0.8} />
      {[0, 1, 2, 3].map((i) => <g key={i}><path d={`M${(X[i] + X[i + 1]) / 2} 560V886`} stroke="#3a4978" strokeWidth={12} strokeLinecap="round" opacity={0.7} /><path d={`M${(X[i] + X[i + 1]) / 2 - 3} 568V880`} stroke="#8fa2dc" strokeWidth={2} opacity={0.5} /></g>)}
      {X.map((x, i) => { const o = [3, 0, 4, 1, 2][i], l = 1 - ss((t - 0.08 - o * 0.09) / 0.1) * (1 - ss((t - 0.74 - i * 0.03) / 0.1)); return <g key={i}>
        <ellipse cx={x} cy={440} rx={210} ry={170} fill="url(#g311)" opacity={l} /><ellipse cx={x} cy={905} rx={150} ry={26} fill="url(#g311)" opacity={l} />
        {Array.from({length: 27}, (_, k) => { const u = (k - 13) / 13, h = 4 + l * 130 * Math.exp(-u * u * 3.2) * (0.35 + 0.65 * Math.abs(Math.sin(TAU * (t * (2 + ((k + i) % 3)) + k * 0.137 + i * 0.3)))); return <rect key={k} x={x + u * 142 - 3} y={440 - h / 2} width={6} height={h} rx={3} fill={l > 0.5 ? '#ffc940' : '#7d8fc6'} opacity={0.45 + 0.55 * (l > 0.5 ? l : 1 - l) * (1 - Math.abs(u) * 0.4)} />; })}
        <g transform={`translate(${x} 588) rotate(${l * 0.8 * wave(t, 3, i * 0.2)})`}><Head l={l} /></g></g>; })}
    </svg></AbsoluteFill>
  );
};
