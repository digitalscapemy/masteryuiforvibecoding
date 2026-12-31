import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, useT, W, wave} from '../lib';

/** Pop art halftone: telefon meja merah dengan gagang terlepas, berayun pada wayar bergulung di tepi meja. */
const K = '#141018', R = '#ef2f3c', Y = '#ffd31a', B = '#1c7fe0', C = '#fff8e6';
const DOT = Array.from({length: 27}, (_, y) => Array.from({length: 24}, (_, x) => ({x: 900 + x * 48 + (y % 2) * 24, y: y * 42, d: (x + y * 0.35) / 30}))).flat();
export const W333PhoneOffHook: React.FC = () => {
  const t = useT(), a = 15 * wave(t, 2), px = 830, py = 560, L = 176 + 14 * wave(t, 4, 0.2);
  const ar = (a * TAU) / 360, hx = px + Math.sin(ar) * L, hy = py + Math.cos(ar) * L;
  // wayar bergulung dari badan ke tepi meja, turun ke gagang
  const coil = Array.from({length: 281}, (_, i) => { const u = i / 280, ang = u * TAU * 23; let x: number, y: number, nx: number, ny: number; if (u < 0.3) { const v = u / 0.3; x = 640 + v * 190; y = 500 + Math.sin(v * Math.PI) * -24 + v * 34; nx = -0.1; ny = 1; } else { const v = (u - 0.3) / 0.7, b = Math.sin(v * Math.PI) * 26 * wave(t, 2, -0.1); x = px + Math.sin(ar) * L * v + b; y = 534 + (py - 534) * Math.min(1, v * 4) + Math.cos(ar) * L * v; nx = Math.cos(ar); ny = -Math.sin(ar); } const q = 17; return `${(x + nx * Math.cos(ang) * q + (u < 0.3 ? Math.sin(ang) * 6 : 0)).toFixed(1)} ${(y + ny * Math.cos(ang) * q + (u < 0.3 ? 0 : Math.sin(ang) * 6)).toFixed(1)}`; }).join('L');
  return (
    <AbsoluteFill style={{background: Y}}><svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
      <rect width={W} height={H} fill={Y} />{DOT.map((d, i) => { const s = Math.max(0, 3 + d.d * 19 + 3.4 * wave(t, 1, -d.d * 1.2 + d.y / 2400)); return <circle key={i} cx={d.x} cy={d.y} r={s} fill="#ff8f1f" />; })}
      {/* meja */}
      <path d="M-10 560H800C826 560 838 572 838 596V640H-10Z" fill={B} stroke={K} strokeWidth={14} /><path d="M-10 580H790" stroke="#8fd0ff" strokeWidth={10} opacity={0.9} /><path d="M-10 640H700V1100H-10Z" fill="#135aa8" stroke={K} strokeWidth={14} />{Array.from({length: 9}, (_, y) => Array.from({length: 12}, (_, x) => <circle key={`${y}${x}`} cx={x * 58 + (y % 2) * 29 + 10} cy={690 + y * 46} r={4 + y * 1.5} fill={K} opacity={0.75} />))}<path d="M120 740H560V830H120Z" fill={B} stroke={K} strokeWidth={12} /><circle cx={340} cy={785} r={17} fill={Y} stroke={K} strokeWidth={9} />
      {/* badan telefon */}
      <g stroke={K} strokeWidth={14} strokeLinejoin="round"><path d="M110 552C104 470 170 330 236 316H508C574 330 640 470 634 552Z" fill={R} /><path d="M150 500C170 420 214 356 250 344" stroke="#ff9aa0" strokeWidth={14} fill="none" strokeLinecap="round" /><path d="M560 380C600 430 616 490 618 540H560C566 480 560 420 540 370Z" fill="#a8121f" strokeWidth={0} />
        <path d="M206 322V262C206 246 218 240 230 246L262 268V322ZM538 322V262C538 246 526 240 514 246L482 268V322Z" fill={R} /><path d="M300 316V296H336V316M408 316V296H444V316" fill={C} strokeWidth={10} />
        <circle cx={372} cy={440} r={96} fill={C} /><g transform={`rotate(${22 * Math.max(0, wave(t, 2)) ** 2} 372 440)`}>{Array.from({length: 10}, (_, i) => <circle key={i} cx={372 + 66} cy={440} r={14} fill={K} strokeWidth={0} transform={`rotate(${i * 30 - 150} 372 440)`} />)}</g><circle cx={372} cy={440} r={30} fill={Y} strokeWidth={10} /></g>
      <path d={`M${coil}`} fill="none" stroke={K} strokeWidth={17} strokeLinecap="round" strokeLinejoin="round" /><path d={`M${coil}`} fill="none" stroke={R} strokeWidth={7} strokeLinecap="round" strokeLinejoin="round" />
      {/* gagang */}
      <g transform={`translate(${hx} ${hy}) rotate(${-a * 1.5})`} stroke={K} strokeWidth={14} strokeLinejoin="round"><path d="M-46 0C-60 6 -66 30 -62 60C-58 84 -30 92 0 88C26 140 26 190 0 246C-30 240 -60 250 -64 276C-68 306 -58 330 -40 334H10C78 330 100 250 100 168S78 4 10 0Z" fill={R} /><path d="M30 26C66 70 74 260 26 304" stroke="#ff9aa0" strokeWidth={13} fill="none" strokeLinecap="round" /><path d="M-62 26C-84 24 -84 66 -60 64M-64 276C-86 272 -86 318 -60 314" fill={C} strokeWidth={11} /></g>
      {/* gelombang nada talian */}
      {[0, 1, 2].map((i) => { const q = (t * 4 + i / 3) % 1; return <path key={i} transform={`translate(${hx - 100} ${hy + 296}) rotate(${-a * 1.5})`} d={`M${-20 - q * 100} ${-20 - q * 46}q${-30 - q * 18} ${30 + q * 34} 0 ${60 + q * 70}`} fill="none" stroke={K} strokeWidth={12} strokeLinecap="round" opacity={Math.sin(q * Math.PI)} />; })}
      <path d="M16 16H1904V1064H16Z" fill="none" stroke={K} strokeWidth={32} /><path d="M34 34H1886V1046H34Z" fill="none" stroke={C} strokeWidth={10} />
    </svg></AbsoluteFill>
  );
};
