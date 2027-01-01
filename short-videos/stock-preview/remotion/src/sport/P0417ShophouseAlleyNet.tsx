import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, useT, W, wave} from '../lib';
import {rnd, arr, F, pts, Shuttle, Grain, Svg, netFront} from './bm';

const INK = '#3b2a24';
const wob = (x: number, y: number, k: number) => [x + Math.sin(k * 12.9) * 1.6, y + Math.cos(k * 7.7) * 1.6];
export const P0417ShophouseAlleyNet: React.FC = () => {
  const t = useT(), n = netFront(560, 1360, 640, 130, t, 9, 46, 7, 12);
  const hatch = (x: number, y: number, w: number, h: number, g: number, s: number) => arr(Math.floor((w + h) / g), (i) => { const a = i * g, x0 = Math.min(a, w), y0 = Math.max(0, a - w), x1 = Math.max(0, a - h), y1 = Math.min(a, h), p = wob(x + x0, y + y0, i + s), q = wob(x + x1, y + y1, i + s + 3); return `M${F(p[0])} ${F(p[1])}L${F(q[0])} ${F(q[1])}`; }).join('');
  const side = (d: number) => { const X = (u: number) => (d < 0 ? u : W - u); const P = (q: number[][]) => pts(q.map(([a, b]) => [X(a), b]));
    return <g>
      <path d={P([[-20, -20], [470, 130], [470, 850], [-20, 1100]])} fill={d < 0 ? '#ead9bd' : '#e3cdb0'} stroke={INK} strokeWidth={4} />
      <path d={P([[-20, 470], [520, 500], [520, 540], [-20, 560]])} fill="#c0553f" stroke={INK} strokeWidth={4} /><path d={arr(20, (i) => `M${X(i * 27)} ${470 + i * 1.5}L${X(i * 27)} ${558 - i}`).join('')} stroke={INK} strokeWidth={2.5} />
      {[[40, 120, 130, 250], [210, 165, 110, 222], [360, 205, 84, 196]].map(([x, y, w, h], i) => <g key={i}><path d={P([[x, y], [x + w, y + w * 0.28], [x + w, y + h], [x, y + h + 6]])} fill={d < 0 ? '#4f8a86' : '#7b9a5a'} stroke={INK} strokeWidth={4} /><path d={arr(9, (j) => `M${X(x + 6)} ${y + 24 + (j * (h - 30)) / 9}L${X(x + w - 6)} ${y + w * 0.28 + 12 + (j * (h - w * 0.28 - 16)) / 9}`).join('')} stroke={INK} strokeWidth={2.5} /><path d={`M${X(x + w / 2)} ${y + w * 0.14}V${y + h}`} stroke={INK} strokeWidth={4} /></g>)}
      {[[30, 620, 180, 380], [270, 612, 150, 282]].map(([x, y, w, h], i) => <g key={i}><path d={P([[x, y], [x + w, y - 8], [x + w, y + h - w * 0.3], [x, y + h]])} fill={i ? '#8b4a35' : '#a8623f'} stroke={INK} strokeWidth={4} /><path d={arr(7, (j) => `M${X(x + ((j + 0.5) * w) / 7)} ${y}V${y + h - ((j + 0.5) / 7) * w * 0.3}`).join('')} stroke={INK} strokeWidth={2.5} /></g>)}
      <path d={d < 0 ? hatch(0, 560, 200, 60, 9, 1) + hatch(330, 250, 140, 600, 15, 5) : hatch(W - 470, 200, 150, 650, 11, 2) + hatch(W - 200, 560, 200, 60, 8, 9)} stroke={INK} strokeWidth={1.8} opacity={0.5} />
    </g>; };
  const cloth = (x: number, y: number, w: number, h: number, c: string, p: number) => <g><path d={`M${x} ${y}H${x + w}C${F(x + w + 10 * wave(t, 2, p))} ${y + h * 0.5} ${F(x + w + 16 * wave(t, 2, p - 0.1))} ${y + h * 0.7} ${F(x + w + 14 * wave(t, 2, p - 0.2))} ${y + h}Q${x + w / 2 + 12 * wave(t, 2, p - 0.2)} ${y + h + 12} ${F(x + 14 * wave(t, 2, p - 0.2))} ${y + h}C${F(x + 16 * wave(t, 2, p - 0.1))} ${y + h * 0.7} ${F(x + 10 * wave(t, 2, p))} ${y + h * 0.5} ${x} ${y}Z`} fill={c} stroke={INK} strokeWidth={4} strokeLinejoin="round" /><path d={`M${x + w * 0.3} ${y + 8}q${6 * wave(t, 2, p)} ${h * 0.4} 0 ${h * 0.7}M${x + w * 0.68} ${y + 8}q${6 * wave(t, 2, p)} ${h * 0.5} 0 ${h * 0.8}`} stroke={INK} strokeWidth={2} fill="none" opacity={0.6} /></g>;
  return (
    <AbsoluteFill><Svg bg="#f6ecd9">
      <path d={`M460 130L1460 130V850H460Z`} fill="#f4dfb9" /><circle cx={1060} cy={330} r={92} fill="#d8573f" opacity={0.9} />
      <path d="M470 850V600L560 560L640 600V520L740 470L830 520V620L930 580L1010 620V540L1120 500L1220 550V600L1320 560L1450 610V850Z" fill="#dcc29a" stroke={INK} strokeWidth={3} /><path d={hatch(480, 640, 960, 200, 22, 4)} stroke={INK} strokeWidth={1.5} opacity={0.28} />
      <path d="M470 850H1450L1960 1100H-40Z" fill="#d9c3a0" stroke={INK} strokeWidth={4} /><path d="M600 850L330 1100M1320 850L1590 1100M960 850V1100M380 905H1545M170 1010H1760" stroke="#fffaf0" strokeWidth={11} /><path d={arr(40, (i) => { const q = rnd(i + 3), x = 200 + q() * 1500, y = 870 + q() * 200; return `M${F(x)} ${F(y)}h${F(20 + q() * 40)}`; }).join('')} stroke={INK} strokeWidth={2} opacity={0.4} />
      {side(-1)}{side(1)}
      <path d="M455 250Q960 330 1465 250M455 400Q960 470 1465 400" stroke={INK} strokeWidth={4} fill="none" />
      {cloth(600, 276, 110, 120, '#c0553f', 0)}{cloth(740, 288, 86, 150, '#f6ecd9', 0.15)}{cloth(1130, 284, 130, 110, '#4f8a86', 0.3)}{cloth(560, 418, 90, 100, '#e0a84a', 0.5)}{cloth(1180, 428, 100, 130, '#f6ecd9', 0.6)}
      <path d={n.mesh} stroke={INK} strokeWidth={1.8} fill="none" opacity={0.8} /><path d={n.tape} fill="#fff" stroke={INK} strokeWidth={3.5} /><path d="M470 560L560 644M470 800L560 770M1450 560L1360 644M1450 800L1360 770" stroke={INK} strokeWidth={4} />
      <g transform="translate(1230 920) scale(1.15)"><path d={`M-70 60C-80 10 -50 -20 -6 -14C10 -40 50 -44 62 -14C76 10 60 34 40 36L46 60Z`} fill="#e9a24a" stroke={INK} strokeWidth={4} /><path d="M4 -18L0 -48L22 -34M44 -36L64 -50L64 -18" fill="#e9a24a" stroke={INK} strokeWidth={4} strokeLinejoin="round" /><path d={`M-68 50C-110 50 ${F(-130 + 10 * wave(t, 2))} ${F(10 + 8 * wave(t, 2))} ${F(-108 + 16 * wave(t, 2))} -14`} stroke={INK} strokeWidth={14} fill="none" strokeLinecap="round" /><path d="M22 -4h1M44 -4h1" stroke={INK} strokeWidth={8} strokeLinecap="round" /><path d="M-50 20l20 -8M-54 36l24 -6" stroke={INK} strokeWidth={4} /></g>
      <Shuttle x={790} y={1000} s={1.7} rot={165} tilt={0.3} spin={0.3} line={2.2} pal={{v: '#fffaf0', v2: '#e0cfae', ln: INK, th: INK, band: '#c0553f'}} />
    </Svg><Grain a={0.1} dark="#5a3b28" k={0.5} fib={700} /></AbsoluteFill>
  );
};
