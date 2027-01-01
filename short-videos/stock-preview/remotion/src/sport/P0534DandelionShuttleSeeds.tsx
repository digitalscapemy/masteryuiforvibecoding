import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, useT, W, wave} from '../lib';
import {mod, lerp, clamp, ss, rnd, arr, F, Grain, Svg, LG, RG} from './bm';

export const P0534DandelionShuttleSeeds: React.FC = () => {
  const t = useT(), N = 54, K = '#5f2f2a', X = 700, Y = 430;
  const mini = (x: number, y: number, s: number, r: number, o: number, k: number, c: string) => <g key={k} transform={`translate(${F(x)} ${F(y)}) rotate(${F(r)}) scale(${s.toFixed(2)})`} opacity={o}><path d="M0 0V-34" stroke={c} strokeWidth={3} /><path d={arr(7, (i) => `M0 -34L${(i - 3) * 8.5} ${-74 + Math.abs(i - 3) * 3}`).join('')} stroke={c} strokeWidth={2.4} /><path d="M-25 -66Q-28 -80 -18 -76Q-16 -86 -8 -80Q0 -90 8 -80Q16 -86 18 -76Q28 -80 25 -66" fill={c} opacity={0.5} /><path d="M-14 -50Q0 -44 14 -50" stroke={c} strokeWidth={2} fill="none" /><path d="M-7 -4H7V4A7 8 0 0 1 -7 4Z" fill={c} /></g>;
  return (
    <AbsoluteFill><Svg bg="#ffb98a">
      <defs><LG id="s" s={[[0, '#ffe7c4'], [0.5, '#ffc59a'], [1, '#f08f6a']]} /><RG id="g" s={[[0, '#fffbe8', 0.95], [0.3, '#fff0c9', 0.5], [1, '#fff0c9', 0]]} /></defs><rect width={W} height={H} fill="url(#s)" /><circle cx={1240} cy={600} r={700} fill="url(#g)" /><circle cx={1240} cy={600} r={120} fill="#fffbe8" /><path d="M0 820C300 760 700 820 1000 790C1400 750 1700 800 1920 770V1080H0Z" fill="#e08060" opacity={0.6} /><path d="M0 900C500 850 1100 920 1920 870V1080H0Z" fill="#b5584a" opacity={0.7} />
      {arr(40, (i) => { const q = rnd(i + 3), x = q() * W, h = 90 + q() * 190, w = 22 * wave(t, 1, q() * 0.3 + x / 3000); return <path key={i} d={`M${x - 5} 1090Q${x + w * 0.3} ${1090 - h * 0.6} ${x + w + 14} ${1090 - h}Q${x + w * 0.4 + 8} ${1090 - h * 0.5} ${x + 7} 1090Z`} fill={K} opacity={0.5 + q() * 0.5} />; })}
      <path d={`M640 1090C650 860 ${690 + 10 * wave(t, 1)} 640 ${X + 7 * wave(t, 1)} ${Y}`} stroke={K} strokeWidth={13} fill="none" /><g transform={`translate(${7 * wave(t, 1)} 0)`}>{arr(N, (i) => { const g = i * 2.39996, rr = Math.sqrt((i + 0.5) / N), a = g, r = 46 + rr * 112, x = X + Math.cos(a) * r * 0.5, y = Y + Math.sin(a) * r * 0.5, rot = (Math.atan2(Math.sin(a), Math.cos(a)) * 360) / TAU + 90; const rel = Math.cos(a - 0.35) * 0.5 + 0.5 > 0.45 && i % 2 === 0, st = 0.05 + mod(i * 0.618) * 0.5, k = mod(t - st), fly = rel ? clamp(k / 0.5) : 0, grow = rel ? (k > 0.5 ? ss(0.52, 0.72, k) : 0) : 1; const sc = 0.9 + 0.75 * rr; return <g key={i}>{(!rel || grow > 0) && mini(x, y, sc * grow, rot + 3 * wave(t, 2, i / 9), 0.9, 0, K)}{rel && fly < 1 && mini(x + fly * 1300 + 60 * Math.sin(fly * 7 + i), y - fly * (300 + (i % 7) * 50) + 70 * Math.sin(fly * 5 + i * 2) * fly, sc * (1 + fly * 0.5), lerp(rot, 10 + (i % 5) * 8, ss(0, 0.25, fly)) + 14 * Math.sin(fly * 10 + i) * Math.min(1, fly * 5), 1 - ss(0.75, 1, fly), 1, K)}</g>; })}<circle cx={X} cy={Y} r={27} fill={K} /></g>
      {[[1560, 820, 0.5], [230, 760, 0.6]].map(([x, y, s], j) => <g key={j} opacity={0.65}><path d={`M${x - 20} 1090Q${x - 10} ${(y + 1090) / 2} ${x} ${y}`} stroke={K} strokeWidth={8} fill="none" />{arr(22, (i) => mini(x, y, s * 1.7, i * 16.4 + 2 * wave(t, 2, i / 9), 0.8, i, K))}</g>)}
    </Svg><Grain a={0.07} /></AbsoluteFill>
  );
};
