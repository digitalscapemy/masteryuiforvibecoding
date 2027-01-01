import React from 'react';
import {AbsoluteFill} from 'remotion';
import {useT} from '../lib';
import {Svg, clamp, mod} from './kit0104';
/** Pinggan seramik sebagai jam tanpa angka: dua belas biji anggur melantun ikut detik. */
const petal = (r: number, n: number, k: number, o = 0) => Array.from({length: n}, (_, i) => `rotate(${(i / n) * 360 + o}) translate(0 ${-r}) scale(${k})`);
export const N0031TwelveGrapes: React.FC = () => {
  const t = useT(), s = mod(t) * 12, n = Math.floor(s), f = s - n, e = clamp(f / 0.28), step = n + e + 0.06 * Math.sin(e * Math.PI), B = '#1f4fa8', L = '#5b8fe0';
  return (
    <AbsoluteFill style={{background: '#f0b64a'}}>
      <Svg>
        <defs><radialGradient id="pl" cx="0.42" cy="0.36" r="0.7"><stop offset="0" stopColor="#ffffff" /><stop offset="0.8" stopColor="#f2f3ee" /><stop offset="1" stopColor="#cfd6dc" /></radialGradient><radialGradient id="gg" cx="0.35" cy="0.3" r="0.8"><stop offset="0" stopColor="#f0ffb8" /><stop offset="0.45" stopColor="#a8d04a" /><stop offset="1" stopColor="#4d7d1c" /></radialGradient></defs>
        {Array.from({length: 7}, (_, j) => Array.from({length: 12}, (_, i) => <g key={`${i}-${j}`} transform={`translate(${i * 170 + 25} ${j * 170 + 30})`}><rect x={-82} y={-82} width={164} height={164} fill={(i + j) % 2 ? '#f6c460' : '#eeac3a'} /><path d="M0 -70Q18 -18 70 0Q18 18 0 70Q-18 18 -70 0Q-18 -18 0 -70Z" fill="none" stroke="#d98a1f" strokeWidth={5} /><circle r={12} fill="#d98a1f" /></g>))}
        <circle cx={984} cy={574} r={515} fill="#8a4a06" opacity={0.35} />
        <g transform="translate(960 540)">
          <circle r={512} fill="url(#pl)" /><circle r={500} fill="none" stroke={B} strokeWidth={14} /><circle r={478} fill="none" stroke={B} strokeWidth={4} /><circle r={300} fill="none" stroke={B} strokeWidth={8} /><circle r={284} fill="none" stroke={L} strokeWidth={4} />
          {petal(390, 12, 1, 15).map((m, i) => <g key={i} transform={m}><path d="M0 56C-34 20 -34 -22 0 -60C34 -22 34 20 0 56Z" fill={L} opacity={0.6} /><path d="M0 40C-16 16 -16 -14 0 -40C16 -14 16 16 0 40Z" fill={B} /><path d="M-46 30Q-22 20 -18 -14M46 30Q22 20 18 -14" stroke={B} strokeWidth={6} fill="none" strokeLinecap="round" /></g>)}
          {petal(208, 16, 1).map((m, i) => <g key={i} transform={m}><path d="M0 44C-20 14 -14 -16 0 -40C14 -16 20 14 0 44Z" fill={i % 2 ? B : '#e2503f'} opacity={0.9} /></g>)}
          {petal(120, 12, 0.8).map((m, i) => <path key={i} transform={m} d="M0 40C-26 10 -18 -20 0 -40C18 -20 26 10 0 40Z" fill="none" stroke={B} strokeWidth={6} />)}
          {petal(390, 12, 1).map((m, i) => { const d = mod(s - i, 12), j = d < 0.8 ? Math.sin((d / 0.8) * Math.PI) : 0; return <g key={i} transform={m}><ellipse cx={6} cy={14 + j * 26} rx={46 - j * 8} ry={44 - j * 8} fill="#1b2c50" opacity={0.3} /><g transform={`translate(0 ${-j * 16}) scale(${1 + j * 0.28}) rotate(${-i * 30})`}><path d="M0 -44Q6 -66 24 -70" stroke="#7a5a24" strokeWidth={7} fill="none" strokeLinecap="round" /><circle r={45} fill="url(#gg)" /><path d="M-26 -14A32 32 0 0 1 -4 -32" stroke="#fff" strokeWidth={9} strokeLinecap="round" fill="none" opacity={0.9} /><path d="M10 34A36 36 0 0 0 33 12" stroke="#e8ffa0" strokeWidth={5} strokeLinecap="round" fill="none" opacity={0.7} /></g></g>; })}
          <g transform="translate(8 14)" opacity={0.28} stroke="#0d1f3b" strokeLinecap="round"><path d="M0 40L0 -190" strokeWidth={24} /><path d="M0 50L0 -300" strokeWidth={16} transform={`rotate(${step * 30})`} /></g>
          <path d="M-13 46L-9 -150L-26 -150L0 -208L26 -150L9 -150L13 46Z" fill="#16316e" /><g transform={`rotate(${step * 30})`}><path d="M-10 62L-6 -270L0 -318L6 -270L10 62Z" fill="#e2503f" /><circle cy={62} r={18} fill="#e2503f" /></g><circle r={26} fill="#16316e" /><circle r={11} fill="#f6c460" />
        </g>
      </Svg>
    </AbsoluteFill>
  );
};
