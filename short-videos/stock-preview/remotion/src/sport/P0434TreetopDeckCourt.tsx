import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, useT, W, wave} from '../lib';
import {mod, rnd, arr, F, Shuttle, Grain, Svg, netFront} from './bm';

const SH = undefined;
const leaf = (x: number, y: number, s: number, r: number, c: string, k: number) => <g key={k} transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}><path d="M0 0C30 -60 110 -90 190 -60C170 20 90 50 0 0Z" fill="#04261a" opacity={0.28} transform={`rotate(${-r}) translate(4 13) rotate(${r})`} /><path d="M0 0C30 -60 110 -90 190 -60C170 20 90 50 0 0Z" fill={c} /><path d="M6 -2C60 -34 120 -50 180 -56M60 -30L74 -62M60 -28L92 -8M110 -46L124 -72M110 -45L140 -22" stroke="#fff" strokeWidth={3} opacity={0.16} fill="none" /></g>;
export const P0434TreetopDeckCourt: React.FC = () => {
  const t = useT(), L = (n: number, s: number, cs: string[], y: number, sc: number, p: number) => arr(n, (i) => { const q = rnd(i + s), a = q() * 360; return leaf(q() * W, y + (q() - 0.5) * 110, sc * (0.7 + q() * 0.7), a + 4 * wave(t, 1, q() + p), cs[i % cs.length], i); });
  const trunk = (x: number, w: number, c: string) => <path d={`M${x - w} 1100C${x - w * 0.8} 700 ${x - w * 0.9} 400 ${x - w * 0.6} -20H${x + w * 0.6}C${x + w * 0.9} 400 ${x + w * 0.8} 700 ${x + w} 1100Z`} fill={c} />;
  const bx = -260 + mod(t) * 2500, by = 300 + 30 * wave(t, 2), f = 26 * wave(t, 7);
  return (
    <AbsoluteFill><Svg bg="#cdeecb">
      <rect width={W} height={H} fill="#d9f2cf" /><circle cx={1180} cy={330} r={170} fill="#fbf6cf" />
      <g fill="#a9d9b0">{trunk(380, 46, '#a9d9b0')}{trunk(960, 40, '#a9d9b0')}{trunk(1580, 50, '#a9d9b0')}</g>{L(20, 300, ['#a9d9b0', '#98cfa4'], 60, 1.2, 0)}
      {arr(2, (i) => <path key={i} d={`M${-200 + 60 * wave(t, 1, i / 2)} ${560 + i * 150}C400 ${500 + i * 150} 900 ${620 + i * 150} 2200 ${540 + i * 150}V${690 + i * 150}C1300 ${760 + i * 150} 600 ${640 + i * 150} -200 ${720 + i * 150}Z`} fill="#fff" opacity={0.45} />)}
      <g style={{filter: SH}}>{trunk(210, 62, '#5fae86')}{trunk(1760, 70, '#5fae86')}</g>
      <g transform={`translate(${F(bx)} ${F(by)})`}><path d={`M-10 0C-30 ${F(-40 - f * 2)} -70 ${F(-60 - f * 3)} -110 ${F(-50 - f * 3)}C-90 -20 -60 10 -20 14Z`} fill="#13382c" /><path d="M-150 14C-90 -10 -20 -14 30 0C60 -16 84 -10 96 4C80 20 40 26 0 24C-60 30 -110 28 -150 14Z" fill="#1d4f3d" /><path d="M84 -8C120 -18 158 2 168 24C140 14 112 14 90 12Z" fill="#f2a33c" /><path d="M78 -12C90 -34 128 -32 136 -14C116 -16 98 -14 84 -8Z" fill="#e5602f" /><circle cx={74} cy={-3} r={4.5} fill="#fff" /><path d="M-150 14L-196 4L-190 22L-200 34L-146 24Z" fill="#fff" /></g>
      <g style={{filter: SH}}><path d="M330 700L1590 700L1760 850H160Z" fill="#c98a4b" />{arr(13, (i) => <path key={i} d={`M${330 + i * 105} 700L${160 + i * 133.3} 850`} stroke="#a5682f" strokeWidth={4} />)}<path d="M160 850H1760V884H160Z" fill="#9a5c28" /></g>
      <path d="M420 714H1500L1632 834H288ZM470 714L350 834M1450 714L1570 834M960 714V738M960 796V834M392 738H1526M320 796H1600" stroke="#fff8e0" strokeWidth={6} fill="none" />
      <g style={{filter: SH}}><path d={netFront(350, 1570, 590, 130, t, 8, 64, 7, 10).tape} fill="#fff8e0" /><path d="M350 580V776M1570 580V776" stroke="#7a4a22" strokeWidth={18} strokeLinecap="round" /></g><path d={netFront(350, 1570, 590, 130, t, 8, 64, 7, 10).mesh} stroke="#1d4f3d" strokeWidth={2} opacity={0.7} fill="none" />
      <g style={{filter: SH}}>{trunk(60, 84, '#2f7a5a')}{trunk(1880, 90, '#2f7a5a')}<path d="M110 870C300 980 420 960 560 884M1810 870C1620 980 1500 960 1360 884" stroke="#7a4a22" strokeWidth={12} fill="none" /></g>
      <g style={{filter: SH}}>{L(12, 500, ['#2f8f5f', '#3fa56c'], 20, 1.5, 0.3)}</g><g style={{filter: SH}}>{L(16, 700, ['#1f6a48', '#2a7d55'], 1150, 1.5, 0.6)}</g><g style={{filter: SH}}>{L(10, 900, ['#0f4a33', '#15573d'], 1230, 1.8, 0.1)}</g>
      <Shuttle x={1250} y={800} s={1.5} rot={155} tilt={0.3} spin={0.2} pal={{v: '#fffdf0', v2: '#cfe0c0', ln: '#8fae8a', band: '#e5602f'}} />
    </Svg><Grain a={0.09} k={0.5} fib={300} /></AbsoluteFill>
  );
};
