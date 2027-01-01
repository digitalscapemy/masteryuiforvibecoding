import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, useT, W} from '../lib';

const ss = (a: number, b: number, v: number) => { const q = Math.max(0, Math.min(1, (v - a) / (b - a))); return q * q * (3 - 2 * q); };
const md = (v: number, m = 1) => ((v % m) + m) % m;
/** Digit blok padat (evenodd), kotak 100×160. */
const BF: Record<number, string> = {2: 'M0 50V30Q0 0 30 0H70Q100 0 100 30V62Q100 78 88 88L40 126H100V160H0V122L66 68V40Q66 32 58 32H42Q34 32 34 40V50Z', 0: 'M30 0H70Q100 0 100 30V130Q100 160 70 160H30Q0 160 0 130V30Q0 0 30 0ZM34 42V118Q34 128 44 128H56Q66 128 66 118V42Q66 32 56 32H44Q34 32 34 42Z', 8: 'M30 0H70Q98 0 98 28V56Q98 72 86 79Q100 86 100 104V130Q100 160 70 160H30Q0 160 0 130V104Q0 86 14 79Q2 72 2 56V28Q2 0 30 0ZM36 38V56Q36 64 44 64H56Q64 64 64 56V38Q64 30 56 30H44Q36 30 36 38ZM34 102V120Q34 130 44 130H56Q66 130 66 120V102Q66 94 56 94H44Q34 94 34 102Z'};
const YR = [2, 0, 2, 8];
const CU = [['#e2725b', '#b9503c'], ['#5b8a72', '#3f6a55'], ['#e0a63a', '#b57f1e'], ['#4f6d8f', '#365070']];
const PC = ['#f2c744', '#e2523f', '#3f8fc0', '#5aa35f', '#8a63b8', '#ef8a3c', '#2f4858', '#e88fb0'];
const Pen = ({c}: any) => <g><path d="M-17 -240H17V120H-17Z" fill={c} /><path d="M-17 -240H-6V120H-17Z" fill="#fff" opacity={0.25} /><path d="M7 -240H17V120H7Z" fill="#000" opacity={0.15} /><path d="M-17 -240L0 -296L17 -240Z" fill="#f4dcb4" /><path d="M-6 -276L0 -296L6 -276Z" fill="#33302e" /></g>;
/** Empat cawan seramik bertanda 2028 dengan pensel melompat masuk satu demi satu. */
export const N0712PenCups: React.FC = () => {
  const t = useT();
  const jp = (n: number, k: number) => { const v = md(t - (n * 2 + k) * 0.1 + 0.72), up = ss(0.0, 0.05, v) * (1 - ss(0.2, 0.25, v)), h = v < 0.25 ? Math.sin((v / 0.25) * Math.PI) : 0; return {h: h * 300, r: v < 0.25 ? 360 * ss(0.02, 0.23, v) : 0, up}; };
  return (
    <AbsoluteFill style={{background: '#e9d8c4'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
<defs><radialGradient id="g" cx="0.5" cy="0.25" r="0.95"><stop offset="0" stopColor="#fbf1e4" /><stop offset="1" stopColor="#d6bb9c" /></radialGradient>{CU.map((c, i) => <linearGradient key={i} id={'c' + i} x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor={c[1]} /><stop offset="0.28" stopColor={c[0]} /><stop offset="0.45" stopColor={c[0]} /><stop offset="1" stopColor={c[1]} /></linearGradient>)}</defs>
<rect width={W} height={H} fill="url(#g)" /><path d="M0 860Q960 830 1920 860V1080H0Z" fill="#c9a37c" /><path d="M0 860Q960 830 1920 860V884Q960 854 0 884Z" fill="#ddbd99" />
{YR.map((d, n) => { const x = 315 + n * 430; return <g key={n}><ellipse cx={x + 20} cy={946} rx={190} ry={26} fill="#8a6442" opacity={0.45} /><ellipse cx={x} cy={500} rx={152} ry={34} fill={CU[n][1]} /><ellipse cx={x} cy={504} rx={138} ry={27} fill="#3a2a20" />
  <clipPath id={'k' + n}><path d={`M${x - 400} -400H${x + 400}V504H${x + 138}A138 27 0 0 1 ${x - 138} 504H${x - 400}Z`} /></clipPath><g clipPath={`url(#k${n})`}>{[[-78, -11, 0], [-30, 4, 1], [34, -3, 2], [86, 12, 3]].map(([dx, a, k]) => { const j = k === 1 || k === 2 ? jp(n, k - 1) : {h: 0, r: 0}; return <g key={k} transform={`translate(${x + dx} ${500 - j.h}) rotate(${a + j.r} 0 -90)`}><Pen c={PC[(n * 3 + k) % 8]} /></g>; })}</g>
  <path d={`M${x - 152} 500L${x - 134} 900Q${x - 130} 936 ${x - 96} 940H${x + 96}Q${x + 130} 936 ${x + 134} 900L${x + 152} 500A152 34 0 0 1 ${x - 152} 500Z`} fill={`url(#c${n})`} /><path d={`M${x - 148} 560A150 34 0 0 0 ${x + 148} 560M${x - 136} 880A140 30 0 0 0 ${x + 136} 880`} stroke="#fff" strokeWidth={6} fill="none" opacity={0.4} /><g transform={`translate(${x - 74} 620) scale(1.48 1.42)`}><path d={BF[d]} fillRule="evenodd" fill="#000" opacity={0.18} transform="translate(3 4)" /><path d={BF[d]} fillRule="evenodd" fill="#fff8ec" /></g><path d={`M${x - 118} 560L${x - 106} 850`} stroke="#fff" strokeWidth={15} strokeLinecap="round" opacity={0.28} /></g>; })}
      </svg>
    </AbsoluteFill>
  );
};
