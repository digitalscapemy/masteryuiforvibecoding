// @ts-nocheck
import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, W, useT, wave} from '../lib';

const A = <T,>(n: number, f: (i: number) => T) => Array.from({length: n}, (_, i) => f(i));
const pts = (p: number[][], z = true) => 'M' + p.map((q) => q.map((v) => v.toFixed(1)).join(' ')).join('L') + (z ? 'Z' : '');

/** kerangka utama lama dengan gelendong | gelendong berputar mula henti, lampu kelip | bilik 60an | depan | poster 60an | jingga, teal, krim | atas */
export const U0520ReelMainframe: React.FC = () => {
  const t = useT();
  const rA = (i) => 360 * (t * 2) + 220 * wave(t, 2, i * 0.3) + 110 * wave(t, 3, i * 0.21), CB = ['#e0662f', '#2c7f7b', '#e0662f'];
  return (
    <AbsoluteFill style={{background: '#f3e3c3'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{position: 'absolute'}}>
        <defs><pattern id="d" width="14" height="14" patternUnits="userSpaceOnUse"><circle cx="4" cy="4" r="1.8" fill="#2b2a2e" opacity=".13" /></pattern></defs>
        <rect width={W} height={H} fill="#f3e3c3" />{[0, 1, 2, 3].map((i) => <circle key={i} cx={230} cy={210} r={260 - i * 58} fill={['#f0c05a', '#e9964a', '#e0662f', '#f3e3c3'][i]} opacity={0.9} />)}<rect y={250} width={W} height={10} fill="#2b2a2e" opacity={0} /><rect y={900} width={W} height={180} fill="#2c7f7b" />{A(16, (i) => A(3, (j) => (i + j) % 2 ? <path key={`${i}${j}`} d={pts([[960 + (i - 8) * 150 * (1 + j * 0.34), 900 + j * 60], [960 + (i - 7) * 150 * (1 + j * 0.34), 900 + j * 60], [960 + (i - 7) * 150 * (1.34 + j * 0.34), 960 + j * 60], [960 + (i - 8) * 150 * (1.34 + j * 0.34), 960 + j * 60]])} fill="#236a67" /> : null))}
        {[0, 1, 2].map((i) => { const x = 430 + i * 360, a = rA(i); return <g key={i} transform={`translate(${x} 0)`}><rect x={10} y={290} width={330} height={650} fill="#2b2a2e" opacity={0.2} transform="translate(16 12)" /><rect y={290} width={336} height={640} rx={10} fill="#fff7e6" /><rect y={290} width={336} height={44} rx={10} fill={CB[i]} /><rect x={20} y={352} width={296} height={360} rx={18} fill={i === 1 ? '#1d4f4d' : '#3a3438'} />
          {[[100, 450, 1], [236, 450, 1]].map(([cx, cy], j) => <g key={j} transform={`translate(${cx} ${cy})`}><circle r={66} fill="#8a5a3c" /><circle r={66 - (j ? 8 : 20)} fill="none" /><circle r={64} fill="none" stroke="#f3e3c3" strokeWidth={6} /><g transform={`rotate(${a * (j ? 1.15 : 1) * 0 + a})`}><circle r={58} fill="#e9dcc0" />{[0, 1, 2].map((q) => <path key={q} d="M-15 -20L-27 -50A57 57 0 0 1 27 -50L15 -20A25 25 0 0 0 -15 -20Z" fill={i === 1 ? '#1d4f4d' : '#5a3c2c'} transform={`rotate(${q * 120})`} />)}</g><circle r={17} fill={CB[i]} /><circle r={6} fill="#2b2a2e" /></g>)}
          <path d={`M42 480Q44 600 100 640H236Q292 600 294 480`} stroke="#c98a5a" strokeWidth={5} fill="none" /><rect x={128} y={600} width={80} height={60} rx={8} fill="#aab1b5" /><rect x={142} y={614} width={52} height={14} rx={4} fill="#2b2a2e" />{[[72, 668], [264, 668]].map(([cx, cy]) => <circle key={cx} cx={cx} cy={cy} r={14} fill="#aab1b5" />)}
          <rect x={20} y={732} width={296} height={120} rx={10} fill="#e9dcc0" />{A(24, (q) => { const on = wave(t, 3 + ((q * 5 + i) % 6), (q * 0.37 + i * 0.2)) > 0.1; return <circle key={q} cx={44 + (q % 8) * 35} cy={758 + Math.floor(q / 8) * 32} r={10} fill={on ? ['#ff8a3d', '#f7cf4a', '#4fc0b0'][q % 3] : '#b9a988'} />; })}<rect x={20} y={872} width={296} height={36} fill={CB[i]} opacity={0.9} /></g>; })}
        <g transform="translate(1560 520)"><rect x={-20} y={0} width={280} height={410} rx={10} fill="#fff7e6" /><rect x={-20} y={0} width={280} height={34} rx={10} fill="#f0c05a" /><path d="M-20 200L-60 260H240L260 200Z" fill="#aab1b5" />{A(15, (i) => <circle key={i} cx={-24 + (i % 5) * 58 - Math.floor(i / 5) * 9} cy={216 + Math.floor(i / 5) * 15} r={6} fill="#2b2a2e" />)}{[0, 1].map((i) => <g key={i} transform={`translate(${60 + i * 126} 116)`}><circle r={50} fill="#f3e3c3" stroke="#2b2a2e" strokeWidth={6} /><path d="M0 0V-36" stroke="#e0662f" strokeWidth={7} strokeLinecap="round" transform={`rotate(${62 * wave(t, 1 + i, i * 0.3)})`} /><circle r={7} fill="#2b2a2e" /></g>)}</g><rect width={W} height={H} fill="url(#d)" />
      </svg>
    </AbsoluteFill>
  );
};
