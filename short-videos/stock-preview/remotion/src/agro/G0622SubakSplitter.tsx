import React from 'react';
import {H, TAU, useT, W, wave} from '../lib';

const R = <T,>(n: number, f: (i: number) => T) => Array.from({length: n}, (_, i) => f(i));
const fr = (x: number) => ((x % 1) + 1) % 1;
const Sv: React.FC<{bg: string; children: React.ReactNode}> = ({bg, children}) => <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{background: bg}}>{children}</svg>;
/** Batik: arus nila dari atas melalui bendul bertakuk, terbelah kepada lima alur berhias isen. */
const N = '#14295a', C = '#f4e4c1', S = '#8a4b22', G2 = '#c98a3c', GP = [250, 500, 750, 1000, 1250];
export const G0622SubakSplitter: React.FC = () => {
  const t = useT();
  const Mo = (x: number, y: number, s: number, k: number) => <g key={`${x}${y}`} transform={`translate(${x} ${y}) rotate(${4 * wave(t, 1, k * 0.2)}) scale(${s})`}>{R(8, (i) => <g key={i} transform={`rotate(${i * 45})`}><path d="M0 0C-20 -26 -16 -56 0 -72C16 -56 20 -26 0 0Z" fill={i % 2 ? G2 : C} stroke={S} strokeWidth={4} /><path d="M0 -14V-54" stroke={S} strokeWidth={3} strokeDasharray="5 5" /></g>)}<circle r={13} fill={N} stroke={C} strokeWidth={4} /></g>;
  return (
    <Sv bg={S}>
      <defs><pattern id="dt" width="26" height="26" patternUnits="userSpaceOnUse"><circle cx="6" cy="6" r="3" fill={G2} /><circle cx="19" cy="19" r="3" fill={G2} /></pattern><pattern id="sq" width="44" height="44" patternUnits="userSpaceOnUse"><path d="M22 4Q40 22 22 40Q4 22 22 4Z" fill="none" stroke={G2} strokeWidth="3" /><circle cx="22" cy="22" r="3.5" fill={C} /></pattern></defs>
      <rect width={W} height={H} fill={S} /><rect width={W} height={H} fill="url(#dt)" opacity={0.6} />
      {/* terusan atas */}
      <path d="M90 -10H1410V420H90Z" fill={N} stroke={C} strokeWidth={12} />
      {R(16, (j) => { const x0 = 130 + j * 82; return <path key={j} d={R(26, (i) => { const y = -40 + i * 18; return `${i ? 'L' : 'M'}${(x0 + 15 * Math.sin(TAU * (y / 150 - 2 * t + j * 0.13))).toFixed(1)} ${y}`; }).join('')} stroke={j % 3 === 1 ? G2 : C} strokeWidth={j % 3 === 1 ? 5 : 8} strokeDasharray={j % 2 ? '60 14 8 18' : '12 13'} strokeDashoffset={-t * (j % 2 ? 300 : 300)} fill="none" strokeLinecap="round" />; })}
      {/* alur bawah */}
      {GP.map((x, j) => <g key={j}><path d={`M${x - 66} 470V1090H${x + 66}V470Z`} fill={N} stroke={C} strokeWidth={10} />{[-40, -14, 14, 40].map((o, q) => <path key={q} d={R(36, (i) => { const y = 440 + i * 19; return `${i ? 'L' : 'M'}${(x + o + 9 * Math.sin(TAU * (y / 150 - 2 * t + q * 0.2 + j * 0.3))).toFixed(1)} ${y}`; }).join('')} stroke={q % 2 ? G2 : C} strokeWidth={q % 2 ? 5 : 8} strokeDasharray={q % 2 ? '12 13' : '60 14 8 18'} strokeDashoffset={-t * 300} fill="none" strokeLinecap="round" />)}</g>)}
      {/* petak antara alur */}
      {[...GP.slice(0, -1).map((x) => x + 125)].map((x, j) => <g key={j}><path d={`M${x - 46} 500H${x + 46}V1090H${x - 46}Z`} fill="url(#sq)" />{[570, 740, 910].map((y, q) => <g key={q} transform={`translate(${x} ${y})`}>{[-44, -22, 0, 22, 44].map((a, i) => <path key={i} d="M0 60Q-9 0 0 -56Q9 0 0 60Z" fill={i % 2 ? C : '#dfae5c'} stroke={N} strokeWidth={3} transform={`rotate(${a * 0.7 + 3 * wave(t, 2, j * 0.2 + q * 0.3)} 0 60)`} />)}</g>)}</g>)}
      {/* bendul kayu bertakuk */}
      <rect x={60} y={416} width={1380} height={66} rx={14} fill={G2} stroke={N} strokeWidth={9} />{R(9, (i) => <path key={i} d={`M${80 + i * 150} ${436 + (i % 3) * 12}q60 -8 130 0`} stroke={S} strokeWidth={4} fill="none" />)}
      {GP.map((x, j) => <g key={j}><path d={`M${x - 46} 408H${x + 46}V492H${x - 46}Z`} fill={N} />{[-30, -10, 10, 30].map((o, q) => <path key={q} d={`M${x + o} 404V496`} stroke={q % 2 ? G2 : C} strokeWidth={9} strokeDasharray="18 12" strokeDashoffset={-t * 30 * 12} strokeLinecap="round" />)}<path d={`M${x - 52} 404V496M${x + 52} 404V496`} stroke={C} strokeWidth={9} strokeLinecap="round" />
        {[0, 1, 2].map((q) => { const u = fr(t * 3 + q / 3 + j * 0.2); return <path key={q} d={`M${x - 20 - 30 * u} ${510 + 80 * u}q${20 + 30 * u} ${26} ${40 + 60 * u} 0`} stroke={C} strokeWidth={6} fill="none" opacity={1 - u} />; })}</g>)}
      {/* bingkai kanan: ruang tenang */}
      <path d="M1500 -10H1930V1090H1500Z" fill="#f1dfb8" /><path d="M1500 -10V1090" stroke={N} strokeWidth={16} /><path d="M1526 -10V1090" stroke={S} strokeWidth={7} strokeDasharray="2 20" strokeLinecap="round" />{Mo(1840, 90, 1, 0)}{Mo(1840, 990, 1, 1)}{Mo(1600, 1010, 0.6, 2)}{Mo(1600, 80, 0.6, 3)}
      {Mo(30, 540, 0.9, 4)}{Mo(40, 800, 0.9, 5)}{Mo(1400, 640, 0.75, 6)}{Mo(1400, 900, 0.75, 7)}
    </Sv>
  );
};
