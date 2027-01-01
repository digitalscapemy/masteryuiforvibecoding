import React from 'react';
import {mulberry32, TAU, useT, wave} from '../lib';
import {ez, fr, LG, lerp, Svg} from './N0401Kit';

/** Kolaj kertas: bulan penuh sebagai muka jam; dua jarum keratan kertas bertemu di dua belas, bintang bergantung, awan lalu. Jarum jam 30°, minit 360° sekitar. */
const ST = (() => { const r = mulberry32(12); return Array.from({length: 34}, () => [r() * 1920, r() * 760, 9 + r() * 20, r(), Math.floor(r() * 3)]); })();
const star = (s: number) => Array.from({length: 10}, (_, i) => { const a = (i * Math.PI) / 5 - Math.PI / 2, q = i % 2 ? s * 0.45 : s; return `${i ? 'L' : 'M'}${(q * Math.cos(a)).toFixed(1)} ${(q * Math.sin(a)).toFixed(1)}`; }).join('') + 'Z';
export const N0472MoonDialSky: React.FC = () => {
  const t = fr(useT() + 0.5), m = lerp(-160, 0, ez(t, 0, 0.45)) + lerp(0, 200, ez(t, 0.62, 1)), h = lerp(-13, 0, ez(t, 0, 0.45)) - lerp(0, 13, ez(t, 0.62, 1)), CX = 1180, CY = 430;
  const cut = (d: string, c: string, tr = '', k = '') => <g key={k} transform={tr}><path d={d} fill="#050a24" opacity={0.38} transform="translate(8 11)" /><path d={d} fill={c} stroke="#fff" strokeOpacity={0.35} strokeWidth={2} /></g>;
  const cloud = 'M-230 60Q-290 50 -270 0Q-250 -40 -196 -34Q-180 -104 -100 -96Q-60 -150 10 -128Q70 -160 116 -104Q190 -112 206 -48Q270 -50 276 6Q280 60 220 60Z';
  return (
    <Svg bg="#14215a">
      <defs><LG i="s" s={['#0c1440', '#1f3380@0.6', '#3a55a8']} /><pattern id="pp" width={90} height={90} patternUnits="userSpaceOnUse"><path d="M8 12l6 2M50 30l4 -3M72 70l5 2M24 62l3 4" stroke="#fff" strokeWidth={1.6} opacity={0.14} /></pattern></defs>
      <rect width={1920} height={1080} fill="url(#s)" />{[520, 430, 340].map((r, i) => <circle key={r} cx={CX} cy={CY} r={r + 60} fill="#8fa8f0" opacity={0.06 + i * 0.03} />)}
      {ST.map(([x, y, s, p, c], i) => Math.hypot(x - CX, y - CY) > 400 && <g key={i}>{i % 4 === 0 && <path d={`M${x} -10V${y}`} stroke="#c9d4ff" strokeWidth={2} opacity={0.5} />}{cut(star(s), ['#fff3c4', '#ffd76a', '#f6f0e0'][c], `translate(${x} ${y}) rotate(${14 * wave(t, 2, p)})`)}</g>)}
      <circle cx={CX + 12} cy={CY + 18} r={344} fill="#050a24" opacity={0.4} /><circle cx={CX} cy={CY} r={344} fill="#e9c96a" /><circle cx={CX} cy={CY} r={322} fill="#fff2c2" />{[[-120, -110, 54], [110, -150, 32], [150, 60, 60], [-60, 130, 44], [-190, 50, 26], [40, 220, 28], [20, -40, 22]].map(([x, y, r]) => <g key={x}><circle cx={CX + x} cy={CY + y} r={r} fill="#e6cf8c" /><path d={`M${CX + x - r} ${CY + y}A${r} ${r} 0 0 1 ${CX + x + r} ${CY + y}A${r} ${r * 0.72} 0 0 0 ${CX + x - r} ${CY + y}Z`} fill="#b99a4a" opacity={0.6} /></g>)}
      {Array.from({length: 12}, (_, i) => cut(i % 3 ? 'M-7 -300H7V-262H-7Z' : 'M-15 -306H15V-240H-15Z', i ? '#2b3f92' : '#e0562a', `translate(${CX} ${CY}) rotate(${i * 30})`, `t${i}`))}
      {cut('M-15 46L-22 -110Q-46 -140 0 -214Q46 -140 22 -110L15 46Z', '#1f3380', `translate(${CX} ${CY}) rotate(${h})`)}{cut('M-10 62L-14 -170Q-34 -206 0 -292Q34 -206 14 -170L10 62Z', '#e0562a', `translate(${CX} ${CY}) rotate(${m})`)}{cut(star(40), '#ffd76a', `translate(${CX} ${CY}) rotate(${36 * 2 * t})`)}
      {[0, 1, 2].map((i) => { const u = fr(t + i / 3); return <g key={i}>{cut(cloud, ['#dfe6ff', '#aebcf0', '#c9d4ff'][i], `translate(${lerp(-340, 2260, u)} ${640 + i * 50}) scale(${1.1 - i * 0.15})`)}</g>; })}
      {cut('M-10 1100V900Q200 800 420 880T860 870T1320 890T1930 850V1100Z', '#101a4a')}{cut('M-10 1100V980Q260 900 600 970T1200 950T1930 980V1100Z', '#0a1136')}
      {[[180, 930, 1], [330, 950, 0.75], [1640, 920, 1.1], [1800, 950, 0.8]].map(([x, y, s], i) => <g key={i}>{cut('M0 -190L46 -100H26L66 -20H-66L-26 -100H-46Z', '#1f3380', `translate(${x} ${y}) scale(${s})`)}</g>)}{cut('M640 960V890L700 840L760 890V960Z', '#2b3f92')}<rect x={684} y={900} width={32} height={34} fill="#ffd76a" />
      <rect width={1920} height={1080} fill="url(#pp)" />{0 * TAU}
    </Svg>
  );
};
