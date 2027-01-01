import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, useT, W, wave} from '../lib';
import {Cv, ease, gait, gate, hairs, ik, lg, mix, R, rg, rot, sm, Svg, sym, tube} from './G0001TexasLonghorn';

/** Ilustrasi teknikal hangat: kokun menari dalam besen, benang sutera ditarik ke gelendong berputar. */
const COC = R(5, 15, (r, i) => [470 + (i % 5) * 92 + r() * 34, 770 + Math.floor(i / 5) * 36 + r() * 14, r(), r()]);
export const G0068SilkReeling: React.FC = () => {
  const t = useT(), a = t * TAU * 4, L = '#1d2740', GD = '#f2c55a', RX = 1420, RY = 430, RR = 250;
  const spokes = Array.from({length: 6}, (_, i) => a + (i / 6) * TAU);
  return (
    <AbsoluteFill style={{background: '#16203a'}}><Svg>
      <defs>{rg('b', [[0, '#34456f'], [1, '#111a30']], 0.5, 0.45, 0.75)}{rg('c', [[0, '#fffdf2'], [0.6, '#f6e6b4'], [1, '#c9a558']], 0.4, 0.3, 0.75)}{lg('w', [[0, '#d99a55'], [1, '#8a5426']])}{rg('wt', [[0, '#bfe0e6', 0.95], [1, '#5f9aa8', 0.95]])}{rg('fi', [[0, '#ffd27a', 0.8], [1, '#ff8a3a', 0]])}</defs>
      <rect width={W} height={H} fill="url(#b)" /><path d={Array.from({length: 33}, (_, i) => `M${i * 60} 0V1080`).join('') + Array.from({length: 19}, (_, i) => `M0 ${i * 60}H1920`).join('')} stroke="#4f6396" strokeWidth={1.5} opacity={0.3} />
      <path d="M0 980H1920V1080H0Z" fill="#0d1528" />
      <ellipse cx={660} cy={960} rx={260} ry={90} fill="url(#fi)" opacity={0.7 + 0.2 * wave(t, 7)} />{[-90, -30, 30, 90].map((x, i) => <path key={i} d={`M${660 + x - 24} 980Q${660 + x - 30} 940 ${660 + x + wave(t, 6, i * 0.3) * 8} ${900 - wave(t, 5, i * 0.4) * 12}Q${660 + x + 30} 940 ${660 + x + 24} 980Z`} fill={i % 2 ? '#ffb04a' : '#ff7f2f'} />)}
      <path d="M390 790C400 900 480 930 660 930S920 900 930 790Z" fill="#b5673a" stroke={L} strokeWidth={7} /><path d="M402 840Q660 900 918 840" stroke="#e29a62" strokeWidth={9} fill="none" /><ellipse cx={660} cy={790} rx={270} ry={66} fill="#8a4a28" stroke={L} strokeWidth={7} /><ellipse cx={660} cy={794} rx={246} ry={54} fill="url(#wt)" />
      {COC.map(([x, y, q, z], i) => { const dx = wave(t, 3, q) * 16, dy = wave(t, 5, z) * 6; return <g key={i} transform={`translate(${x + dx - 10} ${y + dy}) rotate(${q * 180 + wave(t, 2, z) * 50 + t * 360 * (i % 2 ? 1 : -1)})`}><path d="M-36 0C-36 -22 -14 -22 0 -17C14 -22 36 -22 36 0C36 22 14 22 0 17C-14 22 -36 22 -36 0Z" fill="url(#c)" stroke="#b58f3f" strokeWidth={3} /><path d="M-26 -6q10 8 22 2M0 8q12 -8 24 0" stroke="#b58f3f" strokeWidth={2} fill="none" /></g>; })}
      {[0, 1, 2].map((i) => { const u = (t * 2 + i / 3) % 1; return <path key={i} d={`M${560 + i * 100} ${740 - u * 260}q${30} -40 0 -80t0 -80`} stroke="#fff" strokeWidth={20} opacity={0.14 * Math.sin(u * Math.PI)} fill="none" strokeLinecap="round" />; })}
      {COC.slice(0, 7).map(([x, y, q, z], i) => <path key={i} d={`M${x + wave(t, 3, q) * 16 - 10} ${y + wave(t, 5, z) * 6}Q${690 + wave(t, 9, q) * 10} 620 760 470`} stroke="#fff3cf" strokeWidth={2.4} fill="none" opacity={0.9} />)}
      <path d="M760 980V440" stroke="url(#w)" strokeWidth={26} /><circle cx={760} cy={446} r={34} fill="url(#w)" stroke={L} strokeWidth={6} /><circle cx={760} cy={446} r={13} fill={GD} /><g transform={`translate(960 330) rotate(${t * 360 * 6})`}><circle r={56} fill="#c98a48" stroke={L} strokeWidth={6} />{[0, 90, 180, 270].map((d) => <circle key={d} cx={Math.cos(d * Math.PI / 180) * 30} cy={Math.sin(d * Math.PI / 180) * 30} r={10} fill={L} />)}<circle r={10} fill={GD} /></g><path d="M960 380V980" stroke="url(#w)" strokeWidth={22} />
      <path d={`M762 436L${930 + wave(t, 12) * 2} 282`} stroke="#ffe9ae" strokeWidth={6} /><path d={`M988 282Q1160 ${236 + wave(t, 10) * 8} ${RX - 60} ${RY - RR + 8}`} stroke="#ffe9ae" strokeWidth={6} fill="none" /><path d={`M762 436L930 282M988 282Q1160 ${236 + wave(t, 10) * 8} ${RX - 60} ${RY - RR + 8}`} stroke="#fff" strokeWidth={4} strokeDasharray="30 50" strokeDashoffset={-t * 80 * 14} fill="none" opacity={0.9} />
      <path d={`M${RX - 190} 980L${RX} ${RY}L${RX + 190} 980M${RX - 130} 830H${RX + 130}`} stroke="url(#w)" strokeWidth={34} fill="none" strokeLinejoin="round" strokeLinecap="round" />
      {spokes.map((q, i) => <g key={i}><path d={`M${RX} ${RY}L${RX + Math.cos(q) * RR} ${RY + Math.sin(q) * RR}`} stroke="#b5763a" strokeWidth={20} strokeLinecap="round" /></g>)}
      {[0, 1, 2, 3, 4, 5, 6].map((j) => <path key={j} d={'M' + spokes.map((q) => `${RX + Math.cos(q) * (RR - j * 7)} ${RY + Math.sin(q) * (RR - j * 7)}`).join('L') + 'Z'} stroke={j % 2 ? '#fff3cf' : GD} strokeWidth={8} fill="none" strokeLinejoin="round" />)}
      {spokes.map((q, i) => { const g = Math.max(0, Math.cos(q + 2.2)); return <g key={i}><circle cx={RX + Math.cos(q) * (RR - 20)} cy={RY + Math.sin(q) * (RR - 20)} r={22} fill="#8a5426" stroke={L} strokeWidth={5} /><circle cx={RX + Math.cos(q + 0.5) * (RR * 0.84)} cy={RY + Math.sin(q + 0.5) * (RR * 0.84)} r={26 * g} fill="#fff" opacity={0.25 * g} /></g>; })}
      <circle cx={RX} cy={RY} r={42} fill={GD} stroke={L} strokeWidth={7} /><path d={`M${RX} ${RY}L${RX + Math.cos(a + 0.5) * 120} ${RY + Math.sin(a + 0.5) * 120}`} stroke="#d9dfe6" strokeWidth={17} strokeLinecap="round" /><circle cx={RX + Math.cos(a + 0.5) * 120} cy={RY + Math.sin(a + 0.5) * 120} r={22} fill="#c93f3a" stroke={L} strokeWidth={5} />
      {[0, 1, 2, 3].map((i) => <g key={i} transform={`translate(${1680 + (i % 2) * 110} ${930 - Math.floor(i / 2) * 76})`}><path d="M-52 40Q-60 0 -52 -36H52Q60 0 52 40Z" fill={i % 3 ? '#fff3cf' : GD} stroke={L} strokeWidth={5} />{[-30, -10, 10, 30].map((x) => <path key={x} d={`M${x} -34Q${x + 4} 0 ${x} 38`} stroke="#c9a558" strokeWidth={3} fill="none" />)}<path d="M-58 0H58" stroke="#c93f3a" strokeWidth={9} /></g>)}
    </Svg></AbsoluteFill>
  );
};
