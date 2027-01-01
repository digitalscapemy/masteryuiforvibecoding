import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, useT, W, wave} from '../lib';
import {mod, rnd, arr, F, Shuttle, rally, Svg, LG, netFront} from './bm';

const Fish: React.FC<{x: number; y: number; s: number; d: number; c: string; c2: string; p: number; t: number}> = ({x, y, s, d, c, c2, p, t}) => { const w = wave(t, 8, p) * 12; return <g transform={`translate(${F(x)} ${F(y)}) scale(${s * d} ${s})`}><path d={`M-40 0L${-82} ${F(-30 + w)}Q-66 ${F(w * 0.5)} ${-82} ${F(30 + w)}Z`} fill={c2} /><path d="M-10 -34Q10 -62 34 -44L20 -26Z" fill={c2} /><path d="M58 0C40 -38 -10 -44 -46 0C-10 44 40 38 58 0Z" fill={c} /><path d="M12 -36Q0 0 12 36L28 33Q16 0 28 -33Z" fill="#fff" opacity={0.85} /><path d={`M4 6Q-16 ${F(20 + w)} -8 ${F(30 + w)}Q8 24 12 10Z`} fill={c2} /><circle cx={38} cy={-8} r={9} fill="#fff" /><circle cx={40} cy={-8} r={5} fill="#16324a" /></g>; };
export const P0435ReefFishCourt: React.FC = () => {
  const t = useT(), r = rally(t, 4, 560, 1360, 690, 300);
  const weed = (x: number, h: number, c: string, p: number) => <path d={`M${x - 12} 1000C${F(x - 30 + 20 * wave(t, 1, p))} ${1000 - h * 0.4} ${F(x + 30 + 30 * wave(t, 1, p - 0.1))} ${1000 - h * 0.7} ${F(x + 44 * wave(t, 1, p - 0.2))} ${1000 - h}C${F(x + 50 + 30 * wave(t, 1, p - 0.1))} ${1000 - h * 0.7} ${F(x - 4 + 20 * wave(t, 1, p))} ${1000 - h * 0.4} ${x + 14} 1000Z`} fill={c} />;
  const coral = (x: number, s: number, c: string) => <g transform={`translate(${x} 1000) scale(${s})`} stroke={c} strokeWidth={26} strokeLinecap="round" fill="none"><path d="M0 0V-130M0 -40C-50 -50 -60 -80 -60 -130M0 -60C50 -70 60 -100 64 -150M-60 -90C-90 -96 -96 -116 -98 -140M62 -110C88 -116 96 -130 100 -156" /></g>;
  return (
    <AbsoluteFill><Svg>
      <defs><LG id="s" s={[[0, '#8ff0e6'], [0.45, '#2bb0c4'], [1, '#0f5f8a']]} /><LG id="r" s={[[0, '#fff', 0.45], [1, '#fff', 0]]} /><LG id="sd" s={[[0, '#ffe6b0'], [1, '#e0a96a']]} /></defs>
      <rect width={W} height={H} fill="url(#s)" />{arr(7, (i) => <path key={i} d={`M${120 + i * 280 + 30 * wave(t, 1, i / 7)} -20L${-120 + i * 290 + 90 * wave(t, 1, i / 7)} 900H${60 + i * 300 + 90 * wave(t, 1, i / 7)}L${210 + i * 280 + 30 * wave(t, 1, i / 7)} -20Z`} fill="url(#r)" opacity={0.5 + 0.3 * wave(t, 1, i * 0.37)} />)}
      <path d="M0 700C200 560 380 640 520 720C700 620 800 690 940 740C1100 650 1300 600 1460 720C1620 620 1780 640 1920 560V1080H0Z" fill="#1a7f9e" opacity={0.7} />
      {arr(4, (k) => arr(9 - k, (i) => <Fish key={`${k}${i}`} x={960 + (i - (8 - k) / 2) * 190 + 16 * wave(t, 1, i / 9 + k / 4)} y={330 + k * 74 - 110 + 12 * wave(t, 2, i / 7)} s={0.5 + k * 0.08} d={r.x > 960 + (i - (8 - k) / 2) * 190 ? 1 : -1} c={['#ff8a5c', '#ffd34d', '#ff6f91', '#8a7bf0', '#3fe0b0'][(i * 2 + k) % 5]} c2={['#e0562f', '#f0a020', '#d43f6a', '#5f4fd0', '#1fae86'][(i * 2 + k) % 5]} p={i / 9} t={t} />))}
      <path d="M0 860C400 830 1500 826 1920 858V1080H0Z" fill="url(#sd)" /><path d="M500 872H1420L1600 1000H320ZM560 872L400 1000M1360 872L1520 1000M960 872V896M960 952V1000M464 896H1456M382 952H1536" stroke="#fff" strokeWidth={8} fill="none" strokeLinejoin="round" />
      <path d={netFront(420, 1500, 716, 130, t, 16, 50, 7, 14).mesh} stroke="#e9ffff" strokeWidth={2} opacity={0.75} fill="none" /><path d={netFront(420, 1500, 716, 130, t, 16, 50, 7, 14).tape} fill="#fff" /><path d="M420 700C410 780 426 850 420 930M1500 700C1510 780 1494 850 1500 930" stroke="#ff8a5c" strokeWidth={22} strokeLinecap="round" />
      {arr(11, (i) => { const q = rnd(i + 30); return <path key={i} d={`M${F(200 + q() * 1500 + 30 * wave(t, 1, q()))} ${F(880 + q() * 170)}q${F(40 + q() * 40)} -14 ${F(90 + q() * 60)} 0q-50 14 -${F(90)} 0`} fill="#fff" opacity={0.28 + 0.16 * wave(t, 1, q())} />; })}
      <Shuttle x={r.x} y={r.y} s={1.35} rot={r.rot} spin={TAU * t} pal={{v2: '#bfe9ee', band: '#ff6f91'}} />{arr(8, (i) => { const u = mod(t * 3 + i / 8); return <circle key={i} cx={r.x - 40 + (i % 4) * 22} cy={r.y - 30 - u * 130} r={4 + (i % 3) * 3} fill="none" stroke="#fff" strokeWidth={3} opacity={(1 - u) * Math.min(1, u * 6)} />; })}
      {weed(120, 380, '#1fae86', 0)}{weed(190, 260, '#2fd0a0', 0.2)}{weed(1790, 360, '#1fae86', 0.5)}{weed(1710, 240, '#2fd0a0', 0.7)}{coral(290, 1, '#ff6f91')}{coral(1620, 1.15, '#ff8a5c')}{coral(60, 1.4, '#8a7bf0')}{coral(1880, 1.3, '#d43f6a')}<path d="M0 1000C300 970 1600 966 1920 1000V1080H0Z" fill="#c98f54" />
      {arr(18, (i) => { const q = rnd(i + 80), u = mod(q() + t * (1 + (i % 2))); return <circle key={i} cx={(i % 2 ? 90 : 1770) + q() * 90 + 16 * wave(t, 2, q())} cy={960 - u * 1000} r={5 + q() * 13} fill="#fff" fillOpacity={0.15} stroke="#fff" strokeWidth={3} opacity={Math.sin(Math.PI * u)} />; })}
    </Svg></AbsoluteFill>
  );
};
