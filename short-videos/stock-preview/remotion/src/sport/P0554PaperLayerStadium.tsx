import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, useT, W, wave} from '../lib';
import {mix, arr, F, Shuttle, rally, Grain, Svg, RG, netFront} from './bm';

export const P0554PaperLayerStadium: React.FC = () => {
  const t = useT(), N = 8, C = ['#101c44', '#1c2c66', '#2f3f86', '#6a4a86', '#b5556f', '#ee6f62', '#ff9378', '#ffc2a5'];
  const ring = (k: number) => { const R = 250 + k * 92, n = 44 + k * 4, am = 11 + k * 2; return `M-200 -200H2120V1280H-200Z` + 'M' + arr(n * 2, (i) => { const a = -(i / (n * 2)) * TAU + (k % 2 ? 1 : -1) * t * (TAU / n) * 2, r = R + (i % 2 ? am : -am); return `${F(960 + Math.cos(a) * r * 1.32)} ${F(560 + Math.sin(a) * r * 0.82)}`; }).join('L') + 'Z'; };
  return (
    <AbsoluteFill><Svg bg="#ffe9d5">
      <defs><RG id="g" s={[[0, '#fffbe8'], [0.6, '#ffdca8'], [1, '#ffb07a']]} /></defs><rect width={W} height={H} fill="url(#g)" /><ellipse cx={960} cy={560} rx={360} ry={230} fill="#fff8e0" opacity={0.6 + 0.3 * wave(t, 2)} />
      <g transform="translate(960 575)"><path d="M-190 -84H190L268 104H-268Z" fill="#2a1a30" opacity={0.25} transform="translate(0 12)" /><path d="M-190 -84H190L268 104H-268Z" fill="#3f9f8a" /><path d="M-168 -76H168L238 94H-238ZM-150 -76L-206 94M150 -76L206 94M0 -76V-40M0 34V94M-184 -40H184M-212 34H212" stroke="#fff" strokeWidth={5} fill="none" /><path d={netFront(-214, 214, -62, 52, t, 3, 36, 5, 4).mesh} stroke="#fff" strokeWidth={1.6} opacity={0.75} fill="none" /><path d={netFront(-214, 214, -62, 52, t, 3, 36, 5, 4).tape} fill="#fff" /><path d="M-214 -66V12M214 -66V12" stroke="#ffc93c" strokeWidth={8} /></g>
      {(() => { const r = rally(t, 6, 800, 1120, 560, 150); return <Shuttle x={r.x} y={r.y} s={0.8} rot={r.rot} spin={TAU * t} pal={{v2: '#e8d5d8', band: '#ee6f62'}} />; })()}
      {arr(N, (i) => { const k = i, c = C[N - 1 - i]; return <g key={k}><path d={ring(k)} fillRule="evenodd" fill="#1a0f26" opacity={0.3} transform={`translate(${5 + k} ${14 + k * 2})`} /><path d={ring(k)} fillRule="evenodd" fill={c} />{arr(36 + k * 4, (j) => { const a = (j / (36 + k * 4)) * TAU - (k % 2 ? 1 : -1) * t * (TAU / (36 + k * 4)), R = 250 + k * 92 + 50; return <ellipse key={j} cx={960 + Math.cos(a) * R * 1.32} cy={560 + Math.sin(a) * R * 0.82} rx={11} ry={8} fill={mix(c, '#ffffff', 0.35)} opacity={0.55} />; })}</g>; })}
    </Svg><Grain a={0.1} k={0.5} fib={700} /></AbsoluteFill>
  );
};
