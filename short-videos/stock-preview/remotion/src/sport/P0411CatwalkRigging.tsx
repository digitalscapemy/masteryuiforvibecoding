import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, useT, W, wave} from '../lib';
import {mod, arr, F, Svg, LG, RG, netFront} from './bm';

const HD = arr(7, (i) => ({x: 330 + i * 210, p: i / 7}));
export const P0411CatwalkRigging: React.FC = () => {
  const t = useT(), C = '#7fe3ff';
  return (
    <AbsoluteFill><Svg bg="#06152e">
      <defs><LG id="b" s={[[0, '#8ff0ff', 0.62], [1, '#2a8fd6', 0]]} /><LG id="bg" s={[[0, '#030b1b'], [0.55, '#0a2550'], [1, '#0d3a6b']]} /><RG id="f" s={[[0, '#bff7ff', 0.5], [1, '#3aa0e0', 0]]} /><RG id="g" s={[[0, '#e9fdff', 1], [1, '#6fd9ff', 0]]} /></defs>
      <rect width={W} height={H} fill="url(#bg)" />
      <path d="M560 860H1360L1700 1040H220Z" fill="#0f5a86" /><path d="M560 860H1360L1700 1040H220ZM610 860L320 1040M1310 860L1600 1040M960 860V890M960 975V1040M520 882H1400M432 929H1488" stroke="#dff8ff" strokeWidth={4} fill="none" opacity={0.85} />
      <path d={netFront(450, 1470, 822, 62, t, 3, 70, 5, 4).mesh} stroke="#bfefff" strokeWidth={1} opacity={0.6} fill="none" /><path d={netFront(450, 1470, 822, 62, t, 3, 70, 5, 4).tape} fill="#fff" /><path d="M450 816V950M1470 816V950" stroke="#fff" strokeWidth={6} />
      {HD.map((h, i) => { const a = 34 * wave(t, 1, h.p), q = ((90 + a) * TAU) / 360, L = 900, x = h.x, y = 486; return <g key={i}><path d={`M${x} ${y}L${F(x + Math.cos(q - 0.1) * L)} ${F(y + Math.sin(q - 0.1) * L)}L${F(x + Math.cos(q + 0.1) * L)} ${F(y + Math.sin(q + 0.1) * L)}Z`} fill="url(#b)" /><ellipse cx={x + Math.cos(q) * 520 / Math.sin(q)} cy={960} rx={150} ry={26} fill="url(#f)" /></g>; })}
      <g fill="none" stroke="#2f6ea8" strokeWidth={5}><path d={arr(3, (k) => `M0 ${70 + k * 62}H${W}`).join('') + arr(24, (i) => `M${i * 84} 70L${i * 84 + 42} 194L${i * 84 + 84} 70`).join('')} opacity={0.6} /></g>
      <g stroke={C} fill="none"><path d={arr(7, (i) => `M${120 + i * 280} 194V404`).join('')} strokeWidth={5} opacity={0.8} />
        <path d="M0 404H1920M0 300H1920M0 336H1920M0 368H1920" strokeWidth={5} /><path d={arr(22, (i) => `M${i * 92} 300V404`).join('')} strokeWidth={4} opacity={0.75} />
        <rect x={-10} y={404} width={1940} height={26} fill="#133a68" strokeWidth={4} /><path d={arr(97, (i) => `M${i * 20} 404L${i * 20 + 12} 430`).join('')} strokeWidth={2} opacity={0.55} /></g>
      {HD.map((h, i) => { const a = 34 * wave(t, 1, h.p); return <g key={i} transform={`translate(${h.x} 430)`}><rect x={-26} y={0} width={52} height={16} rx={3} fill="#1d4b80" stroke={C} strokeWidth={3} /><path d="M-34 60V24H34V60" stroke={C} strokeWidth={7} fill="none" /><g transform={`translate(0 56) rotate(${a})`}><rect x={-25} y={-30} width={50} height={72} rx={14} fill="#0d2a52" stroke={C} strokeWidth={4} /><path d="M-25 -8H25M-25 4H25" stroke={C} strokeWidth={2} /><ellipse cy={42} rx={23} ry={7} fill="#f2feff" /></g><circle cy={100} r={80} fill="url(#g)" opacity={0.35 + 0.15 * wave(t, 2, h.p)} /></g>; })}
      <g transform={`translate(${-120 + mod(t) * 2200} 384)`} opacity={Math.min(1, t * 12, (1 - t) * 12)}><rect x={-52} y={-44} width={104} height={44} rx={6} fill="#ffb03a" /><path d="M-52 -26H52" stroke="#a5620a" strokeWidth={4} /><circle cx={-30} cy={6} r={11} fill="#dff8ff" /><circle cx={30} cy={6} r={11} fill="#dff8ff" /><path d="M0 -44V-66" stroke="#ffb03a" strokeWidth={5} /><circle cy={-70} r={8} fill="#ff6a4a" opacity={0.6 + 0.4 * wave(t, 8)} /></g>
    </Svg></AbsoluteFill>
  );
};
