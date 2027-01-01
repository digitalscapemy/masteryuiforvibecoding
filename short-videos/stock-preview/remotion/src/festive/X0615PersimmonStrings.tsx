import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, useT, W, wave} from '../lib';
import {f1, Grain, ring, rnd, Svg, TAU} from './k13';
const IND = '#1c2450', OR = '#e8692a', CR = '#f4e6c8', r = rnd(51);
const SX = [130, 300, 470, 640, 1290, 1450, 1620, 1790], STR = SX.map((x, k) => ({x, n: [5, 6, 4, 3, 3, 5, 6, 4][k], p: r(), g: 128 + r(14), sd: Math.floor(r(999))}));
const Kaki: React.FC<{s: number; sd: number; a: number}> = ({s, sd, a}) => { const q = rnd(sd); return <g transform={`rotate(${f1(a)}) scale(${s.toFixed(3)})`}>
  <path d="M0 -46C40 -56 64 -30 62 4C60 42 30 58 0 58C-30 58 -60 42 -62 4C-64 -30 -40 -56 0 -46Z" fill={OR} stroke={IND} strokeWidth={6} />
  <path d={ring(17).map((i) => { const u = -0.2 + (i / 16) * 1.05, x = 54 * Math.sin(u * 1.35), y0 = -26 + q(20), y1 = 42 - Math.abs(x) * 0.5 + q(8); return `M${f1(x)} ${f1(y0)}Q${f1(x * 1.12)} ${f1((y0 + y1) / 2)} ${f1(x * 0.84)} ${f1(y1)}L${f1(x * 0.84 - 3.5)} ${f1(y1 - 4)}Q${f1(x * 1.04)} ${f1((y0 + y1) / 2)} ${f1(x)} ${f1(y0)}`; }).join('')} fill={IND} />
  <path d="M-34 -14C-38 6 -34 24 -22 36M-44 -4C-46 8 -42 20 -36 28" stroke={CR} strokeWidth={5} fill="none" strokeLinecap="round" />
  <path d="M0 -40C-12 -62 -44 -58 -48 -40C-34 -44 -20 -36 0 -26C20 -36 34 -44 48 -40C44 -58 12 -62 0 -40Z" fill={IND} /><path d="M-5 -66L5 -66L6 -40L-6 -40Z" fill={IND} /></g>; };
const WOOD = ring(64).map(() => [r(W), r(90), r(60, 380), r(2, 5)]), HT = ring(260).map(() => { const y = r(210, 900), x = r(W); return [x, y, r(30, 130), r(2, 5)]; }), HILL = ring(150).map((i) => [i * 13 + r(8), r(20, 110), r(2, 5)]);
export const X0615PersimmonStrings: React.FC = () => { const t = useT(); return (
  <AbsoluteFill style={{background: CR}}><Svg>
    <circle cx={965} cy={620} r={215} fill="#f2b84a" /><path d={ring(40).map((i) => { const a = (i / 40) * TAU + (t * 6 * TAU) / 40, R = 236 + 12 * (i % 2); return `M${f1(965 + Math.cos(a - 0.022) * R)} ${f1(620 + Math.sin(a - 0.022) * R)}L${f1(965 + Math.cos(a) * (R + 70 + 30 * (i % 3)))} ${f1(620 + Math.sin(a) * (R + 70 + 30 * (i % 3)))}L${f1(965 + Math.cos(a + 0.022) * R)} ${f1(620 + Math.sin(a + 0.022) * R)}Z`; }).join('')} fill="#f2b84a" />
    {HT.map(([x, y, l, w], i) => <path key={i} d={`M${f1(x)} ${f1(y)}h${f1(l)}l-9 ${f1(w)}h${f1(-l + 15)}Z`} fill="#5c86a8" opacity={0.33} transform={`translate(${f1(10 * wave(t, 1, y / 700))} 0)`} />)}
    <path d="M-10 1090V860C160 800 260 760 420 800C560 690 660 700 800 810C1000 760 1120 770 1260 830C1440 720 1560 740 1700 820C1800 800 1880 830 1930 850V1090Z" fill={IND} />
    {HILL.map(([x, l, w], i) => { const y = 880 + 40 * Math.sin(x / 130); return <path key={i} d={`M${f1(x)} ${f1(y + (i % 4) * 34)}q${6} ${f1(l * 0.5)} ${-4} ${f1(l)}l${f1(-w)} -3q6 ${f1(-l * 0.5)} ${f1(w)} ${f1(-l + 3)}`} fill={i % 3 ? '#4a7f6c' : CR} opacity={0.85} />; })}
    {STR.map((s, k) => { const a = 3.1 * wave(t, 1, s.p) + 0.9 * wave(t, 3, s.p * 2), L = 120 + (s.n - 1) * s.g; return <g key={k} transform={`translate(${s.x} 108)`}><path d={`M0 0Q${f1(-Math.sin(a / 57.3) * L * 0.2)} ${L * 0.5} ${f1(-Math.sin(a / 57.3) * L)} ${L}`} stroke={IND} strokeWidth={6} fill="none" />{ring(s.n).map((i) => { const y = 120 + i * s.g, q = y / L, x = -Math.sin(a / 57.3) * L * (0.4 * q + 0.6 * q * q); return <g key={i} transform={`translate(${f1(x)} ${f1(y)})`}><Kaki s={0.94 - 0.03 * (i % 3)} sd={s.sd + i} a={a * (0.8 + i * 0.5) + 3 * wave(t, 2, s.p + i * 0.14)} /></g>; })}</g>; })}
    <rect width={W} height={110} fill={IND} /><path d={WOOD.map(([x, y, l, w]) => `M${f1(x)} ${f1(y)}q${f1(l / 2)} ${f1(w * 2)} ${f1(l)} 0l-8 ${f1(w)}q${f1(-l / 2 + 8)} ${f1(w * 2)} ${f1(-l + 16)} 0Z`).join('')} fill="#b4552c" />
  </Svg><Grain o={0.16} s={420} /><Grain o={0.1} dark /></AbsoluteFill>); };
