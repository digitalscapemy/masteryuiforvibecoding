import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, useT, W, wave} from '../lib';
import {Svg, mod, word} from './kit0104';
/** Steampunk: paip tembaga bersambung jadi 2028, injap berpusing, tolok dan wap. */
const SEG: Record<string, [number, number][][]> = {'2': [[[4, 0], [84, 0], [92, 8], [92, 62], [84, 70], [16, 70], [8, 78], [8, 132], [16, 140], [98, 140]]], '0': [[[16, 0], [84, 0], [92, 8], [92, 132], [84, 140], [16, 140], [8, 132], [8, 8], [16, 0]]], '8': [[[16, 0], [84, 0], [92, 8], [92, 132], [84, 140], [16, 140], [8, 132], [8, 8], [16, 0]], [[8, 70], [92, 70]]]};
const G = word({y: 315, h: 430, gap: 52}), J: Record<string, [number, number, number][]> = {'2': [[40, 0, 0], [92, 36, 1], [50, 70, 0], [8, 106, 1], [60, 140, 0]], '0': [[50, 0, 0], [92, 44, 1], [92, 98, 1], [50, 140, 0], [8, 44, 1], [8, 98, 1]], '8': [[50, 0, 0], [92, 36, 1], [92, 106, 1], [50, 140, 0], [8, 36, 1], [8, 106, 1], [50, 70, 0]]};
const path = (P: [number, number][]) => P.map((p, i) => { if (!i) return `M${p[0]} ${p[1]}`; const q = P[i - 1]; return Math.abs(p[0] - q[0]) > 1 && Math.abs(p[1] - q[1]) > 1 ? (Math.abs((P[i - 2] ?? p)[1] - q[1]) < 1 && i > 1 ? `Q${p[0]} ${q[1]} ${p[0]} ${p[1]}` : `Q${q[0]} ${p[1]} ${p[0]} ${p[1]}`) : `L${p[0]} ${p[1]}`; }).join('');
export const N0102CopperPipes: React.FC = () => {
  const t = useT();
  return (
    <AbsoluteFill style={{background: '#1d2b2e'}}>
      <Svg>
        <defs><radialGradient id="vg"><stop offset="0.3" stopColor="#0a1214" stopOpacity="0" /><stop offset="1" stopColor="#060b0c" stopOpacity="0.85" /></radialGradient><linearGradient id="nut" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#7a3f18" /><stop offset="0.3" stopColor="#ffd9a0" /><stop offset="0.6" stopColor="#c9863c" /><stop offset="1" stopColor="#5c2c0e" /></linearGradient></defs>
        {Array.from({length: 17}, (_, j) => Array.from({length: 13}, (_, i) => <rect key={`${i}-${j}`} x={i * 168 - (j % 2) * 84} y={j * 66} width={160} height={58} rx={5} fill={['#31484b', '#2b4043', '#375054', '#284044'][(i * 7 + j * 3) % 4]} />))}
        <rect width={W} height={H} fill="url(#vg)" />
        {[150, 940].map((y, i) => <g key={y}>{[['#3c1a08', 50], ['#8a4a20', 42], ['#c77a3c', 26], ['#f3bd84', 8]].map(([c, w], k) => <path key={k} d={`M-20 ${y - (k > 1 ? 6 : 0)}H1940`} stroke={String(c)} strokeWidth={+w} />)}{[260, 760, 1240, 1720].map((x) => <rect key={x} x={x - 20} y={y - 36} width={40} height={72} rx={6} fill="url(#nut)" stroke="#3c1a08" strokeWidth={4} />)}{i === 0 && G.map((g) => <g key={g.i}>{[['#3c1a08', 34], ['#8a4a20', 27], ['#c77a3c', 16], ['#f3bd84', 5]].map(([c, w], k) => <path key={k} d={`M${g.x + 50 * g.s - (k > 1 ? 4 : 0)} 168V300`} stroke={String(c)} strokeWidth={+w} />)}</g>)}</g>)}
        {G.map((g) => <g key={g.i} transform={`translate(${g.x} ${g.y}) scale(${g.s})`}>
          {SEG[g.ch].map((P, i) => <g key={i} fill="none" strokeLinejoin="round"><path d={path(P)} stroke="#000" strokeWidth={23} opacity={0.4} transform="translate(4 6)" />{[['#3c1a08', 23, 0], ['#96501f', 20, 0], ['#c9793a', 13, -1.4], ['#eda765', 7, -2.6], ['#ffe2bd', 2.2, -4]].map(([c, w, o], k) => <path key={k} d={path(P)} stroke={String(c)} strokeWidth={+w} transform={`translate(${+o} ${+o})`} />)}</g>)}
          {J[g.ch].map(([x, y, v], i) => <g key={i} transform={`translate(${x} ${y}) rotate(${v ? 90 : 0})`}><rect x={-8} y={-15} width={16} height={30} rx={2} fill="url(#nut)" stroke="#3c1a08" strokeWidth={1.6} /><path d="M-3 -14V14M3 -14V14" stroke="#5c2c0e" strokeWidth={1} /></g>)}
          <g transform="translate(50 140) translate(0 24)"><rect x={-3} y={-14} width={6} height={12} fill="#8a4a20" /></g>
        </g>)}
        {G.map((g, i) => { const x = g.x + (i % 2 ? 50 : 8) * g.s, y = g.y + (i % 2 ? 0 : 106) * g.s, a = i % 2 ? t * 360 : -60 + 46 * wave(t, 1, i * 0.2) + 7 * wave(t, 7, i * 0.3); return i % 2 ? <g key={i} transform={`translate(${x} ${y}) rotate(${a})`}><circle r={54} fill="none" stroke="#5c120c" strokeWidth={17} /><circle r={54} fill="none" stroke="#c7331f" strokeWidth={10} />{[0, 60, 120].map((b) => <path key={b} d="M-50 0H50" stroke="#a82818" strokeWidth={9} transform={`rotate(${b})`} />)}<circle r={15} fill="url(#nut)" stroke="#3c1a08" strokeWidth={3} /></g> : <g key={i} transform={`translate(${x} ${y})`}><circle r={60} fill="url(#nut)" stroke="#3c1a08" strokeWidth={5} /><circle r={46} fill="#f6ecd2" stroke="#3c1a08" strokeWidth={3} />{Array.from({length: 9}, (_, k) => <path key={k} d="M0 -42V-33" stroke={k > 6 ? '#c7331f' : '#2a1a10'} strokeWidth={4} transform={`rotate(${-120 + k * 30})`} />)}<path d="M-3 10L0 -34L3 10Z" fill="#c7331f" transform={`rotate(${a})`} /><circle r={6} fill="#2a1a10" /></g>; })}
        {[[G[0].x + 98 * G[0].s, G[0].y + 140 * G[0].s, 1], [G[2].x + 98 * G[2].s, G[2].y + 140 * G[2].s, 1], [G[0].x, G[0].y, -1], [G[2].x, G[2].y, -1]].map(([x, y, d], n) => Array.from({length: 11}, (_, i) => { const q = mod(i / 11 + t * 2 + n * 0.3); return <circle key={`${n}${i}`} cx={x + d * (26 + q * 120)} cy={y - q * q * 170 + 10 * Math.sin(q * 8 + n)} r={9 + q * 46} fill="#e9f3f2" opacity={0.2 * (1 - q) * Math.min(1, q * 8)} />; }))}
      </Svg>
    </AbsoluteFill>
  );
};
