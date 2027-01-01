import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, useT, W} from '../lib';
import {mod, lerp, clamp, ss, mix, arr, F, Shuttle, Grain, Svg, tube} from './bm';

export const P0505TubePackingLine: React.FC = () => {
  const t = useT(), N = 5, q = mod(t) * N, k = Math.floor(q), u = q - k, mv = ss(0.72, 0.98, u), D = 380, off = mv * D, drops = 4;
  const tube = (x: number, fillN: number, cap: number, key: number, c: string) => <g key={key} transform={`translate(${F(x)} 860)`}><ellipse cy={8} rx={92} ry={12} fill="#2f6f9a" opacity={0.3} /><rect x={-74} y={-430} width={148} height={430} rx={14} fill="#f6fbff" opacity={0.55} />{arr(fillN, (i) => <Shuttle key={i} x={0} y={-46 - i * 62} s={1.55} rot={90} tilt={0.3} spin={i} pal={{v2: '#c4d9ea', ln: '#a5c0d6', band: c}} />)}<path d="M-74 -430H-44V0H-60Q-74 0 -74 -14Z" fill={c} /><path d="M44 -430H74V-14Q74 0 60 0H44Z" fill={mix(c, '#000000', 0.12)} /><rect x={-74} y={-150} width={148} height={104} fill={c} /><circle cy={-98} r={30} fill="#fff" /><path d="M-10 -98l20 0M0 -108v20" stroke={c} strokeWidth={7} strokeLinecap="round" /><rect x={-74} y={-26} width={148} height={26} rx={10} fill="#fff" /><path d="M-62 -410V-30" stroke="#fff" strokeWidth={9} opacity={0.5} strokeLinecap="round" />{cap > 0 && <g transform={`translate(0 ${-430 - (1 - cap) * 260})`}><rect x={-82} y={-34} width={164} height={52} rx={12} fill="#fff" /><rect x={-82} y={-34} width={164} height={16} rx={8} fill={c} /></g>}</g>;
  const C = ['#ffc94d', '#ff9f8a', '#7fd0b5', '#8fb8f0', '#f2a6d0'], col = (i: number) => C[mod(i - k, 5)];
  return (
    <AbsoluteFill><Svg bg="#bfe3f7">
      <rect width={W} height={H} fill="#c3e6f8" /><path d={arr(7, (i) => `M${i * 320 - 100} 0h150v868h-150Z`).join('')} fill="#fff" opacity={0.22} />
      <rect y={868} width={W} height={60} fill="#3f86b5" /><rect y={868} width={W} height={14} fill="#7fbbe0" />{arr(17, (i) => { const x = mod(i * 120 + off * 1 + k * 0, 2040) - 60; void x; return <g key={i} transform={`translate(${i * 120} 930) rotate(${(k + mv) * 216})`}><circle r={30} fill="#f6fbff" /><circle r={30} fill="none" stroke="#2f6f9a" strokeWidth={7} /><path d="M-18 0H18M0 -18V18" stroke="#2f6f9a" strokeWidth={6} /></g>; })}<rect y={966} width={W} height={114} fill="#2f6f9a" />
      {arr(7, (i) => { const x = 960 + (i - 3) * D + off, j = i - 3; const fn = j > 0 ? 6 : j < 0 ? 0 : Math.min(6, Math.floor(clamp(u / 0.62) * drops * 1.5 + 0.0001)); const fr = j === 0 ? fn : fn; const cp = j > 1 ? 1 : j === 1 ? ss(0.1, 0.5, u) : 0; return tube(x, fr, cp, i, col(i)); })}
      <path d="M850 -20H1070V150L1030 250H890L850 150Z" fill="#ffc94d" /><path d="M850 -20H900V150L920 250H890L850 150Z" fill="#fff" opacity={0.45} /><rect x={884} y={246} width={152} height={34} rx={10} fill="#3f86b5" /><circle cx={960} cy={90} r={40} fill="#fff" /><path d={`M960 90L${F(960 + 27 * Math.cos(t * TAU * 5))} ${F(90 + 27 * Math.sin(t * TAU * 5))}`} stroke="#3f86b5" strokeWidth={9} strokeLinecap="round" />
      {u < 0.62 && arr(1, () => { const v = mod((u / 0.62) * 6), fn = Math.floor((u / 0.62) * 6), y = lerp(290, 860 - 46 - fn * 62, v * v); return <Shuttle key={0} x={960} y={y} s={1.55} rot={90} tilt={0.3} spin={fn} pal={{v2: '#c4d9ea', ln: '#a5c0d6', band: col(3)}} op={Math.min(1, v * 6)} />; })}
      <path d={`M1340 -20V${F(150 + 110 * ss(0.1, 0.5, u) * 0)}`} stroke="#3f86b5" strokeWidth={40} /><rect x={1270} y={120 + 250 * (ss(0.1, 0.5, u) - ss(0.52, 0.7, u)) - 30} width={140} height={44} rx={12} fill="#3f86b5" /><path d={`M1340 100V${130 + 250 * (ss(0.1, 0.5, u) - ss(0.52, 0.7, u))}`} stroke="#7fbbe0" strokeWidth={22} />
    </Svg><Grain a={0.05} /></AbsoluteFill>
  );
};
