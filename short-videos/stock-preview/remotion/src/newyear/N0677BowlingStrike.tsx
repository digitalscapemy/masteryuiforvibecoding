import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, useT, W} from '../lib';

const cl = (v: number, a = 0, b = 1) => Math.max(a, Math.min(b, v));
const ss = (a: number, b: number, v: number) => { const q = Math.max(0, Math.min(1, (v - a) / (b - a))); return q * q * (3 - 2 * q); };
const md = (v: number, m = 1) => ((v % m) + m) % m;
/** Digit blok padat (evenodd), kotak 100×160. */
const BF: Record<number, string> = {2: 'M0 50V30Q0 0 30 0H70Q100 0 100 30V62Q100 78 88 88L40 126H100V160H0V122L66 68V40Q66 32 58 32H42Q34 32 34 40V50Z', 0: 'M30 0H70Q100 0 100 30V130Q100 160 70 160H30Q0 160 0 130V30Q0 0 30 0ZM34 42V118Q34 128 44 128H56Q66 128 66 118V42Q66 32 56 32H44Q34 32 34 42Z', 8: 'M30 0H70Q98 0 98 28V56Q98 72 86 79Q100 86 100 104V130Q100 160 70 160H30Q0 160 0 130V104Q0 86 14 79Q2 72 2 56V28Q2 0 30 0ZM36 38V56Q36 64 44 64H56Q64 64 64 56V38Q64 30 56 30H44Q36 30 36 38ZM34 102V120Q34 130 44 130H56Q66 130 66 120V102Q66 94 56 94H44Q34 94 34 102Z'};
const YR = [2, 0, 2, 8];
const PN = 'M0 -300C34 -300 46 -270 40 -236C34 -206 30 -196 36 -170C60 -110 70 -70 62 -10C58 20 46 40 34 44H-34C-46 40 -58 20 -62 -10C-70 -70 -60 -110 -36 -170C-30 -196 -34 -206 -40 -236C-46 -270 -34 -300 0 -300Z';
/** Bola boling melanggar empat pin bertanda 2028 yang tumbang dan berdiri semula. */
export const N0677BowlingStrike: React.FC = () => {
  const t = useT();
  const T = md(t), u = cl((T - 0.12) / 0.3), z = 1 - u, hit = ss(0.4, 0.56, T), up = ss(0.72, 0.92, T), k = hit * (1 - up), by = 1000 - u * 420, bs = 1.25 - u * 0.86, ball = T > 0.12 && T < 0.44, sh = T > 0.4 && T < 0.48 ? Math.sin(T * 400) * 6 * (0.48 - T) * 12 : 0;
  return (
    <AbsoluteFill style={{background: '#2a1420'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
<defs><linearGradient id="l" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#8f5526" /><stop offset="1" stopColor="#f0bd78" /></linearGradient><radialGradient id="b" cx="0.35" cy="0.28" r="0.85"><stop offset="0" stopColor="#ff8f7a" /><stop offset="0.4" stopColor="#d8263c" /><stop offset="1" stopColor="#5c0a1c" /></radialGradient><linearGradient id="p" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#d9d3d6" /><stop offset="0.3" stopColor="#fff" /><stop offset="0.7" stopColor="#f0eaea" /><stop offset="1" stopColor="#a89aa4" /></linearGradient><radialGradient id="s"><stop offset="0" stopColor="#ffe2b0" stopOpacity="0.75" /><stop offset="1" stopColor="#ffe2b0" stopOpacity="0" /></radialGradient></defs>
<rect width={W} height={H} fill="#2a1420" /><rect y={120} width={W} height={440} fill="#3c1c30" />{Array.from({length: 24}, (_, i) => <rect key={i} x={i * 82} y={120} width={40} height={440} fill="#331728" />)}<rect y={90} width={W} height={60} fill="#d8263c" />{Array.from({length: 33}, (_, i) => <circle key={i} cx={i * 60 + 10} cy={120} r={13} fill={Math.floor(t * 21 + i) % 3 === 0 ? '#fff3c0' : '#ffb13c'} />)}
<ellipse cx={960} cy={470} rx={900} ry={330} fill="url(#s)" opacity={0.6 + 0.3 * k} /><path d="M420 560H1500L1980 1090H-60Z" fill="url(#l)" />{Array.from({length: 15}, (_, i) => <path key={i} d={`M${420 + i * 77} 560L${-60 + i * 146} 1090`} stroke="#9c6430" strokeWidth={4} opacity={0.6} />)}<path d="M380 560H420L-60 1090H-180ZM1500 560H1540L2100 1090H1980Z" fill="#1a0c14" />{[-3, -2, -1, 0, 1, 2, 3].map((i) => <path key={i} d={`M${960 + i * 120} ${800 + Math.abs(i) * 30}l18 46h-36z`} fill="#7a3f1a" opacity={0.75} />)}
<g transform={`translate(${sh} 0)`}>{YR.map((d, n) => { const s = [-1, -1, 1, 1][n], p = n * 0.03, kk = ss(0.4 + p, 0.54 + p, T) * (1 - up), a = s * (84 + n * 7) * kk, ar = Math.sin(Math.PI * cl((T - 0.4) / 0.16)) * 90 * (n === 1 || n === 2 ? 1.4 : 0.7) * (T < 0.56 ? 1 : 0), x = 510 + n * 300 + s * kk * (n === 1 || n === 2 ? 80 : 120); return <g key={n}><ellipse cx={x + 8} cy={612} rx={88 + kk * 90} ry={17} fill="#2a1420" opacity={0.5 - ar * 0.002} /><g transform={`translate(${x} ${590 - ar + kk * 0}) rotate(${a} 0 20) scale(1.42)`}><path d={PN} fill="url(#p)" /><path d="M-36 -206Q0 -194 36 -206L34 -190Q0 -178 -34 -190ZM-32 -182Q0 -170 32 -182L36 -168Q0 -156 -36 -168Z" fill="#d8263c" /><g transform="translate(-35 -118) scale(0.7 0.74)"><path d={BF[d]} fillRule="evenodd" fill="#3c1c30" /></g><path d="M-20 -280Q-30 -250 -20 -220" stroke="#fff" strokeWidth={9} fill="none" strokeLinecap="round" /></g></g>; })}</g>
{ball && <g transform={`translate(${960 + Math.sin(u * 3) * 60 - 30} ${by}) scale(${bs})`}><ellipse cy={150} rx={170} ry={28} fill="#2a1420" opacity={0.5} /><circle r={170} fill="url(#b)" /><g transform={`rotate(${u * 900})`}><circle cx={-30} cy={-70} r={20} fill="#3a0612" /><circle cx={30} cy={-76} r={20} fill="#3a0612" /><circle cx={4} cy={-16} r={23} fill="#3a0612" /></g><path d="M-120 -70Q-90 -130 -30 -146" stroke="#fff" strokeWidth={20} strokeLinecap="round" fill="none" opacity={0.6} /></g>}
{T > 0.4 && T < 0.6 && Array.from({length: 26}, (_, i) => { const v = (T - 0.4) / 0.2, a = i * 0.9; return <path key={i} transform={`translate(${960 + Math.cos(a) * v * (260 + (i % 5) * 90)} ${500 + Math.sin(a) * v * (160 + (i % 4) * 50)}) scale(${1 - v}) rotate(${i * 40})`} d="M0 -34L9 -9L34 0L9 9L0 34L-9 9L-34 0L-9 -9Z" fill={i % 2 ? '#ffd23f' : '#fff'} />; })}
      </svg>
    </AbsoluteFill>
  );
};
