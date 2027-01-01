import React, {useLayoutEffect, useRef} from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, W, mulberry32, useT, wave} from '../lib';

/** trompet dengan sinar emas | injap ditekan, sinar berdenyut | poster | sisi | poster litograf | oren karat, krem, hitam | atas */
const cl = (v: number, a = 0, b = 1) => Math.max(a, Math.min(b, v));
const ez = (v: number) => { const k = cl(v); return k * k * (3 - 2 * k); };
/** 0 ke 1 licin antara fasa a dan b. */
const seg = (t: number, a: number, b: number) => ez((t - a) / (b - a));
/** Naik a-b, tahan, turun c-d. */
const hold = (t: number, a: number, b: number, c: number, d: number) => seg(t, a, b) - seg(t, c, d);
const md = (v: number) => ((v % 1) + 1) % 1;
const Svg: React.FC<{children: React.ReactNode}> = ({children}) => <svg width={W} height={H} viewBox={`0 0 ${W} ${H}`} style={{position: 'absolute', inset: 0}}>{children}</svg>;
const rgba = (c: string, a: number) => `rgba(${parseInt(c.slice(1, 3), 16)},${parseInt(c.slice(3, 5), 16)},${parseInt(c.slice(5, 7), 16)},${a})`;
/** Kanvas 2D deterministik; still = lukis sekali sahaja. */
const Cv: React.FC<{d: (g: CanvasRenderingContext2D, t: number) => void; t?: number; s?: number}> = ({d, t = 0, s = 2}) => { const ref = useRef<HTMLCanvasElement>(null); useLayoutEffect(() => { const g = ref.current!.getContext('2d', {willReadFrequently: true})!; g.setTransform(s, 0, 0, s, 0, 0); g.clearRect(0, 0, W, H); d(g, t); }, [t]); return <canvas ref={ref} width={W * s} height={H * s} style={{position: 'absolute', inset: 0, width: W, height: H}} />; };
/** Butir kertas halus. */
const grain = (g: CanvasRenderingContext2D, n: number, a: number, c = '#000000', seed = 5) => { const r = mulberry32(seed); for (let i = 0; i < n; i++) { g.fillStyle = rgba(c, a * r()); g.fillRect(r() * W, r() * H, 1 + r() * 2.5, 1 + r() * 2.5); } };
const gr = (g: CanvasRenderingContext2D) => { grain(g, 9000, 0.28, '#2a1208', 3); grain(g, 7000, 0.3, '#fff0d0', 9); };

export const C0376TrumpetRays: React.FC = () => {
  const t = useT();
const O = '#d9622a', C = '#f6e6c4', K = '#221612', Y = '#f0a83a', bt = Math.exp(-md(t * 10) * 3) * seg(md(t * 10), 0, 0.14) * seg(1 - md(t * 10), 0, 0.2), cx = 1480, cy = 640;
  const vp = (i: number) => hold(md(t * 5 + [0, 0.35, 0.7][i]), 0.05, 0.12, 0.3, 0.4) * 46;
  return <AbsoluteFill><Svg><rect width={W} height={H} fill={C} /><g transform={`translate(${cx} ${cy})`}>{Array.from({length: 18}, (_, i) => <path key={i} d="M0 0L-170 -2100H170Z" fill={i % 2 ? O : Y} transform={`rotate(${i * 20 + t * 40}) scale(${0.62 + 0.05 * bt} 1)`} />)}{[0, 1, 2, 3].map((k) => { const u = md(t * 5 + k / 4); return <circle key={k} r={170 + u * 640} fill="none" stroke={C} strokeWidth={34 * (1 - u)} opacity={(1 - u)} />; })}<circle r={262 + bt * 16} fill={C} /><circle r={236 + bt * 12} fill={O} />{Array.from({length: 48}, (_, i) => <circle key={i} cx={Math.cos((i / 48) * TAU) * (250 + bt * 14)} cy={Math.sin((i / 48) * TAU) * (250 + bt * 14)} r={6} fill={K} />)}</g>
    <path d="M-20 -20H1940V250Q960 330 -20 250Z" fill={C} /><path d="M-20 250Q960 330 1940 250" stroke={K} strokeWidth={9} fill="none" /><path d="M-20 274Q960 354 1940 274" stroke={K} strokeWidth={4} fill="none" />
    {[[12, 14, K], [0, 0, '']].map(([dx, dy, c], q) => { const A = c ? c as string : Y, B = c ? c as string : '#ffd98a', D = c ? c as string : '#a8581c'; return <g key={q} transform={`translate(${dx} ${dy}) rotate(${-6 + wave(t, 1) * 1.5} 960 660)`} opacity={c ? 1 : 1}>
      <path d="M560 620H1190C1330 620 1420 560 1500 450V870C1420 760 1330 700 1190 700H1060" fill={A} stroke={K} strokeWidth={c ? 0 : 8} strokeLinejoin="round" /><path d="M1500 450V870C1440 790 1380 730 1290 690C1400 700 1470 560 1500 450Z" fill={D} opacity={0.7} /><ellipse cx={1500} cy={660} rx={44} ry={214} fill={c ? K : '#7a3a12'} stroke={K} strokeWidth={8} /><ellipse cx={1508} cy={660} rx={25} ry={170} fill={K} />
      <path d="M1130 700C1180 700 1180 800 1130 800H700C640 800 640 660 700 660" fill="none" stroke={K} strokeWidth={62} /><path d="M1130 700C1180 700 1180 800 1130 800H700C640 800 640 660 700 660" fill="none" stroke={A} strokeWidth={46} /><path d="M1120 690C1166 692 1166 788 1120 788H706" fill="none" stroke={B} strokeWidth={9} />
      <path d="M380 626H620V664H380Z" fill={A} stroke={K} strokeWidth={8} /><path d="M310 606L400 628V662L310 684Q286 645 310 606Z" fill={B} stroke={K} strokeWidth={8} /><path d="M560 634H1190C1320 634 1400 590 1470 510" stroke={B} strokeWidth={12} fill="none" strokeLinecap="round" />
      {[820, 910, 1000].map((x, i) => <g key={x}><rect x={x - 9} y={530 + vp(i)} width={18} height={60} fill={B} stroke={K} strokeWidth={6} /><ellipse cx={x} cy={524 + vp(i)} rx={31} ry={12} fill={C} stroke={K} strokeWidth={7} /><rect x={x - 33} y={586} width={66} height={250} rx={9} fill={A} stroke={K} strokeWidth={8} /><rect x={x - 22} y={596} width={13} height={230} rx={6} fill={B} /><path d={`M${x - 33} 620H${x + 33}M${x - 33} 804H${x + 33}`} stroke={K} strokeWidth={6} /><rect x={x - 20} y={838} width={40} height={20} rx={5} fill={B} stroke={K} strokeWidth={6} /></g>)}<path d="M1060 616q40 -60 80 0" stroke={K} strokeWidth={13} fill="none" /></g>; })}
    <path d="M30 30H1890V1050H30Z" fill="none" stroke={K} strokeWidth={10} /><path d="M52 52H1868V1028H52Z" fill="none" stroke={K} strokeWidth={4} /></Svg><Cv d={gr} /></AbsoluteFill>;
};
