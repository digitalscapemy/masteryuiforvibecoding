import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, useT, W} from '../lib';
import {mod, clamp, ss, mix, arr, headPath, stringsD, Racket, Grain, Svg, LG, RG, RPal} from './bm';

const Old: React.FC<{x: number; k: number; lit: number; t: number}> = ({x, k, lit, t}) => { const y = 400; if (k === 0) return <g transform={`translate(${x} ${y})`}><path d={stringsD(12)} stroke="#e8d3a5" strokeWidth={2} /><path d="M-9 118H9V420H-9Z" fill="#b57a3c" /><path d={headPath()} fill="none" stroke="#7a4a1c" strokeWidth={22} /><path d={headPath()} fill="none" stroke="#c98d4a" strokeWidth={13} /><path d="M-26 104Q0 134 26 104L10 168H-10Z" fill="#a5652c" /><path d="M-15 400H15V560H-15Z" fill="#6b3418" /><path d={arr(9, (i) => `M-15 ${412 + i * 17}L15 ${404 + i * 17}`).join('')} stroke="#3f1c0a" strokeWidth={4} /></g>; const P: Partial<RPal>[] = [{}, {fr: '#aab4c0', fr2: '#e8edf2', sh: '#8f9aa8', gr: '#2a2420', gr2: '#4a3f38'}, {fr: '#3f8fd0', fr2: '#ffffff', sh: '#c5ced8', gr: '#ffffff', gr2: '#9fb6c8'}, {fr: '#1b1d22', fr2: '#ff5a2c', sh: '#1b1d22', gr: '#ff5a2c', gr2: '#a5300f', st: '#ffe9a0'}]; void lit; void t; return <Racket x={x} y={y} s={1.02} n={[0, 14, 18, 22][k]} fw={[0, 7, 9, 10][k]} pal={P[k]} />; };
export const P0517RacketEvolutionRow: React.FC = () => {
  const t = useT(), q = mod(t) * 4;
  return (
    <AbsoluteFill><Svg bg="#8a5a30">
      <defs><LG id="w" s={[[0, '#7a4a24'], [1, '#a56f3c']]} /><LG id="n" s={[[0, '#3a210f'], [1, '#5f3a1c']]} /><LG id="b" s={[[0, '#fff0b8', 0.85], [1, '#ffd872', 0.05]]} /><RG id="g" s={[[0, '#ffe08a', 0.8], [1, '#ffe08a', 0]]} /><LG id="p" s={[[0, '#d9a968'], [1, '#8a5a2c']]} /></defs>
      <rect width={W} height={H} fill="url(#w)" />{arr(33, (i) => <path key={i} d={`M${i * 60} 0V${H}`} stroke="#6b3f1c" strokeWidth={3} opacity={0.35} />)}
      {[0, 1, 2, 3].map((k) => { const x = 300 + k * 440, d = Math.min(Math.abs(q - k - 0.5), 4 - Math.abs(q - k - 0.5)), lit = 0.12 + 0.88 * (1 - ss(0.35, 0.85, d)); return <g key={k}><path d={`M${x - 170} 940V330A170 170 0 0 1 ${x + 170} 330V940Z`} fill="url(#n)" /><path d={`M${x - 170} 940V330A170 170 0 0 1 ${x + 170} 330V940`} fill="none" stroke="#d9a968" strokeWidth={12} /><ellipse cx={x} cy={520} rx={170} ry={330} fill="url(#g)" opacity={lit * 0.5} /><path d={`M${x - 26} 176H${x + 26}L${x + 150} 920H${x - 150}Z`} fill="url(#b)" opacity={lit * 0.62} />
        <g transform={`translate(${x} 0) scale(${(Math.cos(TAU * ss(0.0, 1, clamp(q - k)) * 1) || 0.02).toFixed(3)} 1) translate(${-x} 0)`}><Old x={x} k={k} lit={lit} t={t} /></g>
        <rect x={x - 26} y={162} width={52} height={20} rx={8} fill="#d9a968" /><rect x={x - 130} y={936} width={260} height={30} rx={6} fill="url(#p)" /><rect x={x - 96} y={966} width={192} height={120} fill="#6b3f1c" /><rect x={x - 62} y={996} width={124} height={34} rx={5} fill={mix('#a5773a', '#ffe08a', lit)} /></g>; })}
      <path d="M0 110H1920" stroke="#d9a968" strokeWidth={10} /><path d="M0 74H1920" stroke="#5f3a1c" strokeWidth={26} />
    </Svg><Grain a={0.06} /></AbsoluteFill>
  );
};
