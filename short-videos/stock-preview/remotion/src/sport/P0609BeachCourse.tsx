import React from 'react';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';
import {cloth, G, hold, lit, seq, sm, Sv} from './P0601StartCorral';

const r = mulberry32(6), SP = seq(520, () => [r() * 1500, r() * H, 1 + r() * 2.2, r()]), SH = seq(13, () => [60 + r() * 720, 60 + r() * 960, r() * 360, 0.6 + r() * 0.7]);
/** Garisan mula di pasir basah dari atas; ombak naik dan turun. */
export const P0609BeachCourse: React.FC = () => {
  const t = useT(), sw = Math.sin(TAU * t - 1.2), edge = (o: number, a = 1) => seq(13, (i) => [1260 + o - 150 * sw * a + 46 * Math.sin(i * 1.3 + 0.8) + 22 * Math.sin(i * 2.4 + TAU * t) * a, i * 96 - 36]);
  const sea = (o: number, a = 1) => sm(edge(o, a)) + `L2000 1116L2000 -36Z`;
  const wet = hold(t, 0.28, 0.5, 0.62, 0.98);
  return (
    <Sv>
      <defs><G id="s" a={[0, 0, 1, 0]} s={[[0, '#f5ddb0'], [0.6, '#eccb97'], [1, '#c99d6d']]} /><G id="w" a={[0, 0, 1, 0]} s={[[0, '#8fe3da'], [0.35, '#38b7c4'], [1, '#0f6f97']]} /></defs>
      <rect width={W} height={H} fill="url(#s)" />
      {SP.map(([x, y, s, a], i) => <circle key={i} cx={x} cy={y} r={s} fill={a > 0.5 ? '#fff3d6' : '#b98a59'} opacity={0.55} />)}
      <path d={sea(-120, 0)} fill="#a87b4f" opacity={0.3} /><path d={sea(-40, 0.5)} fill="#8f6743" opacity={0.28} />
      {/* laluan dan garisan mula */}
      {[250, 830].map((y) => <path key={y} d={`M-20 ${y}H1240`} stroke="#8d6238" strokeWidth={13} strokeLinecap="round" strokeDasharray="70 16" opacity={0.5} />)}
      {[250, 830].map((y) => <path key={y} d={`M-20 ${y - 4}H1240`} stroke="#fff2d0" strokeWidth={4} strokeDasharray="70 16" opacity={0.7} />)}
      {seq(2, (c) => seq(12, (k) => <rect key={`${c}${k}`} x={860 + c * 48} y={252 + k * 48} width={47} height={47} fill={(c + k) % 2 ? '#fffaf0' : '#7e5733'} opacity={0.92} />))}
      {seq(3, (i) => <path key={i} d={`M${300 + i * 130} 470l70 70l-70 70`} stroke="#8d6238" strokeWidth={16} fill="none" strokeLinecap="round" strokeLinejoin="round" opacity={0.55} />)}
      {SH.map(([x, y, a, s], i) => <g key={i} transform={`translate(${x} ${y}) rotate(${a}) scale(${s})`}>{i % 3 ? <><path d="M0 16C-24 6 -20 -18 0 -22C20 -18 24 6 0 16Z" fill={i % 2 ? '#fff6ea' : '#f2a58e'} /><path d="M0 14L-11 -14M0 14V-18M0 14L11 -14" stroke="#c97f63" strokeWidth={2} /></> : <path d={seq(10, (k) => { const q = k % 2 ? 9 : 25, b = (k / 10) * TAU; return `${k ? 'L' : 'M'}${Math.cos(b) * q} ${Math.sin(b) * q}`; }).join('') + 'Z'} fill="#ee8b57" stroke="#ee8b57" strokeWidth={6} strokeLinejoin="round" />}</g>)}
      {/* bendera dari atas dengan bayang */}
      {[[884, 200], [884, 880], [200, 200], [200, 880]].map(([x, y], i) => <g key={i}><g transform="translate(26 34)" opacity={0.25}>{cloth(x, y - 26, 150, 54, t, {amp: 8, ph: i * 0.2, tip: 0.4}).map(([p], j) => <path key={j} d={p} fill="#4a2d12" />)}</g><circle cx={x} cy={y} r={9} fill="#5b3b20" />{cloth(x, y - 26, 150, 54, t, {amp: 8, ph: i * 0.2, tip: 0.4}).map(([p, l], j) => <g key={j}><path d={p} fill={i % 2 ? '#ef5846' : '#1a8fa3'} /><path d={p} {...lit(l, 0.25)} /></g>)}</g>)}
      {/* ombak */}
      <path d={sea(-26)} fill="#fff" opacity={0.35 + 0.3 * wet} /><path d={sea(0)} fill="#fdfffb" /><path d={sea(26)} fill="url(#w)" opacity={0.93} />
      {[90, 210, 350, 500].map((o, i) => <path key={i} d={sm(edge(o + 24 * wave(t, 1, i * 0.2), 0.8))} stroke="#eafffb" strokeWidth={9 - i * 1.5} fill="none" opacity={0.6 - i * 0.1} strokeDasharray="120 34 60 26" strokeDashoffset={240 * t} strokeLinecap="round" />)}
      {seq(60, (i) => { const e = edge(8 + (i % 5) * 9)[Math.floor(i / 5)]; return <circle key={i} cx={e[0]} cy={e[1] + (i % 5) * 19} r={4 + (i % 4) * 2.5} fill="#fff" opacity={0.85} />; })}
    </Sv>
  );
};
