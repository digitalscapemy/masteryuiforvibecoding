import React, {useLayoutEffect, useRef} from 'react';
import {AbsoluteFill} from 'remotion';
import {H, W, mulberry32, useT, wave} from '../lib';

/** papan neon gugusan belon | tiub menyala bergilir | dinding bata biru | depan | neon | pink, cyan, kuning | kanan */
/** Campuran dua warna hex. */
const mix = (a: string, b: string, k: number) => { const p = (s: string) => [1, 3, 5].map((i) => parseInt(s.slice(i, i + 2), 16)), A = p(a), B = p(b); return '#' + A.map((v, i) => Math.round(v + (B[i] - v) * Math.max(0, Math.min(1, k))).toString(16).padStart(2, '0')).join(''); };
const cl = (v: number, a = 0, b = 1) => Math.max(a, Math.min(b, v));
const ez = (v: number) => { const k = cl(v); return k * k * (3 - 2 * k); };
/** 0 ke 1 licin antara fasa a dan b. */
const seg = (t: number, a: number, b: number) => ez((t - a) / (b - a));
const Svg: React.FC<{children: React.ReactNode}> = ({children}) => <svg width={W} height={H} viewBox={`0 0 ${W} ${H}`} style={{position: 'absolute', inset: 0}}>{children}</svg>;
/** Cahaya lembut tanpa blur. */
const Gl: React.FC<{x: number; y: number; r: number; c: string; o?: number; ry?: number}> = ({x, y, r, c, o = 1, ry}) => <g opacity={o}><radialGradient id={'gl' + c.slice(1)}><stop offset="0" stopColor={c} /><stop offset="0.25" stopColor={c} stopOpacity={0.55} /><stop offset="0.6" stopColor={c} stopOpacity={0.14} /><stop offset="1" stopColor={c} stopOpacity={0} /></radialGradient><ellipse cx={x} cy={y} rx={r} ry={ry ?? r} fill={`url(#gl${c.slice(1)})`} /></g>;
const rgba = (c: string, a: number) => `rgba(${parseInt(c.slice(1, 3), 16)},${parseInt(c.slice(3, 5), 16)},${parseInt(c.slice(5, 7), 16)},${a})`;
/** Cahaya lembut pada canvas. */
const blob = (g: CanvasRenderingContext2D, x: number, y: number, r: number, c: string, a: number, k = 1) => { const q = g.createRadialGradient(0, 0, 0, 0, 0, r); q.addColorStop(0, rgba(c, a)); q.addColorStop(0.3, rgba(c, a * 0.5)); q.addColorStop(0.65, rgba(c, a * 0.12)); q.addColorStop(1, rgba(c, 0)); g.save(); g.translate(x, y); g.scale(1, k); g.fillStyle = q; g.fillRect(-r, -r, r * 2, r * 2); g.restore(); };
/** Kanvas 2D deterministik; still = lukis sekali sahaja. */
const Cv: React.FC<{d: (g: CanvasRenderingContext2D, t: number) => void; t?: number; s?: number}> = ({d, t = 0, s = 2}) => { const ref = useRef<HTMLCanvasElement>(null); useLayoutEffect(() => { const g = ref.current!.getContext('2d', {willReadFrequently: true})!; g.setTransform(s, 0, 0, s, 0, 0); g.clearRect(0, 0, W, H); d(g, t); }, [t]); return <canvas ref={ref} width={W * s} height={H * s} style={{position: 'absolute', inset: 0, width: W, height: H}} />; };
/** Butir kertas halus. */
const grain = (g: CanvasRenderingContext2D, n: number, a: number, c = '#000000', seed = 5) => { const r = mulberry32(seed); for (let i = 0; i < n; i++) { g.fillStyle = rgba(c, a * r()); g.fillRect(r() * W, r() * H, 1 + r() * 2.5, 1 + r() * 2.5); } };
const wall = (g: CanvasRenderingContext2D) => { g.fillStyle = '#0b1230'; g.fillRect(0, 0, W, H); const r = mulberry32(9); for (let y = 0; y < 23; y++) for (let x = -1; x < 17; x++) { const X = x * 122 + (y % 2) * 61, Y = y * 48; g.fillStyle = mix('#1a2a5e', '#101a42', r()); g.fillRect(X + 3, Y + 3, 116, 42); g.fillStyle = 'rgba(130,160,255,.07)'; g.fillRect(X + 3, Y + 3, 116, 4); g.fillStyle = 'rgba(0,0,10,.25)'; g.fillRect(X + 3, Y + 39, 116, 6); } grain(g, 9000, 0.25, '#000010'); blob(g, 1700, 200, 900, '#000010', 0.5); };
const NB = [[640, 330, 138, '#ff3fa4', 0], [420, 470, 120, '#28e0ff', 1], [870, 480, 124, '#ffd83d', 2], [640, 590, 104, '#9a6bff', 3]] as [number, number, number, string, number][];

export const C0238NeonBunch: React.FC = () => {
  const t = (useT() + 0.6) % 1;
const on = (k: number) => { const s = seg(t, 0.05 + k * 0.075, 0.07 + k * 0.075) - seg(t, 0.93, 0.945), fl = t > 0.05 + k * 0.075 && t < 0.13 + k * 0.075 ? (Math.sin(t * 900 + k) > -0.2 ? 1 : 0.35) : 1; return cl(s * fl * (1 + wave(t, 31, k * 0.3) * 0.03)); };
  const Tu = ({d, c, o, w = 11}: {d: string; c: string; o: number; w?: number}) => <g fill="none" strokeLinecap="round" strokeLinejoin="round"><path d={d} stroke="#050816" strokeWidth={w + 6} transform="translate(9 12)" opacity={0.45} />{o > 0.02 && [5.4, 3.6, 2.3].map((m, i) => <path key={i} d={d} stroke={c} strokeWidth={w * m} opacity={o * [0.07, 0.11, 0.2][i]} />)}<path d={d} stroke={mix('#39415f', c, 0.25 + o * 0.75)} strokeWidth={w} /><path d={d} stroke={mix('#5a638a', '#ffffff', o)} strokeWidth={w * 0.42} /></g>;
  return <AbsoluteFill><Cv d={wall} /><Svg>
    {NB.map((b, i) => <Gl key={i} x={b[0]} y={b[1]} r={470} c={b[3]} o={on(b[4]) * 0.38} />)}
    {NB.map(([x, y, r, c, k]) => { const s = r / 100, P = (a: number, b: number) => `${x + a * s} ${y + b * s}`; return <g key={k}><Tu o={on(k)} c={c} d={`M${P(0, 112)}C${P(-44, 96)} ${P(-94, 50)} ${P(-94, -6)}C${P(-96, -60)} ${P(-58, -104)} ${P(0, -104)}C${P(58, -104)} ${P(96, -60)} ${P(94, -6)}C${P(94, 50)} ${P(44, 96)} ${P(0, 112)}L${P(-14, 132)}H${x + 14 * s}Z`} /><Tu o={on(k)} c={c} w={9} d={`M${P(-60, -22)}C${P(-58, -52)} ${P(-40, -70)} ${P(-20, -76)}`} /><Tu o={on(4)} c="#ffffff" w={6} d={`M${P(0, 138)}Q${x + (640 - x) * 0.25} ${y + r * 1.4 + 120} 640 880`} /></g>; })}
    <Tu o={on(5)} c="#ff6a3d" d="M640 880C590 830 520 850 530 890C540 930 600 920 640 880C690 830 760 850 750 890C740 930 680 920 640 880M640 880L590 980M640 880L690 980" />
    {[[250, 250, 0], [1010, 260, 1], [230, 760, 2], [1050, 760, 3]].map((p, i) => <g key={i} transform={`translate(${p[0]} ${p[1]})`}><Tu o={on(6) * (0.45 + 0.55 * (Math.floor(t * 16 + i) % 2))} c={['#ffd83d', '#ff3fa4', '#28e0ff', '#ffd83d'][i]} w={8} d="M0 -38V38M-38 0H38M-20 -20L20 20M-20 20L20 -20" /></g>)}
    <path d="M640 60V0M540 1080V1000" stroke="#050816" strokeWidth={7} />
  </Svg></AbsoluteFill>;
};
