import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, useT, W, wave} from '../lib';

const md = (v: number, m = 1) => ((v % m) + m) % m;
/** Digit blok padat (evenodd), kotak 100×160. */
const BF: Record<number, string> = {2: 'M0 50V30Q0 0 30 0H70Q100 0 100 30V62Q100 78 88 88L40 126H100V160H0V122L66 68V40Q66 32 58 32H42Q34 32 34 40V50Z', 0: 'M30 0H70Q100 0 100 30V130Q100 160 70 160H30Q0 160 0 130V30Q0 0 30 0ZM34 42V118Q34 128 44 128H56Q66 128 66 118V42Q66 32 56 32H44Q34 32 34 42Z', 8: 'M30 0H70Q98 0 98 28V56Q98 72 86 79Q100 86 100 104V130Q100 160 70 160H30Q0 160 0 130V104Q0 86 14 79Q2 72 2 56V28Q2 0 30 0ZM36 38V56Q36 64 44 64H56Q64 64 64 56V38Q64 30 56 30H44Q36 30 36 38ZM34 102V120Q34 130 44 130H56Q66 130 66 120V102Q66 94 56 94H44Q34 94 34 102Z'};
const YR = [2, 0, 2, 8];
const C = [['#ff6a5a', '#d8323a', '#7c1020'], ['#ffd76a', '#f0a820', '#8f5806'], ['#5fdcc8', '#1ca48e', '#07564a'], ['#9fb4ff', '#5a72e0', '#26327c']];
/** Empat gasing berlaker bertanda 2028 berpusing dan bergoyang di atas meja. */
export const N0732SpinningTops: React.FC = () => {
  const t = useT();
  return (
    <AbsoluteFill style={{background: '#24305c'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
<defs><radialGradient id="g" cx="0.5" cy="0.3" r="0.9"><stop offset="0" stopColor="#4f63b0" /><stop offset="1" stopColor="#161c3c" /></radialGradient>{C.map((c, i) => <linearGradient key={i} id={'t' + i} x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor={c[2]} /><stop offset="0.3" stopColor={c[0]} /><stop offset="0.55" stopColor={c[1]} /><stop offset="1" stopColor={c[2]} /></linearGradient>)}<linearGradient id="m" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#8a6a2a" /><stop offset="0.35" stopColor="#fff0b8" /><stop offset="1" stopColor="#7a5a1e" /></linearGradient></defs>
<rect width={W} height={H} fill="url(#g)" /><path d="M0 760Q960 720 1920 760V1080H0Z" fill="#7a2f2a" /><path d="M0 760Q960 720 1920 760V778Q960 738 0 778Z" fill="#a8483c" />{Array.from({length: 8}, (_, i) => <path key={i} d={`M0 ${800 + i * 36}Q960 ${764 + i * 40} 1920 ${800 + i * 36}`} stroke="#642420" strokeWidth={4} fill="none" opacity={0.6} />)}
{YR.map((d, n) => { const x = 310 + n * 434, pr = TAU * (t * 3 + n * 0.27), lean = 7 + 3 * wave(t, 1, n * 0.25), a = Math.sin(pr) * lean, dx = Math.cos(TAU * (t + n * 0.25)) * 16, fb = Math.cos(pr) * 0.05, sp = md(t * 14 + n * 0.2); return <g key={n}><ellipse cx={x + dx + a * 3} cy={902} rx={150} ry={22} fill="#3c100e" opacity={0.6} />{[0, 1].map((k) => { const u = md(t * 3 + k / 2 + n * 0.2); return <ellipse key={k} cx={x + dx} cy={900} rx={30 + u * 190} ry={6 + u * 30} fill="none" stroke="#ffb9a0" strokeWidth={4} opacity={0.35 * Math.sin(Math.PI * u)} />; })}<g transform={`translate(${x + dx} 898) rotate(${a})`}><path d="M-13 -60L0 0L13 -60Z" fill="url(#m)" /><path d="M-176 -330C-170 -200 -80 -90 -22 -50H22C80 -90 170 -200 176 -330Z" fill={`url(#t${n})`} /><path d="M-166 -260C-90 -226 90 -226 166 -260L150 -222C80 -190 -80 -190 -150 -222Z" fill="#fff4dc" opacity={0.85} /><path d="M-96 -130Q0 -108 96 -130L78 -106Q0 -88 -78 -106Z" fill="#fff4dc" opacity={0.6} /><g transform={`translate(0 -330) scale(1 ${0.34 + fb})`}><circle r={178} fill={C[n][2]} cy={26} /><circle r={178} fill={C[n][1]} /><circle r={150} fill="none" stroke="#fff4dc" strokeWidth={9} opacity={0.7} /><g transform={`rotate(${sp * 360})`}>{[0, 120, 240].map((q) => <path key={q} d="M0 -138A138 138 0 0 1 119 -69L60 -35A70 70 0 0 0 0 -70Z" fill="#fff" opacity={0.14} transform={`rotate(${q})`} />)}</g></g><rect x={-15} y={-470} width={30} height={142} rx={13} fill="url(#m)" /><ellipse cy={-470} rx={21} ry={10} fill="#fff0b8" /><path d="M-130 -300Q-116 -210 -60 -140" stroke="#fff" strokeWidth={13} fill="none" strokeLinecap="round" opacity={0.35} /></g>
  <g transform={`translate(${x + dx + a * 9.5} ${330 + Math.abs(a) * 1.2 - 20}) rotate(${a * 0.5})`}><ellipse cy={40} rx={104} ry={118} fill="#0c1230" opacity={0.3} /><circle cy={30} r={108} fill="#fff4dc" /><circle cy={30} r={94} fill="none" stroke={C[n][1]} strokeWidth={8} /><g transform="translate(-44 -38) scale(0.88 0.86)"><path d={BF[d]} fillRule="evenodd" fill={C[n][1]} /></g></g></g>; })}
      </svg>
    </AbsoluteFill>
  );
};
