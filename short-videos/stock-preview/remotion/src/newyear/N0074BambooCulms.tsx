import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, useT, wave} from '../lib';
import {Svg, mod, word} from './kit0104';
/** Cetakan blok: batang buluh diikat tali membentuk 2028, daun bergoyang dalam kabus. */
const SEG: Record<string, [number, number, number, number][]> = {'2': [[0, 0, 100, 0], [92, 0, 92, 74], [100, 70, 0, 70], [8, 66, 8, 140], [0, 138, 104, 138]], '0': [[8, -6, 8, 146], [92, -6, 92, 146], [-4, 0, 104, 0], [-4, 138, 104, 138]], '8': [[8, -6, 8, 146], [92, -6, 92, 146], [-4, 0, 104, 0], [-4, 69, 104, 69], [-4, 138, 104, 138]]};
const G = word({y: 300, h: 450, gap: 48});
const Pole: React.FC<{x1: number; y1: number; x2: number; y2: number; w: number; s: number}> = ({x1, y1, x2, y2, w, s}) => { const L = Math.hypot(x2 - x1, y2 - y1), a = (Math.atan2(y2 - y1, x2 - x1) * 180) / Math.PI, n = Math.max(2, Math.round(L / 118)), I = '#14302b'; return <g transform={`translate(${x1} ${y1}) rotate(${a})`}>{Array.from({length: n}, (_, i) => { const l = L / n; return <g key={i} transform={`translate(${i * l} 0)`}><path d={`M0 ${-w / 2 - 4}Q${l / 2} ${-w / 2 + 3} ${l} ${-w / 2 - 4}V${w / 2 + 4}Q${l / 2} ${w / 2 - 3} 0 ${w / 2 + 4}Z`} fill={(i + s) % 2 ? '#7fae4e' : '#93bf5c'} stroke={I} strokeWidth={6} /><path d={`M8 ${w * 0.16}Q${l / 2} ${w * 0.1} ${l - 8} ${w * 0.16}V${w / 2}Q${l / 2} ${w / 2 - 6} 8 ${w / 2}Z`} fill="#4f7d3a" opacity={0.75} /><path d={`M14 ${-w * 0.25}H${l - 22}`} stroke="#d5e8a0" strokeWidth={6} strokeLinecap="round" strokeDasharray="60 12 30 200" /></g>; })}</g>; };
export const N0074BambooCulms: React.FC = () => {
  const t = useT(), I = '#14302b';
  const spray = (x: number, y: number, s: number, ph: number, k: number) => <g key={k} transform={`translate(${x} ${y}) scale(${s})`}>{[-70, -38, -8, 24, 56].map((a, i) => <path key={i} d="M0 0C26 -15 86 -13 130 4C86 15 28 14 0 0Z" fill={i % 2 ? '#3f7a45' : '#5c9a50'} stroke={I} strokeWidth={4} transform={`rotate(${a + 60 + 7 * wave(t, 2, ph + i * 0.06)})`} />)}</g>;
  return (
    <AbsoluteFill style={{background: 'linear-gradient(#2f6b78,#a8c9b8 55%,#f0e6c8)'}}>
      <Svg>
        <circle cx={1500} cy={250} r={120} fill="#e2603c" />
        {Array.from({length: 13}, (_, i) => { const x = 40 + i * 155 + (i % 3) * 20, w = 24 + (i % 3) * 9; return <g key={i} transform={`rotate(${1.2 * wave(t, 1, i * 0.11)} ${x} 1100)`} opacity={0.32 + (i % 3) * 0.1}><rect x={x - w / 2} y={-40} width={w} height={1160} fill="#3f7a68" />{Array.from({length: 7}, (_, j) => <rect key={j} x={x - w / 2 - 3} y={60 + j * 160 + (i % 4) * 30} width={w + 6} height={9} fill="#1f4a44" />)}</g>; })}
        {[0, 1, 2].map((i) => <path key={i} d={`M-200 ${790 + i * 90}C${200 + 60 * wave(t, 1, i * 0.3)} ${720 + i * 90} ${700} ${850 + i * 80} 1100 ${780 + i * 90}S1700 ${840 + i * 80} 2120 ${770 + i * 90}V1100H-200Z`} fill="#f0e6c8" opacity={0.42} />)}
        {G.map((g) => <g key={g.i} transform={`rotate(${0.8 * wave(t, 1, -g.i * 0.15)} ${g.x + 160} 900)`}>
          <g transform="translate(14 18)" opacity={0.28}>{SEG[g.ch].map((s, i) => <line key={i} x1={g.x + s[0] * g.s} y1={g.y + s[1] * g.s} x2={g.x + s[2] * g.s} y2={g.y + s[3] * g.s} stroke={I} strokeWidth={56} />)}</g>
          {SEG[g.ch].map((s, i) => <Pole key={i} x1={g.x + s[0] * g.s} y1={g.y + s[1] * g.s} x2={g.x + s[2] * g.s} y2={g.y + s[3] * g.s} w={50} s={i} />)}
          {(g.ch === '2' ? [[92, 0], [92, 70], [8, 70], [8, 138]] : g.ch === '0' ? [[8, 0], [92, 0], [8, 138], [92, 138]] : [[8, 0], [92, 0], [8, 69], [92, 69], [8, 138], [92, 138]]).map(([x, y], i) => <g key={i} transform={`translate(${g.x + x * g.s} ${g.y + y * g.s})`} stroke={I} strokeLinecap="round">{[-16, -5, 6, 17].map((k) => <g key={k}><path d={`M${-32 + k} ${-32 - k}L${32 + k} ${32 - k}`} strokeWidth={13} /><path d={`M${-32 + k} ${-32 - k}L${32 + k} ${32 - k}`} stroke="#d9a04a" strokeWidth={7} /></g>)}{[-10, 2, 14].map((k) => <g key={k}><path d={`M${32 + k} ${-32 + k}L${-32 + k} ${32 + k}`} strokeWidth={13} /><path d={`M${32 + k} ${-32 + k}L${-32 + k} ${32 + k}`} stroke="#efc278" strokeWidth={7} /></g>)}</g>)}
          {spray(g.x + 92 * g.s, g.y - 14, 0.9, g.i * 0.2, 1)}{spray(g.x + 4 * g.s, g.y + 60 * g.s, 0.66, g.i * 0.2 + 0.3, 2)}
        </g>)}
        {Array.from({length: 16}, (_, i) => { const q = mod(t * (1 + (i % 2)) + i * 0.17), x = ((i * 331) % 1900) + 90 * Math.sin(TAU * (q + i * 0.3)); return <path key={i} d="M-26 0Q0 -12 30 0Q0 10 -26 0Z" fill="#3f7a45" stroke={I} strokeWidth={3} transform={`translate(${x} ${-40 + q * 1160}) rotate(${q * 360 * (i % 2 ? 1 : -1) + i * 40})`} />; })}
      </Svg>
    </AbsoluteFill>
  );
};
