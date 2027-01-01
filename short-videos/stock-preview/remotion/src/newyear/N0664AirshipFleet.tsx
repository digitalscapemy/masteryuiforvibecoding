import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, useT, W, wave} from '../lib';

const md = (v: number, m = 1) => ((v % m) + m) % m;
/** Digit blok padat (evenodd), kotak 100×160. */
const BF: Record<number, string> = {2: 'M0 50V30Q0 0 30 0H70Q100 0 100 30V62Q100 78 88 88L40 126H100V160H0V122L66 68V40Q66 32 58 32H42Q34 32 34 40V50Z', 0: 'M30 0H70Q100 0 100 30V130Q100 160 70 160H30Q0 160 0 130V30Q0 0 30 0ZM34 42V118Q34 128 44 128H56Q66 128 66 118V42Q66 32 56 32H44Q34 32 34 42Z', 8: 'M30 0H70Q98 0 98 28V56Q98 72 86 79Q100 86 100 104V130Q100 160 70 160H30Q0 160 0 130V104Q0 86 14 79Q2 72 2 56V28Q2 0 30 0ZM36 38V56Q36 64 44 64H56Q64 64 64 56V38Q64 30 56 30H44Q36 30 36 38ZM34 102V120Q34 130 44 130H56Q66 130 66 120V102Q66 94 56 94H44Q34 94 34 102Z'};
const YR = [2, 0, 2, 8];
const AS = [['#c8452f', '#f6e4bd'], ['#1f6f7a', '#f6e4bd'], ['#e0a02e', '#7a2f1f'], ['#3c4f86', '#f6e4bd']];
const Cl = ({x, y, s, c, o = 1}: any) => <g transform={`translate(${x} ${y}) scale(${s})`} opacity={o}><path d="M-220 60Q-240 0 -170 -10Q-150 -80 -70 -60Q-20 -130 60 -80Q130 -110 160 -30Q230 -30 220 60Z" fill={c} /></g>;
/** Empat kapal udara dengan badan bertanda 2028 belayar di atas awan, poster retro. */
export const N0664AirshipFleet: React.FC = () => {
  const t = useT();
  return (
    <AbsoluteFill style={{background: '#f2c48a'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
<defs><linearGradient id="g" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#3f7f95" /><stop offset="0.5" stopColor="#f3cf98" /><stop offset="1" stopColor="#e98d5a" /></linearGradient><linearGradient id="sh" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#fff" stopOpacity="0.42" /><stop offset="0.45" stopColor="#fff" stopOpacity="0" /><stop offset="1" stopColor="#22102a" stopOpacity="0.45" /></linearGradient></defs>
<rect width={W} height={H} fill="url(#g)" /><circle cx={960} cy={640} r={260} fill="#fbe9bf" /><circle cx={960} cy={640} r={330} fill="none" stroke="#fbe9bf" strokeWidth={5} strokeDasharray="30 21.84" transform={`rotate(${t * 54} 960 640)`} />
{Array.from({length: 9}, (_, i) => <Cl key={i} x={md(i * 300 - t * 2700, 2700) - 350} y={720 + (i % 3) * 40} s={1.1 + (i % 2) * 0.4} c={['#f3b27a', '#eda069', '#f7c492'][i % 3]} />)}
{YR.map((d, n) => { const x = 300 + n * 440, y = [330, 480, 300, 450][n] + wave(t, 1, n * 0.27) * 22, [c, e] = AS[n]; return <g key={n} transform={`translate(${x + wave(t, 1, n * 0.2) * 12} ${y}) rotate(${wave(t, 1, n * 0.27 + 0.2) * 2})`}><path d="M-190 -20L-262 -98L-214 -104L-140 -50ZM-190 20L-262 98L-214 104L-140 50Z" fill={e} stroke="#3a1f2a" strokeWidth={6} strokeLinejoin="round" /><path d="M-216 0C-190 -96 -70 -128 30 -124C150 -118 212 -50 216 0C212 50 150 118 30 124C-70 128 -190 96 -216 0Z" fill={c} stroke="#3a1f2a" strokeWidth={7} /><path d="M-214 0C-150 -50 150 -54 216 0M-206 -26C-130 -110 120 -116 190 -66M-206 26C-130 110 120 116 190 66" stroke="#3a1f2a" strokeWidth={3} fill="none" opacity={0.35} /><path d="M216 0C212 -50 190 -82 160 -98Q186 0 160 98C190 82 212 50 216 0Z" fill={e} /><path d="M-216 0C-190 -96 -70 -128 30 -124C150 -118 212 -50 216 0C212 50 150 118 30 124C-70 128 -190 96 -216 0Z" fill="url(#sh)" /><ellipse cx={-10} cy={0} rx={82} ry={100} fill={e} /><g transform="translate(-58 -76) scale(0.96 0.95)"><path d={BF[d]} fillRule="evenodd" fill={c} /></g>
  <path d="M-60 116L-50 150M60 118L50 150" stroke="#3a1f2a" strokeWidth={6} /><path d="M-90 148H90L70 190Q0 204 -70 190Z" fill="#3a1f2a" />{[-50, -18, 14, 46].map((q) => <rect key={q} x={q} y={158} width={20} height={17} rx={4} fill="#ffe9a8" />)}<path d="M-90 168H-116" stroke="#3a1f2a" strokeWidth={8} /><ellipse cx={-118} cy={168} rx={6} ry={34} fill="#fff" opacity={0.5} /><path d={`M-118 ${168 - 32 * wave(t, 25, n * 0.2)}V${168 + 32 * wave(t, 25, n * 0.2)}`} stroke="#3a1f2a" strokeWidth={7} /></g>; })}
{Array.from({length: 8}, (_, i) => <Cl key={i} x={md(i * 340 - t * 5440, 2720) - 380} y={930 + (i % 3) * 36} s={1.5 + (i % 2) * 0.5} c={['#fbe9bf', '#f6d7a4', '#fff3d6'][i % 3]} />)}
{[0, 1, 2, 3, 4].map((i) => <path key={i} transform={`translate(${md(i * 90 + t * 2200, 2200) - 200} ${160 + (i % 3) * 30})`} d={`M0 0Q14 ${-16 - wave(t, 12, i * 0.2) * 12} 28 0Q42 ${-16 - wave(t, 12, i * 0.2) * 12} 56 0`} stroke="#3a1f2a" strokeWidth={5} fill="none" />)}
<rect x={16} y={16} width={1888} height={1048} fill="none" stroke="#fbe9bf" strokeWidth={22} />
      </svg>
    </AbsoluteFill>
  );
};
