import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, useT, W, wave} from '../lib';

/** Falcon dari atas, ngarai berkontur bergerak di bawahnya. Risograph tiga dakwat dengan halftone. */
const L = 1500;
const edge = (y: number, k: number, side: number) => {
  const u = (TAU * y) / L;
  return 1080 + 190 * Math.sin(u + 0.6) + 80 * Math.sin(2 * u + 2) + side * (60 + k * 118 + 26 * Math.sin(3 * u + k * 1.1 + side) + 15 * Math.sin(7 * u + k * 2 + side * 2) + 7 * Math.sin(13 * u + k));
};
const wall = (k: number, side: number) => { let d = ''; for (let y = -60; y <= H + L + 60; y += 14) d += `${d ? 'L' : 'M'}${edge(y, k, side).toFixed(1)} ${y}`; return d; };
const LAYERS = [5, 4, 3, 2, 1, 0];
const COL = ['#8ed3d8', '#ff9d8a', '#ff7f86', '#ffb59a', '#ffd0ae', '#ffe9cf'];
const WALLS = [0, 1, 2, 3, 4].map((k) => [-1, 1].map((s) => wall(k, s) + `L${s < 0 ? -2000 : 4000} ${H + L + 60}V-60Z`));
const Rock: React.FC<{x: number; y: number; s: number; a: number}> = ({x, y, s, a}) => {
  const blob = (R: number) => 'M' + Array.from({length: 40}, (_, i) => { const q = (i / 40) * TAU, r = R * (1 + 0.16 * Math.sin(3 * q + a) + 0.08 * Math.sin(5 * q + a * 2)); return `${(r * 1.25 * Math.cos(q)).toFixed(1)} ${(r * Math.sin(q)).toFixed(1)}`; }).join('L') + 'Z';
  return <g transform={`translate(${x} ${y}) scale(${s})`}><path d={blob(100)} transform="translate(26 34)" fill="#2b3a8f" opacity={0.55} />{[100, 78, 55, 32].map((R, i) => <path key={R} d={blob(R)} transform={`translate(${-i * 5} ${-i * 7})`} fill={['#ff7f86', '#ffa391', '#ffc4a4', '#ffe9cf'][i]} stroke="#2b3a8f" strokeWidth={2.4} />)}</g>;
};
const wing = (f: number) => `M0 -74C40 -96 110 ${-104 - f * 0.3} 190 ${-92 - f}C280 ${-78 - f} 380 ${-20 - f * 0.6} 446 ${66 - f * 0.2}C400 ${52 - f * 0.2} 380 ${50} 352 ${40}C340 58 312 58 296 40C280 62 250 62 236 42C218 66 186 66 172 46C150 72 116 72 100 50C80 74 40 74 0 60Z`;
export const M307FalconCanyon: React.FC = () => {
  const t = useT(), f = wave(t, 2) * 16 + wave(t, 4, 0.1) * 5, sx = 1 - 0.05 * Math.max(0, wave(t, 2)), bank = wave(t, 1, 0.1) * 7, fx = 860 + wave(t, 1) * 60, fy = 560 + wave(t, 2, 0.2) * 14;
  const Bird: React.FC<{shadow?: boolean}> = ({shadow}) => {
    const c = (a: string) => (shadow ? '#2b3a8f' : a);
    return (
      <g>
        <path d="M-34 70L-66 236C-40 250 40 250 66 236L34 70Z" fill={c('#f6e6d2')} />{!shadow && [0, 1, 2, 3].map((i) => <path key={i} d={`M${-42 - i * 6.5} ${120 + i * 30}Q0 ${132 + i * 30} ${42 + i * 6.5} ${120 + i * 30}`} stroke="#2b3a8f" strokeWidth={10} fill="none" />)}
        {[-1, 1].map((s) => <g key={s} transform={`scale(${s * sx} 1)`}><path d={wing(f)} fill={c('#2b3a8f')} />
          {!shadow && <><path d={`M10 -58C60 -76 120 ${-82 - f * 0.4} 190 ${-70 - f}C250 ${-60 - f} 300 ${-30 - f * 0.6} 340 ${-2 - f * 0.4}C260 ${-10 - f * 0.4} 120 -20 10 20Z`} fill="#ff6f78" />
            {Array.from({length: 13}, (_, i) => <path key={i} d={`M${60 + i * 28} ${10 + i * 1.2}L${66 + i * 29} ${48 - (i > 9 ? (i - 9) * 0 : 0)}`} stroke="#f6e6d2" strokeWidth={5} opacity={0.85} />)}
            {Array.from({length: 18}, (_, i) => <path key={i} d={`M${40 + (i % 9) * 30} ${-48 + (i > 8 ? 22 : 0) + (i % 9) * 2 - f * ((i % 9) / 18)}q9 12 18 0`} stroke="#2b3a8f" strokeWidth={4.5} fill="none" />)}</>}</g>)}
        <path d="M0 -150C34 -146 44 -112 40 -70C50 0 46 70 30 110H-30C-46 70 -50 0 -40 -70C-44 -112 -34 -146 0 -150Z" fill={c('#ff8f86')} />
        {!shadow && <>{Array.from({length: 12}, (_, i) => <path key={i} d={`M${-24 + (i % 3) * 18} ${-40 + Math.floor(i / 3) * 34}q6 10 12 0`} stroke="#2b3a8f" strokeWidth={4.5} fill="none" />)}
          <path d="M0 -156C32 -152 40 -124 34 -98C20 -88 -20 -88 -34 -98C-40 -124 -32 -152 0 -156Z" fill="#2b3a8f" /><path d="M-9 -154L0 -180L9 -154Z" fill="#ffd24a" /><circle cx={-19} cy={-134} r={4.5} fill="#ffd24a" /><circle cx={19} cy={-134} r={4.5} fill="#ffd24a" /></>}
      </g>
    );
  };
  return (
    <AbsoluteFill style={{background: '#ffe9cf'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs>
          <pattern id="h1" width="13" height="13" patternUnits="userSpaceOnUse" patternTransform="rotate(32)"><circle cx="6.5" cy="6.5" r="3.1" fill="#2b3a8f" /></pattern>
          <pattern id="h2" width="11" height="11" patternUnits="userSpaceOnUse" patternTransform="rotate(62)"><circle cx="5.5" cy="5.5" r="1.9" fill="#ff5f6d" /></pattern>
          <linearGradient id="fd" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#fff" /><stop offset="0.45" stopColor="#fff" stopOpacity="0" /></linearGradient><mask id="m"><rect width={W} height={H} fill="url(#fd)" /></mask>
        </defs>
        <g transform={`translate(0 ${-L + L * t})`}>
          <rect y={-60} width={W} height={H + L + 120} fill={COL[0]} />
          {Array.from({length: 26}, (_, i) => { const y = ((i * 0.618) % 1) * L; return [0, L].map((q) => <path key={`${i}${q}`} d={`M${(edge(y, 0, -1) + edge(y, 0, 1)) / 2 - 40 + ((i * 37) % 60)} ${y + q}q16 26 0 52t0 52`} stroke="#fff" strokeWidth={5} fill="none" strokeLinecap="round" />); })}
          {WALLS.map((w, i) => <g key={i}>{w.map((d, j) => <g key={j}><path d={d} transform={`translate(${j ? 14 : 40} 26)`} fill="url(#h1)" opacity={0.85} /><path d={d} fill={COL[i + 1]} stroke="#2b3a8f" strokeWidth={3.4} /></g>)}</g>)}
          {[0, L].map((q) => <g key={q}><Rock x={330} y={260 + q} s={1.1} a={1} /><Rock x={90} y={820 + q} s={0.8} a={3} /><Rock x={1790} y={620 + q} s={0.95} a={5} /><Rock x={420} y={1240 + q} s={0.62} a={2} /><Rock x={1680} y={1330 + q} s={0.6} a={4} />
            {Array.from({length: 34}, (_, i) => { const x = i % 2 ? 40 + ((i * 97) % 420) : 1560 + ((i * 71) % 340), y = (i * 223) % L; return <g key={i} transform={`translate(${x} ${y + q})`}><circle cx={6} cy={8} r={11} fill="#2b3a8f" opacity={0.6} /><circle r={11} fill="#46b5a8" stroke="#2b3a8f" strokeWidth={2.5} /></g>; })}</g>)}
        </g>
        <rect width={W} height={H} fill="url(#h2)" opacity={0.3} />
        <g transform={`translate(${fx + 210} ${fy + 170}) rotate(${bank}) scale(0.8)`} opacity={0.42}><Bird shadow /></g>
        <g transform={`translate(${fx} ${fy}) rotate(${bank}) scale(1.22)`}><Bird /></g>
      </svg>
    </AbsoluteFill>
  );
};
