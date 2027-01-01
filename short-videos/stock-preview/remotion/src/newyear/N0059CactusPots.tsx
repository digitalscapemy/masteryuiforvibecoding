import React from 'react';
import {AbsoluteFill} from 'remotion';
import {useT, W, wave} from '../lib';
import {Dig, Svg, sm, word} from './kit0104';
/** Empat kaktus comel berbentuk digit dalam pasu, bunga meletup mekar. */
const G = word({y: 268, h: 420, font: 'round', gap: 62}), POT = [['#e2725b', '#b9503c'], ['#f2b84b', '#cf8f22'], ['#5aa9b8', '#37808e'], ['#e58fa8', '#c0627e']];
export const N0059CactusPots: React.FC = () => {
  const t = useT();
  return (
    <AbsoluteFill style={{background: '#fdeedd'}}>
      <Svg>
        <rect x={110} y={56} width={1700} height={740} rx={30} fill="#bfe3ea" /><circle cx={1450} cy={250} r={105} fill="#ffe08a" /><path d="M110 640Q500 470 900 620T1810 560V796H110Z" fill="#f3cfa0" /><path d="M110 720Q600 610 1100 730T1810 690V796H110Z" fill="#e8b57c" />
        {[[420, 190], [1000, 130], [1640, 220]].map(([x, y], i) => <g key={i} transform={`translate(${x + 40 * wave(t, 1, i * 0.3)} ${y})`} fill="#fff" opacity={0.9}><ellipse rx={84} ry={25} /><circle cx={-22} cy={-16} r={32} /><circle cx={24} cy={-12} r={26} /></g>)}
        <path d="M110 86a30 30 0 0 1 30 -30H1780a30 30 0 0 1 30 30V796H110ZM960 56V796" fill="none" stroke="#fff" strokeWidth={26} /><rect x={0} y={872} width={W} height={60} fill="#d9a066" /><rect x={0} y={872} width={W} height={15} fill="#efc08c" /><rect y={932} width={W} height={150} fill="#f6dcc0" />
        {G.map((g) => { const cx = g.x + 50 * g.s, sw = wave(t, 1, -g.i * 0.14), P = g.pts(33), [a, b] = POT[g.i]; return (
          <g key={g.i}>
            <ellipse cx={cx + 12} cy={892} rx={150} ry={13} fill="#7a4a22" opacity={0.35} />
            <g transform={`rotate(${sw * 1.6} ${cx} 740) translate(0 ${4 * sw})`}>
              <Dig g={[g]} w={92} c="#1f6a4a" /><Dig g={[g]} w={82} c="#3fa06a" /><Dig g={[g]} w={56} c="#5cbd80" dx={-5} dy={-5} /><Dig g={[g]} w={48} c="#3fa06a" dx={-3} dy={-2} /><Dig g={[g]} w={20} c="#5cbd80" dx={-5} dy={-5} /><Dig g={[g]} w={12} c="#3fa06a" dx={-4} dy={-4} />
              {P.map((p, i) => [-32, 0, 32].map((k, j) => <g key={`${i}${j}`} transform={`translate(${p.x - Math.sin(p.a) * k} ${p.y + Math.cos(p.a) * k}) rotate(${i * 40 + j * 30})`}><path d="M-8 0H8M0 -8V8" stroke="#fffbe0" strokeWidth={3} strokeLinecap="round" /></g>))}
              {[0.02, 0.34, 0.7].map((u, j) => { const p = P[Math.floor(u * (P.length - 1))], q = 0.35 + 0.65 * sm(-0.5, 0.7, wave(t, 1, -g.i * 0.17 - j * 0.3 + 0.2)), nx = j === 1 ? Math.sin(p.a) : -0.2, ny = j === 1 ? -Math.cos(p.a) : -1; return <g key={j} transform={`translate(${p.x + nx * 42} ${p.y + ny * 42}) scale(${q}) rotate(${j * 30 + 10 * sw})`}>{[0, 1, 2, 3, 4, 5, 6].map((m) => <ellipse key={m} cx={0} cy={-24} rx={12} ry={24} fill={m % 2 ? '#ff5f8f' : '#ff86ab'} transform={`rotate(${m * 51.4})`} />)}<circle r={12} fill="#ffd84a" /></g>; })}
            </g>
            <path d={`M${cx - 128} 762H${cx + 128}L${cx + 96} 892H${cx - 96}Z`} fill={a} /><path d={`M${cx + 40} 762H${cx + 128}L${cx + 96} 892H${cx + 26}Z`} fill={b} opacity={0.55} /><rect x={cx - 142} y={718} width={284} height={54} rx={12} fill={a} /><rect x={cx - 142} y={760} width={284} height={12} rx={6} fill={b} /><path d={`M${cx - 104} 812${Array.from({length: 8}, (_, i) => `l13 ${i % 2 ? 22 : -22}l13 ${i % 2 ? -22 : 22}`).join('')}`} stroke="#fff6e6" strokeWidth={7} fill="none" strokeLinejoin="round" opacity={0.85} />
          </g>); })}
      </Svg>
    </AbsoluteFill>
  );
};
