import React from 'react';
import {AbsoluteFill} from 'remotion';
import {pulse, TAU, useT, W, wave} from '../lib';
import {mod, rnd, arr, F, Shuttle, rally, Svg, netFront} from './bm';

export const P0524CatWatchingRally: React.FC = () => {
  const t = useT(), n = 4, s = rally(t, n, 260, 1660, 400, 210), lk = (s.x - 960) / 700, ly = (s.y - 560) / 400, K = '#2b1a14', bl = pulse(mod(t * 2), 0.62, 0.02), er = pulse(mod(t * n), 0.9, 0.06);
  return (
    <AbsoluteFill><Svg bg="#a5dd8f">
      <rect width={W} height={620} fill="#bfe9f5" /><path d="M0 560C300 500 600 540 960 520C1320 500 1600 540 1920 510V700H0Z" fill="#7fc76f" /><g stroke={K} strokeWidth={6}>{arr(16, (i) => <path key={i} d={`M${i * 124 - 20} 620V350L${i * 124 + 32} 310L${i * 124 + 84} 350V620Z`} fill="#fff6e0" />)}<path d="M-20 410H1940V446H-20Z" fill="#fff6e0" /></g><path d="M0 610H1920V1080H0Z" fill="#8fd078" />{arr(20, (i) => { const q = rnd(i + 3), x = q() * W, y = 650 + q() * 400; return <path key={i} d={`M${x} ${y}l8 -26l8 26M${x + 14} ${y}l10 -18l6 18`} stroke="#5fa54f" strokeWidth={6} fill="none" strokeLinecap="round" />; })}
      <g transform="translate(960 1000)">
        <path d={`M170 -60C330 -40 380 -160 ${F(330 + 60 * wave(t, 4))} ${F(-260 + 20 * wave(t, 4, 0.25))}`} stroke={K} strokeWidth={66} fill="none" strokeLinecap="round" /><path d={`M170 -60C330 -40 380 -160 ${F(330 + 60 * wave(t, 4))} ${F(-260 + 20 * wave(t, 4, 0.25))}`} stroke="#f2953c" strokeWidth={50} fill="none" strokeLinecap="round" /><path d={`M${F(345 + 50 * wave(t, 4))} ${F(-205 + 16 * wave(t, 4, 0.25))}L${F(330 + 60 * wave(t, 4))} ${F(-260 + 20 * wave(t, 4, 0.25))}`} stroke="#fff3df" strokeWidth={50} strokeLinecap="round" />
        <path d="M-190 60C-220 -140 -130 -300 0 -300C130 -300 220 -140 190 60Z" fill="#f2953c" stroke={K} strokeWidth={9} /><path d="M-90 60C-110 -80 -60 -190 0 -190C60 -190 110 -80 90 60Z" fill="#fff3df" /><path d="M-176 -60l54 12M-182 0l50 4M176 -60l-54 12M182 0l-50 4" stroke="#c9661c" strokeWidth={15} strokeLinecap="round" /><ellipse cx={-84} cy={50} rx={62} ry={36} fill="#fff3df" stroke={K} strokeWidth={9} /><ellipse cx={84} cy={50} rx={62} ry={36} fill="#fff3df" stroke={K} strokeWidth={9} />
        <g transform={`translate(${F(lk * 74)} ${F(-330 + ly * 26)}) rotate(${F(lk * 15)})`}>
          <path d={`M-170 -90L${-188 - 6 * er} ${-236 - 14 * er}L-62 -170ZM170 -90L${188 + 6 * er} ${-236 - 14 * er}L62 -170Z`} fill="#f2953c" stroke={K} strokeWidth={9} strokeLinejoin="round" /><path d="M-158 -126L-168 -200L-104 -162ZM158 -126L168 -200L104 -162Z" fill="#ffc2b5" /><path d="M0 -190C130 -190 206 -110 206 -14C206 92 120 140 0 140C-120 140 -206 92 -206 -14C-206 -110 -130 -190 0 -190Z" fill="#f2953c" stroke={K} strokeWidth={9} /><path d="M-34 -186L-20 -116M0 -190V-106M34 -186L20 -116M-204 -10l58 6M-196 36l54 -4M204 -10l-58 6M196 36l-54 -4" stroke="#c9661c" strokeWidth={17} strokeLinecap="round" />
          <ellipse cx={0} cy={70} rx={92} ry={60} fill="#fff3df" />{[-1, 1].map((d) => <g key={d}><ellipse cx={d * 84} cy={-16} rx={54} ry={58 * (1 - bl) + 3} fill="#fff" stroke={K} strokeWidth={8} /><ellipse cx={d * 84 + lk * 24} cy={-16 + ly * 22} rx={27} ry={36 * (1 - bl) + 1} fill={K} /><circle cx={d * 84 + lk * 24 - 8} cy={-30 + ly * 22} r={9 * (1 - bl)} fill="#fff" /></g>)}<path d="M-16 38H16L0 56Z" fill="#e8707f" stroke={K} strokeWidth={5} strokeLinejoin="round" /><path d="M0 56V72M0 72Q-20 96 -44 80M0 72Q20 96 44 80" stroke={K} strokeWidth={7} fill="none" strokeLinecap="round" /><path d="M-110 56L-216 40M-110 72L-212 84M110 56L216 40M110 72L212 84" stroke={K} strokeWidth={5} strokeLinecap="round" />
        </g></g>
      <path d={netFront(40, 1880, 742, 200, t, 7, 50, 7, 14).mesh} stroke={K} strokeWidth={3.5} fill="none" opacity={0.55} /><path d={netFront(40, 1880, 742, 200, t, 7, 50, 7, 14).tape} fill="#fff" stroke={K} strokeWidth={7} /><path d="M36 720V1080M1884 720V1080" stroke={K} strokeWidth={36} /><path d="M36 724V1080M1884 724V1080" stroke="#3f8fd0" strokeWidth={20} />
      <Shuttle x={s.x} y={s.y} s={1.9} rot={s.rot} tilt={0.3} spin={TAU * t * 2} line={3} pal={{ln: K, th: K, v2: '#dfe6ee', band: '#e8453c'}} />
    </Svg></AbsoluteFill>
  );
};
