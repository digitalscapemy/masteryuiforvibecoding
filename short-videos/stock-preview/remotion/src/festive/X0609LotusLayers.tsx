import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, useT, W, wave} from '../lib';
import {f1, Grain, LG, petal, RG, ring, rnd, spline, Svg, TAU} from './k13';
const SH: React.FC<{d: string; f: string; o?: number; k?: number}> = ({d, f, o = 0.3, k = 1}) => <><path d={d} fill="#020c14" opacity={o} transform={`translate(${7 * k} ${11 * k})`} /><path d={d} fill={f} /></>;
const Lotus: React.FC<{x: number; y: number; s: number; t: number; ph: number; c: string[]}> = ({x, y, s, t, ph, c}) => { const o = 0.5 + 0.5 * wave(t, 1, ph); return <g transform={`translate(${f1(x + 8 * wave(t, 1, ph + 0.2))} ${f1(y + 5 * wave(t, 2, ph))}) scale(${s})`}>
  {[[7, 1.3, 230, 66], [6, 1.02, 215, 70], [5, 0.72, 190, 70], [3, 0.36, 160, 66]].map(([n, sp, l, w], k) => ring(n).sort((a, b) => Math.abs(b - (n - 1) / 2) - Math.abs(a - (n - 1) / 2)).map((i) => { const a = ((i / (n - 1)) * 2 - 1) * sp * (0.55 + 0.45 * o) * 57.3; return <g key={`${k}${i}`} transform={`translate(0 ${k * 10}) rotate(${f1(a)})`}><SH d={petal(l, w)} f={c[k]} k={0.7} /><path d={`M0 -14L0 ${-l * 0.74}M-5 -14Q${-w * 0.3} ${-l * 0.5} ${-w * 0.2} ${-l * 0.7}M5 -14Q${w * 0.3} ${-l * 0.5} ${w * 0.2} ${-l * 0.7}`} stroke={c[k + 1] ?? '#ffe3a8'} strokeWidth={2} fill="none" opacity={0.55} /></g>; }))}
  <SH d="M-150 20C-90 64 90 64 150 20C80 34 -80 34 -150 20Z" f={c[0]} k={0.6} /></g>; };
const pad = (R: number) => { const p = ring(40).map((i) => { const a = -Math.PI / 2 + 0.16 + (i / 39) * (TAU - 0.32), k = R * (1 + 0.035 * Math.sin(a * 7)); return [Math.cos(a) * k, Math.sin(a) * k * 0.34] as [number, number]; }); return `${spline(p)}L0 0Z`; };
const r = rnd(3), PADS = ring(13).map((i) => ({x: [150, 470, 830, 1180, 1560, 1850, 320, 690, 1010, 1420, 1740, 80, 1290][i], y: [760, 800, 752, 790, 770, 820, 900, 930, 1000, 940, 990, 1010, 880][i], R: r(95, 180), p: r(), c: ['#1c7a70', '#2a9484', '#14645f', '#3aa890'][i % 4]})).sort((a, b) => a.y - b.y);
const wl = (y: number, a: number, k: number, ph: number, t: number) => `${spline(ring(25).map((i) => [i * 84 - 48, y + a * Math.sin(i * k) + a * 0.7 * wave(t, 1, ph + i * 0.16)] as [number, number]))}L${W + 60} ${H + 20}L-60 ${H + 20}Z`;
const STAR = ring(70).map(() => [r(W), r(520), r(1, 2.8), r()]);
export const X0609LotusLayers: React.FC = () => { const t = useT(); return (
  <AbsoluteFill style={{background: '#082a3a'}}><Svg>
    <defs><LG id="s" s={['#071c33', '#0f4058', '#2b7a80']} /><RG id="m" s={[[0, '#fff3cf', 0.9], [0.3, '#ffe2a0', 0.35], [1, '#ffe2a0', 0]]} /></defs>
    <rect width={W} height={H} fill="url(#s)" />{STAR.map(([x, y, s, p], i) => <circle key={i} cx={x} cy={y} r={s} fill="#dff3ee" opacity={f1(0.35 + 0.3 * wave(t, 2, p))} />)}
    <circle cx={1490} cy={230} r={330} fill="url(#m)" /><circle cx={1490} cy={230} r={104} fill="#fff0c9" />
    {[['#14495c', 560, 1.5], ['#11526160', 610, 2.1], ['#0f4a58', 640, 2.9]].map(([f, y, k], i) => <SH key={i} d={`${spline(ring(17).map((q) => [q * 130 - 60, +y - 62 * Math.abs(Math.sin(q * +k * 0.37 + i * 2)) + 6 * wave(t, 1, i * 0.3)] as [number, number]))}L2000 1100L-80 1100Z`} f={String(f).slice(0, 7)} o={0.16} />)}
    <SH d={wl(720, 9, 0.9, 0, t)} f="#0e5563" />
    {PADS.slice(0, 7).map((p, i) => <g key={i} transform={`translate(${f1(p.x + 9 * wave(t, 1, p.p))} ${f1(p.y + 5 * wave(t, 1, p.p + 0.3))})`}><SH d={pad(p.R)} f={p.c} /><path d={ring(9).map((k) => { const a = -1.2 + k * 0.72 + 0.9; return `M0 0L${f1(Math.cos(a) * p.R * 0.84)} ${f1(Math.sin(a) * p.R * 0.28)}`; }).join('')} stroke="#9fe0c8" strokeWidth={2} opacity={0.4} /></g>)}
    <path d="M560 1000C556 900 572 830 560 760M1210 1060C1216 960 1196 880 1206 800M1660 1000C1656 920 1664 850 1656 800" stroke="#0c463f" strokeWidth={13} fill="none" />
    <Lotus x={1656} y={800} s={0.78} t={t} ph={0.62} c={['#b23a67', '#d55a83', '#f08aa4', '#ffc2cb']} /><Lotus x={560} y={770} s={0.98} t={t} ph={0.3} c={['#a82a5c', '#d24a7c', '#ef7e9f', '#ffbccb']} />
    <SH d={wl(850, 12, 0.7, 0.4, t)} f="#0b4653" />
    <Lotus x={1120} y={860} s={1.42} t={t} ph={0} c={['#c32f63', '#e6557f', '#f98fa5', '#ffd0d3']} />
    {PADS.slice(7).map((p, i) => <g key={i} transform={`translate(${f1(p.x + 11 * wave(t, 1, p.p))} ${f1(p.y + 6 * wave(t, 1, p.p + 0.3))})`}><SH d={pad(p.R * 1.15)} f={p.c} /><path d={ring(9).map((k) => { const a = -0.3 + k * 0.72; return `M0 0L${f1(Math.cos(a) * p.R)} ${f1(Math.sin(a) * p.R * 0.33)}`; }).join('')} stroke="#9fe0c8" strokeWidth={2} opacity={0.4} /></g>)}
    <SH d={wl(1030, 11, 0.8, 0.7, t)} f="#073440" />
  </Svg><Grain o={0.07} /></AbsoluteFill>); };
