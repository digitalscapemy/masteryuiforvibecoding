import React from 'react';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';
import {fr, seq, Sv} from './P0601StartCorral';

const O = '#ff7a1a', G1 = '#1c8a5a', r = mulberry32(401), GR = seq(700, () => [r() * W, r() * H, r()]);
/** Hirisan oren bergolek berlumba di lorong; risograph dua dakwat. */
export const P0673OrangeWheelRace: React.FC = () => {
  const t = useT();
  const Sl = ({x, y, R, k, c}: {x: number; y: number; R: number; k: number; c: number}) => { const a = 360 * k * t, b = 9 * Math.abs(wave(t, 4, c * 0.2)); return <g transform={`translate(${x} ${y - b})`}><g transform={`rotate(${a})`}><circle r={R} fill={O} /><circle r={R * 0.88} fill="#fff6e6" /><circle r={R * 0.88} fill="url(#h)" /><g transform="translate(-4 3)">{seq(9, (i) => <path key={i} d={`M0 ${-R * 0.12}L${R * 0.23} ${-R * 0.72}Q0 ${-R * 0.88} ${-R * 0.23} ${-R * 0.72}Z`} fill={O} transform={`rotate(${i * 40})`} stroke={O} strokeWidth={R * 0.05} strokeLinejoin="round" />)}</g>{seq(9, (i) => <path key={i} d={`M${-R * 0.06} ${-R * 0.36}L${-R * 0.1} ${-R * 0.62}`} stroke="#fff6e6" strokeWidth={R * 0.035} strokeLinecap="round" transform={`rotate(${i * 40})`} />)}</g><circle r={R} fill="none" stroke={G1} strokeWidth={R * 0.055} transform="translate(5 -4)" /></g>; };
  return (
    <Sv bg="#fff6e6">
      <defs><pattern id="h" width={11} height={11} patternUnits="userSpaceOnUse" patternTransform="rotate(30)"><circle cx={5} cy={5} r={2} fill={O} opacity={0.7} /></pattern><pattern id="g" width={14} height={14} patternUnits="userSpaceOnUse" patternTransform="rotate(-20)"><circle cx={7} cy={7} r={4.2} fill={G1} /></pattern><pattern id="g2" width={14} height={14} patternUnits="userSpaceOnUse" patternTransform="rotate(-20)"><circle cx={7} cy={7} r={2.2} fill={G1} /></pattern></defs>
      <circle cx={1480} cy={250} r={150} fill="url(#h)" /><circle cx={1480} cy={250} r={150} fill="none" stroke={O} strokeWidth={8} />
      <g transform={`translate(${-fr(t) * 960} 0)`}>{seq(3, (q) => <g key={q} transform={`translate(${q * 960} 0)`}><path d="M0 480Q120 330 240 470T480 450T720 470T960 480V560H0Z" fill="url(#g2)" /><path d="M0 480Q120 330 240 470T480 450T720 470T960 480" stroke={G1} strokeWidth={5} fill="none" /></g>)}</g>
      <g transform={`translate(${-fr(2 * t) * 960} 0)`}>{seq(3, (q) => <g key={q} transform={`translate(${q * 960} 0)`}>{[120, 430, 700].map((x, i) => <g key={i} transform={`translate(${x} 560) scale(${0.8 + i * 0.12})`}><path d="M-8 0V-70H8V0Z" fill={G1} /><circle cy={-130} r={78} fill="url(#g)" /><circle cy={-130} r={78} fill="none" stroke={G1} strokeWidth={6} />{[[-30, -150], [22, -110], [10, -166], [-20, -100], [42, -144]].map(([a, b], j) => <circle key={j} cx={a} cy={b} r={11} fill={O} stroke="#fff6e6" strokeWidth={3} />)}</g>)}</g>)}</g>
      <rect y={560} width={W} height={520} fill={G1} /><rect y={560} width={W} height={14} fill="#fff6e6" />
      {seq(3, (l) => { const y = 712 + l * 142; return <g key={l}><path d={`M0 ${y + 8}H${W}`} stroke="#fff6e6" strokeWidth={6} /><g transform={`translate(${-fr(t * (3 + l)) * 240} 0)`}>{seq(10, (i) => <path key={i} d={`M${i * 240} ${y - 62}h86l-12 12h-86Z`} fill="#fff6e6" opacity={0.3} />)}</g></g>; })}
      {[[640, 700, 84, 3, 0], [1120, 842, 104, 3, 1], [820, 984, 124, 3, 2]].map(([x, y, R, k, c]) => { const X = x + 90 * wave(t, 1, c * 0.33); return <g key={c}><ellipse cx={X + 8} cy={y + 4} rx={R * 0.95} ry={14} fill="#0d4a30" opacity={0.6} /><Sl x={X} y={y - R} R={R} k={k * (c === 2 ? 1 : 1)} c={c} />
        {seq(8, (i) => { const u = fr(t * 4 + i / 8 + c * 0.13), px = X - R * 0.6 - u * 230, py = y - 10 - (70 + (i * 37) % 90) * 4 * u * (1 - u); return <path key={i} d={`M${px} ${py - 11 * (1 - u)}C${px + 9 * (1 - u)} ${py} ${px + 7 * (1 - u)} ${py + 9 * (1 - u)} ${px} ${py + 9 * (1 - u)}C${px - 7 * (1 - u)} ${py + 9 * (1 - u)} ${px - 9 * (1 - u)} ${py} ${px} ${py - 11 * (1 - u)}Z`} fill={O} />; })}
        {seq(3, (i) => <path key={i} d={`M${X - R - 40 - i * 20} ${y - R * (0.5 + i * 0.45)}h${-90 - i * 30}`} stroke="#fff6e6" strokeWidth={6} strokeLinecap="round" opacity={0.7} />)}</g>; })}
      {GR.map(([x, y, a], i) => <circle key={i} cx={x} cy={y} r={1.3} fill={a > 0.5 ? '#fff6e6' : O} opacity={0.4} />)}
      <path d={`M0 ${TAU * 0}H1`} />
    </Sv>
  );
};
