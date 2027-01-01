import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, pulse, useT, W, wave} from '../lib';

const md = (v: number, m = 1) => ((v % m) + m) % m;
/** Digit blok padat (evenodd), kotak 100×160. */
const BF: Record<number, string> = {2: 'M0 50V30Q0 0 30 0H70Q100 0 100 30V62Q100 78 88 88L40 126H100V160H0V122L66 68V40Q66 32 58 32H42Q34 32 34 40V50Z', 0: 'M30 0H70Q100 0 100 30V130Q100 160 70 160H30Q0 160 0 130V30Q0 0 30 0ZM34 42V118Q34 128 44 128H56Q66 128 66 118V42Q66 32 56 32H44Q34 32 34 42Z', 8: 'M30 0H70Q98 0 98 28V56Q98 72 86 79Q100 86 100 104V130Q100 160 70 160H30Q0 160 0 130V104Q0 86 14 79Q2 72 2 56V28Q2 0 30 0ZM36 38V56Q36 64 44 64H56Q64 64 64 56V38Q64 30 56 30H44Q36 30 36 38ZM34 102V120Q34 130 44 130H56Q66 130 66 120V102Q66 94 56 94H44Q34 94 34 102Z'};
const YR = [2, 0, 2, 8];
const r = mulberry32(765), HI = (s: number) => { const q = mulberry32(s); return Array.from({length: 17}, (_, i) => 30 + q() * 90 * (1 + Math.abs(i - 8) * 0.12)); }, M1 = HI(4);
/** Digit krom 2028 di atas grid retro yang mengalir dan matahari berjalur. */
export const N0765SynthGrid: React.FC = () => {
  const t = useT();
  const HZ = 690;
  return (
    <AbsoluteFill style={{background: '#1a0a3a'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
<defs><linearGradient id="g" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#120632" /><stop offset="0.5" stopColor="#5a1a78" /><stop offset="1" stopColor="#ff5fa8" /></linearGradient><linearGradient id="s" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#fff07a" /><stop offset="0.5" stopColor="#ff9a4a" /><stop offset="1" stopColor="#ff3f9a" /></linearGradient><linearGradient id="c" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#3a5fe0" /><stop offset="0.3" stopColor="#bfe4ff" /><stop offset="0.48" stopColor="#ffffff" /><stop offset="0.5" stopColor="#2a1048" /><stop offset="0.66" stopColor="#b53c98" /><stop offset="0.86" stopColor="#ffc9e8" /><stop offset="1" stopColor="#fff" /></linearGradient><linearGradient id="f" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#ff4fb0" /><stop offset="0.12" stopColor="#3a0f68" /><stop offset="1" stopColor="#12042e" /></linearGradient><clipPath id="k"><rect x={500} y={100} width={920} height={330} />{Array.from({length: 8}, (_, i) => { const u = md(i / 8 - t * 2), y = 430 + u * 280; return <rect key={i} x={500} y={y} width={920} height={Math.max(2, 35 - 4 - u * 22)} />; })}</clipPath></defs>
<rect width={W} height={HZ} fill="url(#g)" />{Array.from({length: 90}, (_, i) => <circle key={i} cx={(i * 397) % 1920} cy={(i * 173) % 460} r={1.4 + (i % 4) * 0.8} fill="#fff" opacity={0.5 + 0.45 * wave(t, 3, i * 0.17)} />)}<g clipPath="url(#k)"><circle cx={960} cy={430} r={330} fill="url(#s)" /></g>
{[0, 1].map((m) => <g key={m}>{M1.slice(0, -1).map((h, i) => { const x = i * 120, h2 = M1[i + 1], k = m ? 0.6 : 1; return Math.abs(i - 7.5) > 2.5 - m && <path key={i} d={`M${x} ${HZ}V${HZ - h * k}L${x + 60} ${HZ - (h + h2) * 0.72 * k}L${x + 120} ${HZ - h2 * k}V${HZ}Z`} fill={m ? '#3a1068' : '#260a50'} stroke={m ? '#ff5fc0' : '#8f4fe8'} strokeWidth={4} strokeLinejoin="round" />; })}</g>)}
<rect y={HZ} width={W} height={H - HZ} fill="url(#f)" />{Array.from({length: 41}, (_, i) => <path key={i} d={`M${960 + (i - 20) * 48} ${HZ}L${960 + (i - 20) * 330} 1080`} stroke="#ff6fd0" strokeWidth={4} opacity={0.75} />)}{Array.from({length: 13}, (_, i) => { const u = md(i / 13 + t * 3), y = HZ + 390 * (u ** 2.6); return <path key={i} d={`M0 ${y}H1920`} stroke="#ff8fe0" strokeWidth={1.5 + u * 6} opacity={0.3 + 0.7 * u} />; })}<rect y={HZ - 4} width={W} height={8} fill="#ffe0f4" />
<g transform={`translate(0 ${wave(t, 1) * 12})`}>{YR.map((d, n) => <g key={n} transform={`translate(${280 + n * 350} 200) skewX(-8) scale(3.0 2.7)`}><path d={BF[d]} fillRule="evenodd" fill="#ff3fa4" stroke="#ff3fa4" strokeWidth={17} strokeLinejoin="round" opacity={0.25} /><path d={BF[d]} fillRule="evenodd" fill="#1a0538" stroke="#1a0538" strokeWidth={11} strokeLinejoin="round" transform="translate(3 5)" /><path d={BF[d]} fillRule="evenodd" fill="url(#c)" stroke="#f2e4ff" strokeWidth={4} strokeLinejoin="round" /></g>)}{[[330, 190], [760, 640], [1120, 200], [1610, 290]].map(([x, y], i) => { const g = pulse(t * 2, i * 0.25, 0.08); return <path key={i} transform={`translate(${x} ${y}) scale(${g * 1.6 + 0.001}) rotate(${g * 60})`} d="M0 -50Q3 -4 50 0Q3 4 0 50Q-3 4 -50 0Q-3 -4 0 -50Z" fill="#fff" />; })}</g>
      </svg>
    </AbsoluteFill>
  );
};
