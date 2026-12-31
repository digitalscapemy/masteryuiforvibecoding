import React from 'react';
import {H, TAU, useT, W, wave} from '../lib';

/** Line art: persimpangan pemfokus aliran; benang nila genting jadi titisan sekata, meluncur ke kebuk dan tersusun heksagon. */
const INK = '#23307a', YE = '#ffc93c', N = 8, SP = 132, JX = 640, CY = 540; // 8 titisan setiap loop

export const D379DropletFlow: React.FC = () => {
  const t = useT(), f = (t * N) % 1, tip = JX + 60 + 74 * f, neck = Math.max(0, 1 - f * 1.05);
  const rad = 46;
  return (
    <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} strokeLinecap="round" strokeLinejoin="round" fill="none">
      <rect width={W} height={H} fill="#f4f5ff" />{Array.from({length: 24}, (_, i) => Array.from({length: 14}, (_, j) => <circle key={`${i}${j}`} cx={40 + i * 80} cy={20 + j * 80} r={2.4} fill={INK} opacity={0.18} />))}
      {/* saluran */}
      <path d={`M-20 470H${JX - 70}V-20M${JX + 70} -20V462H1920M-20 610H${JX - 70}V1100M${JX + 70} 1100V618H1920`} stroke={INK} strokeWidth={9} /><path d={`M-20 456H${JX - 84}V-20M${JX + 84} -20V448H1920M-20 624H${JX - 84}V1100M${JX + 84} 1100V632H1920`} stroke={INK} strokeWidth={2.5} opacity={0.5} />
      {/* minyak dari atas & bawah */}
      {[-1, 1].map((d) => [-1, 0, 1].map((k) => { const x = JX + k * 36; return <path key={`${d}${k}`} d={`M${x} ${CY + d * 620}V${CY + d * (190 + Math.abs(k) * 10)}C${x} ${CY + d * 110} ${x + 50} ${CY + d * 62} ${JX + 190} ${CY + d * 58}H1960`} stroke={YE} strokeWidth={7} strokeDasharray="34 40" strokeDashoffset={-t * 74 * 14 + k * 20} opacity={0.95} />; }))}
      {/* fasa akueus: isi berjalur + benang */}
      <path d={`M-20 484H${JX - 80}C${JX - 20} 484 ${JX - 6} ${CY - 34} ${JX + 40} ${CY - 26 - 8 * neck}C${tip - 40} ${CY - 22} ${tip - 14} ${CY - 4 - 22 * f} ${tip} ${CY - 30 * f}Q${tip + 34 * f + 4} ${CY} ${tip} ${CY + 30 * f}C${tip - 14} ${CY + 4 + 22 * f} ${tip - 40} ${CY + 22} ${JX + 40} ${CY + 26 + 8 * neck}C${JX - 6} ${CY + 34} ${JX - 20} 596 ${JX - 80} 596H-20`} fill="#6f7ff0" stroke={INK} strokeWidth={7} />
      {[-34, 0, 34].map((y, k) => <path key={k} d={`M-20 ${CY + y}H${JX - 40}`} stroke="#fff" strokeWidth={6} strokeDasharray="60 46" strokeDashoffset={-t * 106 * 8 + k * 30} opacity={0.75} />)}
      {/* titisan */}
      {Array.from({length: 11}, (_, i) => { const u = i + f, x = JX + 134 + u * SP * 0.98, ap = Math.min(1, u * 5), wob = Math.exp(-u * 1.1) * Math.cos(u * 11), sx = 1 + 0.24 * wob, y = CY; return x > W + 80 || u < 0.001 ? null : <g key={i} transform={`translate(${x} ${y}) scale(${sx * (0.72 + 0.28 * ap)} ${(2 - sx) * (0.72 + 0.28 * ap)})`} opacity={i === 0 ? Math.min(1, f * 12) : 1}><circle r={rad} fill="#6f7ff0" stroke={INK} strokeWidth={7} /><path d={`M${-rad * 0.56} ${-rad * 0.16}A${rad * 0.58} ${rad * 0.58} 0 0 1 ${-rad * 0.08} ${-rad * 0.57}`} stroke="#fff" strokeWidth={7} /><g transform={`rotate(${u * 60})`}><circle cx={10} cy={10} r={11} fill={YE} stroke={INK} strokeWidth={4.5} /></g></g>; })}
      {/* kanta: titisan tersusun heksagon berdenyut */}
      <g transform="translate(1500 850)"><path d="M-40 -206L-20 -150" stroke={INK} strokeWidth={5} strokeDasharray="10 12" /><circle r={156} fill="#fff" stroke={INK} strokeWidth={9} /><clipPath id="c"><circle r={150} /></clipPath><g clipPath="url(#c)">{Array.from({length: 7}, (_, j) => Array.from({length: 8}, (_, i) => { const x = (i - 3.5) * 58 + (j % 2) * 29 + ((t * 2) % 1) * 58 - 29, y = (j - 3) * 50; return <g key={`${i}${j}`} transform={`translate(${x} ${y})`}><circle r={25} fill="#c5ccff" stroke={INK} strokeWidth={4.5} /><circle cx={4} cy={5} r={7} fill={YE} stroke={INK} strokeWidth={3} /></g>; }))}</g></g>
      {/* dail kadar alir */}
      {[[250, 200, 0], [250, 880, 0.4]].map(([x, y, p], i) => <g key={i} transform={`translate(${x} ${y})`}><circle r={86} fill="#fff" stroke={INK} strokeWidth={8} />{Array.from({length: 9}, (_, k) => <path key={k} d="M0 -72V-58" transform={`rotate(${-120 + k * 30})`} stroke={INK} strokeWidth={5} />)}<path d="M0 14V-50" transform={`rotate(${40 * wave(t, 1, p) + 6 * wave(t, 5, p)})`} stroke={i ? YE : '#6f7ff0'} strokeWidth={11} /><circle r={11} fill={INK} /><path d={`M92 0C150 0 ${JX - 230} ${i ? 40 : -20} ${JX - 206} ${i ? 60 : -40}`} stroke={INK} strokeWidth={5} strokeDasharray="4 14" opacity={0.6} /></g>)}
    </svg>
  );
};
void TAU;
