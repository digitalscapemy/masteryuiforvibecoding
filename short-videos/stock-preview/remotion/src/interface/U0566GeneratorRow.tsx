// @ts-nocheck
import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, W, useT, wave} from '../lib';

const A = <T,>(n: number, f: (i: number) => T) => Array.from({length: n}, (_, i) => f(i));

/** barisan penjana sandaran hidup | omboh dan roda berputar, paip bergetar | dewan kuasa | sisi | mekanikal flat | kuning, hitam | atas */
export const U0566GeneratorRow: React.FC = () => {
  const t = useT();
  const vb = 2.4 * wave(t, 30), K2 = '#1f2126', G = [60, 680, 1300];
  return (
    <AbsoluteFill style={{background: '#f2efe6'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{position: 'absolute'}}>
        <defs><pattern id="hz" width="44" height="44" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><rect width="22" height="44" fill="#f7bf1e" /><rect x="22" width="22" height="44" fill={K2} /></pattern></defs>
        <rect width={W} height={H} fill="#e6e2d6" />{A(9, (i) => <g key={i}><rect x={i * 230 - 20} y={0} width={26} height={860} fill="#d3cebf" /><path d={`M${i * 230 + 6} 150L${i * 230 + 210} 30M${i * 230 + 6} 30L${i * 230 + 210} 150`} stroke="#d3cebf" strokeWidth={10} /></g>)}<rect y={150} width={W} height={18} fill="#c3bdab" /><rect y={860} width={W} height={220} fill="#4b4f57" /><rect y={860} width={W} height={26} fill="url(#hz)" />
        {G.map((x, g) => <g key={g} transform={`translate(${x} ${vb * (g % 2 ? 1 : -1)})`}>
          <path d={`M420 480V300Q420 240 480 240H520V-20`} stroke={K2} strokeWidth={54} fill="none" transform={`translate(${vb} 0)`} /><path d={`M420 480V300Q420 240 480 240H520V-20`} stroke="#9aa0a8" strokeWidth={38} fill="none" transform={`translate(${vb} 0)`} /><path d="M410 470V300Q412 230 480 230H510V-20" stroke="#dfe3e8" strokeWidth={7} fill="none" transform={`translate(${vb} 0)`} />{[330, 400].map((y) => <rect key={y} x={390} y={y} width={60} height={15} rx={4} fill={K2} />)}
          <rect x={10} y={780} width={540} height={54} rx={8} fill={K2} /><rect x={40} y={834} width={80} height={28} fill={K2} /><rect x={440} y={834} width={80} height={28} fill={K2} />
          <rect x={150} y={520} width={380} height={262} rx={18} fill="#f7bf1e" stroke={K2} strokeWidth={9} /><rect x={150} y={520} width={380} height={40} rx={14} fill="#ffdf7a" /><rect x={172} y={730} width={336} height={30} fill="#d99a0c" />
          {[0, 1, 2, 3].map((i) => { const ph = TAU * (t * 10 + i / 4 + g * 0.1), cy = 640 + 24 * Math.cos(ph), cx = 24 * Math.sin(ph), py = cy - Math.sqrt(64 * 64 - cx * cx) ; const X = 218 + i * 82; return <g key={i}><rect x={X - 31} y={536} width={62} height={166} rx={8} fill="#2f333b" stroke={K2} strokeWidth={6} /><rect x={X - 25} y={py - 40} width={50} height={40} rx={6} fill="#c9ced5" stroke={K2} strokeWidth={4} /><path d={`M${X - 25} ${py - 28}h50M${X - 25} ${py - 18}h50`} stroke={K2} strokeWidth={3} /><path d={`M${X} ${py - 8}L${X + cx} ${cy}`} stroke="#8d949d" strokeWidth={13} strokeLinecap="round" /><circle cx={X} cy={640} r={34} fill="#59606a" opacity={0.7} /><circle cx={X + cx} cy={cy} r={11} fill="#f7bf1e" stroke={K2} strokeWidth={4} /><circle cx={X} cy={640} r={7} fill={K2} /><path d={`M${X - 20} 544h40`} stroke="#ff7a3a" strokeWidth={11} opacity={Math.pow(Math.max(0, -Math.cos(ph)), 6)} strokeLinecap="round" /></g>; })}
          <g transform="translate(92 660)"><circle r={104} fill={K2} /><circle r={92} fill="#8d949d" /><circle r={74} fill="#dfe3e8" /><g transform={`rotate(${360 * t * 10})`}>{A(6, (i) => <path key={i} d="M-11 -18L-8 -72H8L11 -18Z" fill="#59606a" transform={`rotate(${i * 60})`} />)}</g><circle r={26} fill="#f7bf1e" stroke={K2} strokeWidth={6} /></g>
          <rect x={300} y={790} width={200} height={0} /><g transform="translate(470 430)"><rect x={-20} y={-10} width={96} height={92} rx={10} fill={K2} /><circle cx={28} cy={30} r={26} fill="#fff" /><path d="M0 0V-18" stroke="#e0402a" strokeWidth={5} strokeLinecap="round" transform={`translate(28 32) rotate(${40 + 14 * wave(t, 6, g * 0.3)})`} /><circle cx={2} cy={68} r={6} fill="#5fe08a" /><circle cx={24} cy={68} r={6} fill="#5fe08a" opacity={0.5 + 0.5 * wave(t, 5)} /></g></g>)}
      </svg>
    </AbsoluteFill>
  );
};
