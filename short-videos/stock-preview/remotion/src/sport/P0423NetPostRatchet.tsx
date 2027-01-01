import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, useT, W} from '../lib';
import {mod, ss, arr, F, Grain, Svg, LG, RG, netFront} from './bm';

const gear = (n: number, r: number, h: number) => 'M' + arr(n * 4, (i) => { const a = ((i + [0, 0.55, 1.5, 2.05][i % 4] - (i % 4)) / (n * 4)) * TAU * 1, q = i % 4 === 1 || i % 4 === 2 ? r + h : r; return `${F(Math.cos(a) * q)} ${F(Math.sin(a) * q)}`; }).join('L') + 'Z';
export const P0423NetPostRatchet: React.FC = () => {
  const t = useT(), k = 6, st = (Math.floor(t * k) + ss(0.1, 0.75, mod(t * k))) / k, A = st * 360, cl = Math.exp(-(((mod(t * k) - 0.72) / 0.1) ** 2)), ten = 6 * cl;
  const N = netFront(-900, 560, 262, 560, t, 7 + ten, 24, 9, 4);
  return (
    <AbsoluteFill><Svg bg="#2a3038">
      <defs><LG id="b" x2={1} y2={1} s={[[0, '#3b4450'], [1, '#14181e']]} /><LG id="p" x2={1} y2={0} s={[[0, '#a87400'], [0.25, '#ffd34d'], [0.5, '#ffbf1f'], [1, '#8f5c00']]} /><LG id="m" x2={1} y2={1} s={[[0, '#eef2f6'], [0.5, '#9aa6b3'], [1, '#56616d']]} /><LG id="d" x2={1} y2={1} s={[[0, '#606b78'], [1, '#272e37']]} /><RG id="l" s={[[0, '#ffe9a8', 0.28], [1, '#ffe9a8', 0]]} /></defs>
      <rect width={W} height={H} fill="url(#b)" /><ellipse cx={620} cy={380} rx={900} ry={640} fill="url(#l)" />
      <path d={arr(22, (i) => `M${i * 130 - 400} 1080L${i * 130 + 300} 0`).join('')} stroke="#fff" opacity={0.022} strokeWidth={36} />
      <path d={N.mesh} stroke="#cfd8e0" strokeWidth={4} opacity={0.8} fill="none" /><path d={N.tape} fill="#f8fafb" /><path d={N.tape} fill="none" stroke="#a9b5bf" strokeWidth={2} strokeDasharray="14 9" />
      <rect x={560} y={120} width={150} height={1000} fill="url(#p)" /><rect x={545} y={96} width={180} height={42} rx={14} fill="#22282f" /><path d="M560 300H710M560 860H710" stroke="#8f5c00" strokeWidth={5} opacity={0.6} />
      <circle cx={636} cy={222} r={44} fill="url(#d)" /><g transform={`rotate(${A} 636 222)`}><circle cx={636} cy={222} r={30} fill="none" stroke="#9aa6b3" strokeWidth={7} /><path d="M606 222H666M636 192V252" stroke="#9aa6b3" strokeWidth={6} /></g>
      <path d={`M540 ${280 - 4}L606 ${196}A44 44 0 0 1 676 205L760 ${560 + ten}`} fill="none" stroke="#1b2026" strokeWidth={11} /><path d={`M540 276L606 196A44 44 0 0 1 676 205L760 ${560 + ten}`} fill="none" stroke="#dfe6ec" strokeWidth={6} strokeDasharray="12 7" strokeDashoffset={-st * 19 * 12} />
      <path d="M690 500H960Q1000 500 1000 540V800Q1000 840 960 840H690Z" fill="url(#d)" /><path d="M690 500H960Q1000 500 1000 540V556H690Z" fill="#7b8795" opacity={0.7} />{[[730, 540], [960, 540], [730, 800], [960, 800]].map(([x, y], i) => <g key={i}><circle cx={x} cy={y} r={15} fill="url(#m)" /><path d={`M${x - 8} ${y}h16`} stroke="#3a434d" strokeWidth={4} /></g>)}
      <g transform={`translate(850 670) rotate(${A})`}><path d={gear(18, 112, 22)} fill="url(#m)" stroke="#353e48" strokeWidth={4} /><circle r={76} fill="#ffc22a" /><circle r={76} fill="none" stroke="#a87400" strokeWidth={6} />{arr(6, (i) => <circle key={i} cx={Math.cos((i / 6) * TAU) * 52} cy={Math.sin((i / 6) * TAU) * 52} r={12} fill="#353e48" />)}</g>
      <g transform={`rotate(${-9 * (1 - cl)} 1010 560)`}><path d="M1030 540L960 590L944 612L966 616L1046 580Z" fill="#e4583a" stroke="#7a2416" strokeWidth={4} /><circle cx={1028} cy={560} r={20} fill="#353e48" /></g>
      <g transform={`translate(850 670) rotate(${A})`}><path d="M-24 0L-16 -290H16L24 0Z" fill="url(#m)" stroke="#353e48" strokeWidth={4} /><circle r={34} fill="url(#d)" stroke="#9aa6b3" strokeWidth={5} /><circle cy={-292} r={30} fill="#353e48" /><circle cy={-292} r={44} fill="#e4583a" stroke="#7a2416" strokeWidth={5} /><circle cx={-12} cy={-306} r={12} fill="#fff" opacity={0.4} /></g>
      <g opacity={cl}>{arr(5, (i) => <path key={i} d={`M${966 + Math.cos(-0.9 + i * 0.5) * 50} ${600 + Math.sin(-0.9 + i * 0.5) * 50}l${Math.cos(-0.9 + i * 0.5) * 44} ${Math.sin(-0.9 + i * 0.5) * 44}`} stroke="#ffe27a" strokeWidth={8} strokeLinecap="round" />)}</g>
    </Svg><Grain a={0.05} /></AbsoluteFill>
  );
};
