import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, useT, W, wave} from '../lib';
import {mod, lerp, ss, arr, Grain, Svg} from './bm';

export const P0557BauhausCourtShapes: React.FC = () => {
  const t = useT(), E = (k: number, n = 4) => { const q = mod(t) * n + k, i = Math.floor(q); return i + ss(0.25, 0.75, q - i); }, R = '#dd3a2a', B = '#1f4fa5', Y = '#f2b81c', K = '#16161a', C = '#f1e8d6';
  const Q = ({x, y, s, c, k, f}: {x: number; y: number; s: number; c: string; k: number; f: string}) => <g><rect x={x} y={y} width={s} height={s} fill={c} /><g transform={`rotate(${E(k) * 90} ${x + s / 2} ${y + s / 2})`}><path d={`M${x} ${y}A${s} ${s} 0 0 1 ${x + s} ${y + s}H${x}Z`} fill={f} /></g></g>;
  return (
    <AbsoluteFill><Svg bg={C}>
      <rect width={W} height={H} fill={C} /><Q x={0} y={0} s={360} c={R} k={0} f={C} /><Q x={360} y={0} s={360} c={C} k={0.5} f={K} /><Q x={0} y={360} s={360} c={B} k={0.3} f={Y} /><Q x={1560} y={720} s={360} c={Y} k={0.7} f={R} /><Q x={1200} y={720} s={360} c={K} k={0.1} f={C} /><Q x={1560} y={360} s={360} c={C} k={0.9} f={B} />
      <rect x={0} y={720} width={360} height={360} fill={K} /><g transform={`rotate(${t * 360} 180 900)`}><path d="M40 900A140 140 0 0 1 320 900Z" fill={R} /><path d="M40 900A140 140 0 0 0 320 900Z" fill={C} /></g>
      <rect x={360} y={360} width={1200} height={360} fill={B} /><path d="M396 396H1524V684H396ZM396 432H1524M396 648H1524M460 396V684M1460 396V684M790 396V684M1130 396V684M396 540H790M1130 540H1524" stroke={C} strokeWidth={9} fill="none" /><rect x={949} y={360} width={22} height={360} fill={Y} />{arr(8, (i) => <rect key={i} x={949} y={360 + i * 46 + mod(t * 4) * 0} width={22} height={18} fill={K} />)}
      <rect x={720} y={0} width={840} height={360} fill={Y} /><circle cx={lerp(900, 1380, 0.5 + 0.5 * wave(t, 1))} cy={180} r={110} fill={K} /><circle cx={lerp(900, 1380, 0.5 + 0.5 * wave(t, 1))} cy={180} r={50} fill={R} /><path d="M720 310H1560" stroke={K} strokeWidth={14} /><path d={arr(15, (i) => `M${750 + i * 56} 310V${330 + (i % 2) * 14}`).join('')} stroke={K} strokeWidth={10} />
      <rect x={1560} y={0} width={360} height={360} fill={R} /><g transform={`translate(1740 180) rotate(${-E(0.2, 8) * 45})`}>{arr(8, (i) => <path key={i} d="M-26 -60L-52 -160H52L26 -60Z" fill={i % 2 ? C : K} transform={`rotate(${i * 45}) scale(.9)`} />)}<circle r={52} fill={Y} /></g>
      <rect x={360} y={720} width={840} height={360} fill={C} /><g transform={`translate(${lerp(560, 1000, 0.5 + 0.5 * wave(t, 1, 0.25))} 900)`}><path d="M-10 -44L-170 -110V110L-10 44Z" fill={K} /><path d="M-26 -50L-170 -66M-26 0H-170M-26 50L-170 66" stroke={C} strokeWidth={9} /><rect x={-14} y={-50} width={24} height={100} fill={Y} /><path d="M10 -50A50 50 0 0 1 10 50Z" fill={R} /></g><path d="M360 1030H1200" stroke={B} strokeWidth={18} />
      <path d="M360 0V1080M1560 0V1080M0 360H1920M0 720H1920M720 0V360M1200 720V1080M1560 0V360" stroke={K} strokeWidth={10} />
    </Svg><Grain a={0.1} /></AbsoluteFill>
  );
};
