import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, useT, W, wave} from '../lib';
import {CLOUD, f1, Grain, hold, LG, petal, ring, Svg, SWIRL, Vig} from './k13';
/** 15 ikon garis emas dalam bingkai berselang; setiap ikon melukis diri ikut giliran */
const dia = (s: number) => `M0 ${-s}L${s} 0L0 ${s}L${-s} 0Z`, flo = (n: number, l: number, w: number, k = 8) => ring(n).map((i) => ({d: petal(l, w, k), r: i * 360 / n}));
const IC: {d: string; r?: number}[][] = [
  [{d: 'M-86 -24C-66 10 66 10 86 -24C92 30 60 56 38 58H-38C-60 56 -92 30 -86 -24Z'}, {d: 'M-42 -8C-36 -48 36 -48 42 -8'}, {d: 'M-60 26C-20 42 20 42 60 26'}],
  [{d: 'M70 0A70 70 0 1 1 -70 0A70 70 0 1 1 70 0'}, {d: 'M54 0A54 54 0 1 1 -54 0A54 54 0 1 1 54 0'}, {d: 'M-20 -20H20V20H-20Z'}, {d: 'M0 -46V-30M0 30V46M-46 0H-30M30 0H46'}],
  [{d: 'M-44 -72H44V72H-44Z'}, {d: 'M-44 -40Q0 8 44 -40'}, {d: 'M14 -16A14 14 0 1 1 -14 -16A14 14 0 1 1 14 -16'}, {d: 'M-28 54q14 -12 28 0t28 0'}],
  [...flo(5, 58, 46), {d: 'M12 0A12 12 0 1 1 -12 0A12 12 0 1 1 12 0'}, ...ring(5).map((i) => ({d: 'M0 -16V-34', r: i * 72 + 0}))],
  [{d: 'M0 -78V-58M-26 -58H26V-46H-26Z'}, {d: 'M-26 -46C-82 -30 -82 30 -26 44H26C82 30 82 -30 26 -46'}, {d: 'M0 -46V44M-16 -46C-42 -20 -42 20 -16 44M16 -46C42 -20 42 20 16 44'}, {d: 'M-26 44V54H26V44M-14 54V84M0 54V90M14 54V84'}],
  [{d: 'M-88 4C-50 -50 20 -50 54 0C20 48 -50 48 -88 4Z'}, {d: 'M54 0L92 -38C84 -12 84 12 92 38Z'}, {d: 'M-52 -28Q-36 2 -52 32M-22 -14q14 14 0 28M4 -14q14 14 0 28'}, {d: 'M-62 -6A5 5 0 1 1 -63 -6'}],
  [{d: 'M-56 -20L0 -76L56 -20L0 36Z'}, {d: 'M-28 -48L28 8M-42 -34L14 22M-14 -62L42 -6M28 -48L-28 8M42 -34L-14 22M14 -62L-42 -6'}, {d: 'M0 36V52M-14 52H14V62H-14ZM-9 62V94M0 62V98M9 62V94'}],
  [{d: 'M0 74C-66 74 -80 18 -66 -14C-50 -42 -20 -42 0 -28C20 -42 50 -42 66 -14C80 18 66 74 0 74Z'}, {d: 'M0 -28C0 -48 6 -60 16 -70M12 -50C32 -78 62 -72 68 -56C50 -42 28 -40 12 -50Z'}, {d: 'M-44 4Q-50 24 -40 42'}],
  [{d: CLOUD}, {d: SWIRL}, {d: 'M-70 42H30M-20 58H70'}],
  [{d: 'M0 62L-84 -14A112 112 0 0 1 84 -14Z'}, {d: 'M0 62L-50 -40M0 62L-18 -51M0 62L18 -51M0 62L50 -40'}, {d: 'M-62 6A84 84 0 0 1 62 6'}, {d: 'M0 62V84'}],
  [{d: 'M-38 -70H38M-30 -70C-26 -40 -66 -20 -62 24C-58 66 -30 74 0 74S58 66 62 24C66 -20 26 -40 30 -70'}, {d: 'M-56 6q14 -16 28 0t28 0t28 0t28 0'}, {d: 'M-54 36H54'}],
  [{d: dia(78)}, {d: dia(56)}, ...flo(4, 44, 30)],
  [{d: 'M-20 -78H20L26 -60H-26ZM-26 -60H26V-40H-26ZM-26 -40H26V-20H-26ZM-26 -20H26V0H-26ZM-26 0H26V20H-26Z'}, {d: 'M0 20V46C0 60 18 60 18 76'}, {d: 'M18 76l-14 12M18 76l16 10M18 76v20'}],
  [{d: 'M-70 -16H70C64 34 36 58 0 58S-64 34 -70 -16ZM-28 58L-34 74H34L28 58'}, {d: 'M-48 -16C-44 -44 -16 -44 -12 -16M-20 -32C-10 -60 26 -56 24 -18M20 -30C32 -46 52 -38 48 -16'}, {d: 'M-40 14q20 14 40 0t40 0'}],
  [{d: 'M0 -80C22 -50 60 -48 60 -12C60 30 26 40 0 74C-26 40 -60 30 -60 -12C-60 -48 -22 -50 0 -80Z'}, {d: 'M0 -50C14 -30 36 -28 36 -6C36 18 14 26 0 46C-14 26 -36 18 -36 -6C-36 -28 -14 -30 0 -50Z'}, {d: 'M0 74V96'}]];
export const X0800AuspiciousIcons: React.FC = () => { const t = useT(), C = 300; return (<AbsoluteFill style={{background: '#9c0f1a'}}><Svg><defs><LG id="g" s={['#fff0b4', '#e3aa44', '#ffe08a', '#b97a22']} a={40} u v={[0, 0, 1920, 1080]} /><LG id="bg" s={['#b5141f', '#8c0c17', '#a8121d']} a={35} /></defs><rect width={W} height={H} fill="url(#bg)" />
  {ring(5).flatMap((j) => ring(8).map((i) => { const x = i * C - (j % 2) * C / 2 + 60, y = j * 262 + 16, n = (i * 4 + j * 7) % 15, d = (x + y * 0.7) / 2700, u = (((t - d) % 1) + 1) % 1, k = hold(u, 0.02, 0.36, 0.7, 0.98), fl = Math.exp(-(((u - 0.42) / 0.05) ** 2)); return <g key={`${i}${j}`} transform={`translate(${x} ${y})`}>
    <g fill="none" stroke="url(#g)" strokeLinecap="round" strokeLinejoin="round"><path d="M0 -130C26 -118 60 -124 84 -96C118 -84 118 -48 128 0C118 48 118 84 84 96C60 124 26 118 0 130C-26 118 -60 124 -84 96C-118 84 -118 48 -128 0C-118 -48 -118 -84 -84 -96C-60 -124 -26 -118 0 -130Z" strokeWidth={3.5} opacity={0.5} fill="#7c0913" fillOpacity={0.5} />
      <g transform={`scale(${(0.9 + 0.06 * fl).toFixed(3)}) rotate(${f1(3 * wave(t, 2, n * 0.13))})`} strokeWidth={6.5}>{IC[n].map((p, z) => { const q = Math.min(1, Math.max(0, k * (1 + 0.16 * (IC[n].length - 1)) - 0.16 * z)); return q > 0.003 && <path key={z} d={p.d} pathLength={100} strokeDasharray={`${(q * 101).toFixed(1)} 210`} transform={p.r ? `rotate(${p.r})` : undefined} />; })}</g></g>
    <g transform={`translate(${C / 2} 0)`}><path d={dia(13)} fill="url(#g)" transform={`rotate(${f1(90 * t)})`} /></g>{fl > 0.03 && [[-70, -62], [76, 48], [58, -76]].map(([a, b], z) => <path key={z} d="M0 -24Q0 0 24 0Q0 0 0 24Q0 0 -24 0Q0 0 0 -24Z" transform={`translate(${a} ${b}) scale(${f1(fl * (1 - z * 0.2))})`} fill="#fffbe0" />)}</g>; }))}
  </Svg><Grain o={0.08} /><Vig o={0.3} c="40,0,6" /></AbsoluteFill>); };
