import React from 'react';
import {TAU, useT, wave} from '../lib';
import {arr, L, mod, P2, S, win} from './kit1720';

/** Blueprint: pelan velodrom, laluan lumba beredar, garis dimensi dilukis. */
const A = 330, R0 = 190, WH = '#eaf4ff', CY = '#8ecbff';
const oval = (q: number, v: number): P2 => { const R = R0 + v, q1 = 2 * A, q2 = Math.PI * R, T = 2 * (q1 + q2); let s = mod(q) * T; if (s < q1) return [960 - A + s, 500 + R]; s -= q1; if (s < q2) { const a = Math.PI / 2 - s / R; return [960 + A + R * Math.cos(a), 500 + R * Math.sin(a)]; } s -= q2; if (s < q1) return [960 + A - s, 500 - R]; s -= q1; const a = -Math.PI / 2 - s / R; return [960 - A + R * Math.cos(a), 500 + R * Math.sin(a)]; };
const ring = (v: number) => L(arr(140, (i) => oval(i / 140, v)), true);
export const P0836VelodromePlan: React.FC = () => {
  const t = useT(), d = win(t, 0.05, 0.3, 0.8, 0.97), dim = (a: P2, b: P2, o: number) => { const [x1, y1] = a, [x2, y2] = b, n = Math.hypot(x2 - x1, y2 - y1); return <g opacity={Math.min(1, d * 4)}><path d={`M${x1} ${y1}L${x2} ${y2}`} stroke={CY} strokeWidth={3} strokeDasharray={`${n * d} ${n}`} /><circle cx={x1} cy={y1} r={6} fill={CY} /><circle cx={x1 + (x2 - x1) * d} cy={y1 + (y2 - y1) * d} r={6} fill={CY} /><path d={x1 === x2 ? `M${x1 - o} ${y1}H${x1 + 14}M${x1 - o} ${y2}H${x1 + 14}` : `M${x1} ${y1 - o}V${y1 + 14}M${x2} ${y1 - o}V${y1 + 14}`} stroke={CY} strokeWidth={2} /></g>; };
  return <S bg="#12407a">
    <defs><radialGradient id="b"><stop offset="0" stopColor="#1d5aa3" /><stop offset="1" stopColor="#0d3263" /></radialGradient><pattern id="g" width={40} height={40} patternUnits="userSpaceOnUse"><path d="M40 0H0V40" fill="none" stroke="#7db9f5" strokeWidth={1} opacity={0.28} /></pattern><pattern id="G" width={200} height={200} patternUnits="userSpaceOnUse"><path d="M200 0H0V200" fill="none" stroke="#9fd0ff" strokeWidth={2} opacity={0.3} /></pattern></defs>
    <rect width={1920} height={1080} fill="url(#b)" /><rect width={1920} height={1080} fill="url(#g)" /><rect width={1920} height={1080} fill="url(#G)" />
    {/* garis radius sendeng */}
    {arr(96, (i) => { const a = oval(i / 96, 4), b = oval(i / 96, 128); return <path key={i} d={`M${a}L${b}`} stroke={WH} strokeWidth={1.5} opacity={0.22} />; })}
    <path d={ring(130)} fill="none" stroke={WH} strokeWidth={6} /><path d={ring(150)} fill="none" stroke={WH} strokeWidth={2} strokeDasharray="14 8" />{[[2, 5, 0], [26, 3, 1], [66, 3, 1]].map(([v, w, k], i) => <path key={i} d={ring(v)} fill="none" stroke={k ? CY : WH} strokeWidth={w} />)}<path d={ring(-26)} fill="#7db9f5" fillOpacity={0.1} stroke={WH} strokeWidth={2} />
    <path d="M960 690V822M984 690V822" stroke={WH} strokeWidth={5} /><path d="M960 310V178" stroke={WH} strokeWidth={4} strokeDasharray="12 8" /><path d="M520 500H1400M960 340V660" stroke={WH} strokeWidth={2} strokeDasharray="40 10 8 10" opacity={0.6} /><circle cx={630} cy={500} r={12} fill="none" stroke={WH} strokeWidth={3} /><circle cx={1290} cy={500} r={12} fill="none" stroke={WH} strokeWidth={3} />
    {dim([630, 900], [1290, 900], 60)}{dim([310, 950], [1610, 950], 110)}{dim([1720, 180], [1720, 820], 110)}{dim([1290, 690], [1290, 820], 0)}
    {/* keratan rentas sendeng */}
    <g transform="translate(150 740)" stroke={WH} fill="none" strokeWidth={4}><path d="M-60 120H200L60 120L190 -20V120" /><path d={`M${60 + 46 * d} 120A46 46 0 0 0 ${60 + 46 * Math.cos(0.82)} ${120 - 46 * Math.sin(0.82)}`} stroke={CY} />{arr(7, (i) => <path key={i} d={`M${78 + i * 18} ${120 - (18 + i * 18) * 1.08}V120`} strokeWidth={1.5} opacity={0.6} />)}</g>
    {/* pelumba */}
    {arr(8, (i) => { const lap = i < 4 ? 2 : 3, v = i < 4 ? 14 : 78 + 20 * wave(t, 1, i * 0.2), q = (i < 4 ? i * 0.018 : 0.4 + i * 0.13) - t * lap; return <g key={i}>{arr(16, (k) => { const p = oval(q + k * 0.0045, v); return <circle key={k} cx={p[0]} cy={p[1]} r={8 - k * 0.45} fill={i < 4 ? '#ffd166' : '#ff8a70'} opacity={(1 - k / 16) * (k ? 0.5 : 1)} />; })}</g>; })}
    {/* blok tajuk kosong */}
    <g stroke={WH} fill="none" strokeWidth={3}><path d="M30 30H1890V1050H30Z" strokeWidth={5} /><path d="M1500 960H1890M1500 960V1050M1680 960V1050M1680 1004H1890" /></g>{arr(4, (i) => <rect key={i} x={1524 + (i % 2) * 180} y={i < 2 ? 980 : 1020} width={110 - i * 14} height={8} fill={WH} opacity={0.6} />)}
    <g transform="translate(150 170)" stroke={WH} fill="none" strokeWidth={3}><circle r={60} /><path d="M0 -84V84M-84 0H84" strokeWidth={2} /><g transform={`rotate(${12 * Math.sin(TAU * t)})`}><path d="M0 -56L16 0L0 56L-16 0Z" /><path d="M0 -56L16 0H-16Z" fill={WH} /></g></g>
  </S>;
};
