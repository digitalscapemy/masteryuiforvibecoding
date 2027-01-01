import React from 'react';
import {TAU, useT, wave} from '../lib';
import {cl, ez, fr, row, Svg} from './N0401Kit';

/** Poster rock: dua kayu dram berlaga tiga kali (gelang 3, 2, 1), kemudian pemukul menghentam dram bes 2028 setiap 0.625 s. */
export const N0479BassDrumCount: React.FC = () => {
  const t = fr(useT() + 0.66), INK = '#1a1516', RED = '#e0322c', PAP = '#f6ead0', cnt = t < 0.4, k = Math.min(2, Math.floor(t / 0.125)), f = (t - k * 0.125) / 0.125, hit = cnt ? Math.exp(-f * 9) * (t < 0.375 ? 1 : 0) : 0, beat = !cnt ? fr((t - 0.4) / 0.0625) : 1, pk = !cnt ? Math.exp(-beat * 6) : 0, CX = 820, CY = 560;
  const sep = t < 0.375 ? 24 * (1 - Math.exp(-f * 7)) * (1 - ez(f, 0.72, 1)) : 26, out = ez(t, 0.38, 0.44) * (1 - ez(t, 0.93, 0.995));
  const stick = (d: number) => <g transform={`translate(${1590 + d * (20 + out * 90)} ${500 - out * 60}) rotate(${d * (34 + sep * (1 - out) - out * 22)}) scale(.78)`}><path d="M-15 420L-9 -250Q0 -262 9 -250L15 420Q0 436 -15 420Z" fill="#f2b84a" stroke={INK} strokeWidth={9} /><ellipse cy={-274} rx={18} ry={30} fill="#f2b84a" stroke={INK} strokeWidth={9} /><path d="M-4 -200V360" stroke="#fff" strokeWidth={5} opacity={0.6} /></g>;
  return (
    <Svg bg={RED}>
      <defs><pattern id="h" width={20} height={20} patternUnits="userSpaceOnUse" patternTransform="rotate(30)"><circle cx={10} cy={10} r={4.6} fill={INK} /></pattern><pattern id="gr" width={60} height={60} patternUnits="userSpaceOnUse"><circle cx={9} cy={14} r={1.8} fill={PAP} /><circle cx={44} cy={38} r={1.3} fill={PAP} /><circle cx={28} cy={52} r={2.2} fill={INK} /></pattern></defs>
      {Array.from({length: 20}, (_, i) => { const a = (i * TAU) / 20 + (TAU / 20) * 2 * t, b = a + TAU / 40; return <path key={i} d={`M${CX} ${CY}L${CX + 1700 * Math.cos(a)} ${CY + 1700 * Math.sin(a)}L${CX + 1700 * Math.cos(b)} ${CY + 1700 * Math.sin(b)}Z`} fill="#c42420" />; })}<rect width={1920} height={1080} fill="url(#h)" opacity={0.13} />
      <path d="M0 960H1920V1080H0Z" fill={INK} /><path d="M0 950H1920" stroke={PAP} strokeWidth={9} />
      {!cnt && [0, 1].map((i) => <circle key={i} cx={CX} cy={CY} r={440 + 330 * beat + i * 60} fill="none" stroke={PAP} strokeWidth={16 * (1 - beat)} opacity={1 - beat} />)}
      <g transform={`translate(${CX} ${CY}) scale(${1 + 0.035 * pk}) translate(${-CX} ${-CY})`}>{[-1, 1].map((d) => <path key={d} d={`M${CX + d * 330} 820L${CX + d * 470} 970`} stroke={INK} strokeWidth={26} strokeLinecap="round" />)}<circle cx={CX} cy={CY} r={432} fill={INK} /><circle cx={CX} cy={CY} r={408} fill="#f2b84a" />{Array.from({length: 10}, (_, i) => <g key={i} transform={`rotate(${i * 36 + 18} ${CX} ${CY})`}><rect x={CX - 17} y={CY - 444} width={34} height={74} rx={8} fill={PAP} stroke={INK} strokeWidth={8} /></g>)}<circle cx={CX} cy={CY} r={362} fill={INK} /><circle cx={CX} cy={CY} r={350} fill={PAP} /><circle cx={CX} cy={CY} r={322} fill="none" stroke={RED} strokeWidth={9} />
        <path d={`M${CX - 250} ${CY + 130}A282 282 0 0 0 ${CX + 250} ${CY + 130}Z`} fill={RED} /><path d={`M${CX - 250} ${CY - 130}A282 282 0 0 1 ${CX + 250} ${CY - 130}Z`} fill={INK} />{[-150, -75, 0, 75, 150].map((x, i) => <path key={x} d="M0 -28L8 -9L28 -8L12 5L18 25L0 13L-18 25L-12 5L-28 -8L-8 -9Z" transform={`translate(${CX + x} ${CY - 186 - (2 - Math.abs(i - 2)) * 18}) scale(${1 + 0.35 * pk})`} fill="#f2b84a" />)}
        {row('O', '2028', CX, CY - 84, 104, 168, 36).map((g) => <g key={g.i} fill="none"><path d={g.d} stroke={RED} strokeWidth={42} transform={`translate(${5 + 5 * pk} ${6 + 5 * pk})`} /><path d={g.d} stroke={INK} strokeWidth={38} /></g>)}{[-90, 0, 90].map((x) => <path key={x} d={`M${CX + x - 26} ${CY + 196}l26 -26l26 26`} stroke={PAP} strokeWidth={10} fill="none" />)}</g>
      {stick(-1)}{stick(1)}
      {hit > 0.02 && Array.from({length: 12}, (_, i) => { const a = (i * TAU) / 12 + k * 0.26, r0 = 90 + 120 * (1 - hit), l = 80 * hit + 10; return <path key={i} d={`M${1590 + r0 * Math.cos(a)} ${340 + r0 * Math.sin(a)}L${1590 + (r0 + l) * Math.cos(a)} ${340 + (r0 + l) * Math.sin(a)}`} stroke={PAP} strokeWidth={17} strokeLinecap="round" opacity={cl(hit * 2)} />; })}
      {[0, 1, 2].map((i) => <circle key={i} cx={1480 + i * 110} cy={880} r={34} fill={t > i * 0.125 && t < 0.94 ? PAP : 'none'} stroke={PAP} strokeWidth={9} />)}
      <rect width={1920} height={1080} fill="url(#gr)" opacity={0.45} />{0 * wave(t, 1)}
    </Svg>
  );
};
