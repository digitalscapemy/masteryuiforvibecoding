import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, useT, W, wave} from '../lib';
import {mod, ss, rnd, arr, F, Grain, Svg, LG, RG, netFront} from './bm';

const BD = (() => { const q = rnd(6); return arr(22, () => ({rx: 320 + q() * 420, ry: 60 + q() * 130, cy: 300 + q() * 210, p: q(), s: 0.55 + q() * 0.75, f: 12 + Math.floor(q() * 8), a: (q() - 0.5) * 0.3, d: 1})); })();
export const P0410SwallowsInRafters: React.FC = () => {
  const t = useT(), K = '#1a0d1f';
  const bird = (b: (typeof BD)[0], i: number) => { const a = TAU * (t * b.d + b.p), x0 = Math.cos(a) * b.rx, y0 = Math.sin(a) * b.ry, x = 960 + x0 * Math.cos(b.a) - y0 * Math.sin(b.a), y = b.cy + x0 * Math.sin(b.a) + y0 * Math.cos(b.a), dir = -Math.sin(a) > 0 ? 1 : -1, sc = b.s * (1 + 0.35 * Math.sin(a)), gl = ss(0.2, 0.6, 0.5 + 0.5 * wave(t, 3, b.p)), f = wave(t, b.f, b.p) * 22 * gl - 8; return <g key={i} transform={`translate(${F(x)} ${F(y)}) scale(${F(sc * dir * Math.max(0.3, Math.abs(Math.sin(a))) * 100) / 100} ${sc.toFixed(2)}) rotate(${F(Math.cos(a) * 14 * dir)})`}><path d={`M34 0C20 -8 4 -8 -8 -4L-46 -14L-22 -1L-48 10L-8 5C6 8 22 7 34 0Z`} /><path d={`M12 -3C4 ${F(-20 + f)} -14 ${F(-40 + f * 1.6)} -42 ${F(-52 + f * 2)}C-24 ${F(-26 + f)} -18 -8 -10 1Z`} /><path d={`M14 2C8 ${F(-10 + f)} 2 ${F(-30 + f * 1.5)} -10 ${F(-44 + f * 2)}C-8 ${F(-22 + f)} -8 -4 -4 3Z`} /></g>; };
  const truss = (y: number, s: number, o: number, c: string) => <g stroke={c} opacity={o} fill="none" strokeWidth={15 * s}><path d={`M${960 - 1150 * s} ${y}H${960 + 1150 * s}M${960 - 1150 * s} ${y}L960 ${y - 330 * s}L${960 + 1150 * s} ${y}`} /><path strokeWidth={8 * s} d={arr(12, (i) => { const u = (i + 0.5) / 12, x = 960 + (u - 0.5) * 2300 * s, h = (1 - Math.abs(u - 0.5) * 2) * 330 * s, v = (i + 1) / 12, x2 = 960 + (v - 0.5) * 2300 * s; return `M${F(x)} ${y}V${F(y - h)}M${F(x)} ${F(y - h)}L${F(x2)} ${y}`; }).join('')} /></g>;
  return (
    <AbsoluteFill><Svg>
      <defs><LG id="s" s={[[0, '#5a2a6b'], [0.35, '#c44a5e'], [0.68, '#ff9a4a'], [1, '#ffd58a']]} /><LG id="r" s={[[0, '#ffe7b0', 0.5], [1, '#ffb56b', 0]]} /><RG id="g" s={[[0, '#fff3cf', 1], [0.15, '#ffe09a', 0.9], [1, '#ffb24d', 0]]} /></defs>
      <rect width={W} height={H} fill="#2c1430" />
      <path d="M330 860V420C330 150 620 60 960 60C1300 60 1590 150 1590 420V860Z" fill="url(#s)" /><circle cx={1180} cy={640} r={330} fill="url(#g)" />
      <path d="M330 760C520 720 640 742 800 730C1000 716 1200 748 1590 718V860H330Z" fill="#8a3550" opacity={0.75} />
      <g fill={K}>{BD.filter((_, i) => i % 2).map(bird)}</g>
      <path d={arr(7, (i) => `M${510 + i * 150} 60V860`).join('') + 'M330 340H1590M330 560H1590'} stroke={K} strokeWidth={12} />
      <path d="M330 860V420C330 150 620 60 960 60C1300 60 1590 150 1590 420V860" stroke={K} strokeWidth={30} fill="none" />
      {arr(6, (i) => <path key={i} d={`M${470 + i * 190} 100L${120 + i * 150} ${H}H${250 + i * 150}L${600 + i * 190} 100Z`} fill="url(#r)" opacity={0.34 + 0.16 * wave(t, 1, i * 0.21)} />)}
      {truss(290, 0.72, 0.75, '#3b1a3c')}{truss(270, 1, 1, K)}
      <g fill={K}>{BD.filter((_, i) => i % 2 === 0).map((b, i) => bird({...b, s: b.s * 1.3}, i))}</g>
      <path d={`M0 860H${W}V${H}H0Z`} fill={K} /><path d={`M330 860H1590L1800 ${H}H120Z`} fill="#ff9a4a" opacity={0.2} />
      <path d={netFront(500, 1420, 650, 130, t, 5, 52, 7).mesh} stroke={K} strokeWidth={2} fill="none" /><path d={netFront(500, 1420, 650, 130, t, 5, 52, 7).tape} fill={K} /><path d="M500 640V890M1420 640V890" stroke={K} strokeWidth={13} strokeLinecap="round" />
      {arr(46, (i) => { const q = rnd(i + 5), u = mod(q() - t * (1 + (i % 2))), e = Math.min(1, u * 8, (1 - u) * 8); return <circle key={i} cx={260 + q() * 1400 + 30 * wave(t, 1, q())} cy={200 + u * 760} r={1.5 + q() * 2.6} fill="#ffe2ac" opacity={0.75 * e} />; })}
    </Svg><Grain a={0.07} /></AbsoluteFill>
  );
};
