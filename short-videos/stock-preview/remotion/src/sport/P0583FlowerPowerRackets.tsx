import React from 'react';
import {AbsoluteFill} from 'remotion';
import {TAU, useT, wave} from '../lib';
import {mod, arr, F, pts, Shuttle, Racket, Grain, Svg} from './bm';

export const P0583FlowerPowerRackets: React.FC = () => {
  const t = useT(), B = '#5a2a18', O = '#f2801f', Cr = '#fdeec8', R = '#c93a22', Y = '#f7bf35', Fl: React.FC<{x: number; y: number; s: number; n: number; c: string; d: string; k: number; ph: number}> = ({x, y, s, n, c, d, k, ph}) => <g transform={`translate(${x} ${y}) rotate(${F((k * t * 360 * 2) / n)}) scale(${(s * (1 + 0.06 * wave(t, 2, ph))).toFixed(3)})`}>{arr(n, (i) => <path key={i} d="M0 0C-44 -40 -46 -104 0 -112C46 -104 44 -40 0 0Z" fill={c} stroke={B} strokeWidth={6} transform={`rotate(${(i * 360) / n})`} />)}{arr(n, (i) => <path key={i} d="M0 -30C-15 -50 -15 -80 0 -88C15 -80 15 -50 0 -30Z" fill={d} transform={`rotate(${(i * 360) / n})`} />)}<circle r={34} fill={Y} stroke={B} strokeWidth={6} /><circle r={15} fill={B} /></g>;
  const C = [O, Cr, Y, R, B, Cr, O, B];
  return (
    <AbsoluteFill><Svg bg={Cr}>
      {arr(18, (i) => { const r = 1560 - (i - mod(t * 8)) * 86; return r > 4 ? <path key={i} d={pts(arr(97, (j) => { const a = (j / 96) * TAU, q = r * (1 + 0.1 * Math.sin(a * 6 + TAU * t) * Math.min(1, r / 500)); return [960 + Math.cos(a) * q, 640 + Math.sin(a) * q * 0.86]; }))} fill={C[mod(i + Math.floor(t * 8 + 1e-6), 8)]} /> : null; }).sort((a, b) => (a ? +a.key! : 99) - (b ? +b.key! : 99))}
      <circle cx={960} cy={640} r={392} fill={Cr} stroke={B} strokeWidth={14} /><circle cx={960} cy={640} r={356} fill={O} stroke={B} strokeWidth={8} /><g transform={`translate(960 640) rotate(${t * 30})`}>{arr(24, (i) => <path key={i} d="M0 0L-26 -350H26Z" fill={Y} opacity={i % 2 ? 1 : 0} transform={`rotate(${i * 15})`} />)}</g>
      {[-1, 1].map((k) => <Racket key={k} x={960 + k * 150} y={520} s={1.02} rot={k * 34 + 3 * wave(t, 1, k > 0 ? 0 : 0.5)} n={11} line={7} ln={B} sw={3.2} fw={21} pal={{fr: k > 0 ? R : Cr, fr2: Y, gr: k > 0 ? R : Cr, gr2: B, sh: Cr, st: B}} />)}<Shuttle x={960} y={560 + 8 * wave(t, 2)} s={2.5} rot={90} tilt={0.3} spin={0.2} line={3} pal={{v: '#fffaf0', v2: '#f2d9a4', ln: B, th: B, cork: Y, cork2: O, band: R}} />
      <Fl x={960} y={930} s={1.35} n={8} c={Cr} d={O} k={1} ph={0} /><Fl x={720} y={900} s={0.95} n={7} c={R} d={Y} k={-1} ph={0.2} /><Fl x={1200} y={900} s={0.95} n={7} c={R} d={Y} k={1} ph={0.5} /><Fl x={560} y={760} s={0.75} n={6} c={Cr} d={R} k={1} ph={0.7} /><Fl x={1360} y={760} s={0.75} n={6} c={Cr} d={R} k={-1} ph={0.4} /><Fl x={130} y={960} s={1.5} n={8} c={Y} d={R} k={-1} ph={0.3} /><Fl x={1790} y={960} s={1.5} n={8} c={Y} d={R} k={1} ph={0.9} /><Fl x={370} y={1010} s={0.85} n={6} c={O} d={Cr} k={1} ph={0.6} /><Fl x={1550} y={1010} s={0.85} n={6} c={O} d={Cr} k={-1} ph={0.1} /><Fl x={70} y={650} s={0.72} n={7} c={R} d={Cr} k={1} ph={0.8} /><Fl x={1850} y={650} s={0.72} n={7} c={R} d={Cr} k={-1} ph={0.2} />
    </Svg><Grain a={0.14} dark={B} /></AbsoluteFill>
  );
};
