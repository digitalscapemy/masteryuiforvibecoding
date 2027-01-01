import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, W, mulberry32, useT, wave} from '../lib';

/** belon foil angka dua puluh satu | digit terapung, kilauan menyapu | pentas malam | depan | foil kilat SVG | rose gold, plum | atas */
const md = (v: number) => ((v % 1) + 1) % 1;
const many = <T,>(n: number, seed: number, f: (r: () => number, i: number) => T) => { const r = mulberry32(seed); return Array.from({length: n}, (_, i) => f(r, i)); };
const pl = (p: number[][], z = true) => 'M' + p.map((a) => `${a[0].toFixed(1)} ${a[1].toFixed(1)}`).join('L') + (z ? 'Z' : '');
const star = (R: number, r = R * 0.45, n = 5) => pl(Array.from({length: n * 2}, (_, i) => { const a = (i / n) * Math.PI - Math.PI / 2, k = i % 2 ? r : R; return [Math.cos(a) * k, Math.sin(a) * k]; }));
const Svg: React.FC<{children: React.ReactNode}> = ({children}) => <svg width={W} height={H} viewBox={`0 0 ${W} ${H}`} style={{position: 'absolute', inset: 0}}>{children}</svg>;
const Rg: React.FC<{id: string; s: (string | number)[][]; c?: number[]; u?: boolean}> = ({id, s, c = [0.5, 0.5, 0.5], u}) => <radialGradient id={id} cx={c[0]} cy={c[1]} r={c[2]} gradientUnits={u ? 'userSpaceOnUse' : 'objectBoundingBox'}>{s.map((q, i) => <stop key={i} offset={q[0]} stopColor={q[1] as string} stopOpacity={q[2] ?? 1} />)}</radialGradient>;
/** Cahaya lembut tanpa blur. */
const Gl: React.FC<{x: number; y: number; r: number; c: string; o?: number; ry?: number}> = ({x, y, r, c, o = 1, ry}) => <g opacity={o}><radialGradient id={'gl' + c.slice(1)}><stop offset="0" stopColor={c} /><stop offset="0.25" stopColor={c} stopOpacity={0.55} /><stop offset="0.6" stopColor={c} stopOpacity={0.14} /><stop offset="1" stopColor={c} stopOpacity={0} /></radialGradient><ellipse cx={x} cy={y} rx={r} ry={ry ?? r} fill={`url(#gl${c.slice(1)})`} /></g>;
/** Bayang sentuh. */
const Sh: React.FC<{x: number; y: number; r: number; k?: number; o?: number; c?: string}> = ({x, y, r, k = 0.16, o = 0.35, c = '#000000'}) => <g opacity={o}><radialGradient id={'sh' + c.slice(1)}><stop offset="0" stopColor={c} /><stop offset="0.5" stopColor={c} stopOpacity={0.6} /><stop offset="1" stopColor={c} stopOpacity={0} /></radialGradient><ellipse cx={x} cy={y} rx={r} ry={r * k} fill={`url(#sh${c.slice(1)})`} /></g>;
const D2 = 'M-130 -150C-120 -270 110 -280 120 -140C126 -30 -60 40 -130 190H130', D1 = 'M-70 -170L30 -236V190';
const Foil: React.FC<{d: string; t: number; id: string}> = ({d, t, id}) => <g fill="none" strokeLinecap="round" strokeLinejoin="round"><path d={d} stroke="#6e2a3c" strokeWidth={136} /><path d={d} stroke="#a8546a" strokeWidth={128} /><path d={d} stroke="#d98a95" strokeWidth={106} transform="translate(-3 -5)" /><path d={d} stroke="#eeb0b0" strokeWidth={76} transform="translate(-7 -10)" /><path d={d} stroke="#f9d4cc" strokeWidth={40} transform="translate(-13 -17)" /><path d={d} stroke="#ffffff" strokeWidth={11} transform="translate(-22 -28)" opacity={0.9} /><path d={d} stroke="#9a4760" strokeWidth={130} strokeDasharray="2.5 27" strokeLinecap="butt" opacity={0.28} /><path d={d} stroke="#fff4ee" strokeWidth={104} strokeDasharray="60 1540" strokeDashoffset={-t * 1600 * (id === 'a' ? 1 : 1)} strokeLinecap="butt" opacity={0.5} /></g>;

export const C0219FoilTwentyOne: React.FC = () => {
  const t = useT();
return <AbsoluteFill><Svg>
    <defs><Rg id="bg" c={[0.5, 0.6, 0.75]} s={[[0, '#8b3a78'], [0.5, '#561d58'], [1, '#260a33']]} /></defs><rect width={W} height={H} fill="url(#bg)" /><Gl x={960} y={620} r={820} c="#ff9fc0" o={0.35} />
    {[420, 960, 1500].map((x, i) => <path key={i} d={pl([[x - 20 + wave(t, 1, i / 3) * 30, -20], [x + 20 + wave(t, 1, i / 3) * 30, -20], [960 + (x - 960) * 0.5 + 250, 980], [960 + (x - 960) * 0.5 - 250, 980]])} fill="#ffc8dc" opacity={0.07} />)}
    <ellipse cx={960} cy={990} rx={900} ry={110} fill="#3a1142" /><ellipse cx={960} cy={980} rx={860} ry={92} fill="#7b2f6c" /><Sh x={960} y={975} r={560} k={0.1} o={0.6} c="#1c0526" />
    {many(60, 6, (r) => [r() * W, r() * H, 2 + r() * 5, r(), Math.floor(1 + r() * 3)]).map((p, i) => <path key={i} d={star(p[2] * 2.6, p[2] * 0.5, 4)} transform={`translate(${p[0]} ${p[1]}) scale(${Math.max(0, wave(t, p[4], p[3]))})`} fill="#ffe3dc" />)}
    <path d={`M${740 + wave(t, 1) * 16} 890q30 60 -6 120M${1204 + wave(t, 1, 0.3) * 16} 900q-30 50 4 110`} stroke="#f3c0bd" strokeWidth={4} fill="none" />
    <g transform={`translate(${740 + wave(t, 1) * 16} ${628 + wave(t, 2) * 18}) rotate(${wave(t, 1, 0.1) * 4}) scale(1.06)`}><Foil d={D2} t={t} id="a" /></g><g transform={`translate(${1190 + wave(t, 1, 0.3) * 16} ${640 + wave(t, 2, 0.35) * 18}) rotate(${wave(t, 1, 0.45) * 4}) scale(1.06)`}><Foil d={D1} t={md(t + 0.4)} id="b" /></g>
  </Svg></AbsoluteFill>;
};
