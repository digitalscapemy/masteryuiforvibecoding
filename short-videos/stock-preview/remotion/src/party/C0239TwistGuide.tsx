import React, {useLayoutEffect, useRef} from 'react';
import {AbsoluteFill} from 'remotion';
import {H, W, mulberry32, useT, wave} from '../lib';

/** gambar rajah memilin belon jadi pedang dan bunga | ruas terbentuk langkah demi langkah | papan hitam | hadapan | lukisan kapur | putih, pink, kuning | kanan */
const cl = (v: number, a = 0, b = 1) => Math.max(a, Math.min(b, v));
const ez = (v: number) => { const k = cl(v); return k * k * (3 - 2 * k); };
/** 0 ke 1 licin antara fasa a dan b. */
const seg = (t: number, a: number, b: number) => ez((t - a) / (b - a));
const md = (v: number) => ((v % 1) + 1) % 1;
const many = <T,>(n: number, seed: number, f: (r: () => number, i: number) => T) => { const r = mulberry32(seed); return Array.from({length: n}, (_, i) => f(r, i)); };
const Svg: React.FC<{children: React.ReactNode}> = ({children}) => <svg width={W} height={H} viewBox={`0 0 ${W} ${H}`} style={{position: 'absolute', inset: 0}}>{children}</svg>;
const rgba = (c: string, a: number) => `rgba(${parseInt(c.slice(1, 3), 16)},${parseInt(c.slice(3, 5), 16)},${parseInt(c.slice(5, 7), 16)},${a})`;
/** Cahaya lembut pada canvas. */
const blob = (g: CanvasRenderingContext2D, x: number, y: number, r: number, c: string, a: number, k = 1) => { const q = g.createRadialGradient(0, 0, 0, 0, 0, r); q.addColorStop(0, rgba(c, a)); q.addColorStop(0.3, rgba(c, a * 0.5)); q.addColorStop(0.65, rgba(c, a * 0.12)); q.addColorStop(1, rgba(c, 0)); g.save(); g.translate(x, y); g.scale(1, k); g.fillStyle = q; g.fillRect(-r, -r, r * 2, r * 2); g.restore(); };
/** Kanvas 2D deterministik; still = lukis sekali sahaja. */
const Cv: React.FC<{d: (g: CanvasRenderingContext2D, t: number) => void; t?: number; s?: number}> = ({d, t = 0, s = 2}) => { const ref = useRef<HTMLCanvasElement>(null); useLayoutEffect(() => { const g = ref.current!.getContext('2d', {willReadFrequently: true})!; g.setTransform(s, 0, 0, s, 0, 0); g.clearRect(0, 0, W, H); d(g, t); }, [t]); return <canvas ref={ref} width={W * s} height={H * s} style={{position: 'absolute', inset: 0, width: W, height: H}} />; };
/** Butir kertas halus. */
const grain = (g: CanvasRenderingContext2D, n: number, a: number, c = '#000000', seed = 5) => { const r = mulberry32(seed); for (let i = 0; i < n; i++) { g.fillStyle = rgba(c, a * r()); g.fillRect(r() * W, r() * H, 1 + r() * 2.5, 1 + r() * 2.5); } };
const board = (g: CanvasRenderingContext2D) => { g.fillStyle = '#23352f'; g.fillRect(0, 0, W, H); blob(g, 900, 480, 1200, '#4a6a5d', 0.45); const r = mulberry32(2); for (let i = 0; i < 24; i++) { g.save(); g.translate(r() * W, r() * H); g.rotate(-0.4 + r() * 0.3); g.fillStyle = 'rgba(255,255,255,.014)'; for (let j = 0; j < 8; j++) g.fillRect(-300, j * 12, 600 + r() * 200, 9); g.restore(); } grain(g, 12000, 0.13, '#ffffff'); g.fillStyle = '#8a5a34'; g.fillRect(0, 0, W, 26); g.fillRect(0, H - 40, W, 40); g.fillRect(0, 0, 26, H); g.fillRect(W - 26, 0, 26, H); g.fillStyle = '#b07a48'; g.fillRect(0, H - 40, W, 9); };
const Ch: React.FC<{d: string; c?: string; w?: number; o?: number; p?: number}> = ({d, c = '#f4f6ee', w = 7, o = 1, p = 1}) => p <= 0 ? null : <g fill="none" strokeLinecap="round" strokeLinejoin="round" opacity={o}><path d={d} pathLength={100} stroke={c} strokeWidth={w} opacity={0.88} strokeDasharray={`${p * 100} 200`} /><path d={d} pathLength={100} stroke="#23352f" strokeWidth={w * 0.5} strokeDasharray={p >= 1 ? '0.35 1.3' : '0 300'} opacity={0.45} /></g>;
const cap = (x: number, y: number, l: number, r: number, a = 0) => { const C = Math.cos(a), S = Math.sin(a), P = (u: number, v: number) => `${(x + u * C - v * S).toFixed(1)} ${(y + u * S + v * C).toFixed(1)}`; return `M${P(r, -r)}L${P(l - r, -r)}C${P(l + r * 0.3, -r)} ${P(l + r * 0.3, r)} ${P(l - r, r)}L${P(r, r)}C${P(-r * 0.3, r)} ${P(-r * 0.3, -r)} ${P(r, -r)}Z`; };

export const C0239TwistGuide: React.FC = () => {
  const t = (useT() + 0.84) % 1;
const fade = 1 - seg(t, 0.92, 0.985), dr = (a: number, b: number) => cl((t - a) / (b - a)), tw = seg(t, 0.2, 0.34);
  const Arrow = ({x, y, a}: {x: number; y: number; a: number}) => <Ch p={dr(a, a + 0.04)} c="#ffe27a" d={`M${x} ${y}C${x + 24} ${y + 30} ${x + 24} ${y + 50} ${x} ${y + 80}M${x + 18} ${y + 60}L${x} ${y + 82}L${x - 18} ${y + 58}`} />;
  return <AbsoluteFill><Cv d={board} /><Svg><g opacity={fade}>
    <Ch p={dr(0.01, 0.1)} c="#ff9cc4" d={cap(170, 180, 840, 30)} /><Ch p={dr(0.09, 0.12)} c="#ff9cc4" d="M1014 180l34 -14v28Z" /><Arrow x={590} y={236} a={0.13} />
    {[0, 1, 2, 3, 4, 5].map((i) => <Ch key={i} p={dr(0.17 + i * 0.022, 0.2 + i * 0.022)} c="#ff9cc4" d={cap(170 + i * 142, 400 + wave(t, 3, i * 0.16) * 6 * tw, 136, 30 + 2 * wave(t, 2, i * 0.2))} />)}{[1, 2, 3, 4, 5].map((i) => <g key={i} transform={`rotate(${wave(t, 2, i * 0.1) * 20} ${168 + i * 142} 342)`}><Ch p={dr(0.3 + i * 0.01, 0.34 + i * 0.01)} c="#ffe27a" w={5} d={`M${150 + i * 142} 346a20 14 0 1 1 30 4m2 -14l-2 14l-14 -2`} /></g>)}
    <Arrow x={360} y={462} a={0.38} /><Arrow x={830} y={462} a={0.56} />
    <g transform={`rotate(${wave(t, 1) * 9} 360 740)`}>{[0, 1, 2, 3, 4].map((i) => <Ch key={i} p={dr(0.42 + i * 0.022, 0.46 + i * 0.022)} c="#ff9cc4" d={`M360 740C${360 + Math.cos(i * 1.2566 - 2.1) * 150} ${740 + Math.sin(i * 1.2566 - 2.1) * 150} ${360 + Math.cos(i * 1.2566 - 1.04) * 150} ${740 + Math.sin(i * 1.2566 - 1.04) * 150} 360 740Z`} />)}<Ch p={dr(0.53, 0.55)} c="#ffe27a" d="M384 740a24 24 0 1 1 -48 0a24 24 0 1 1 48 0Z" /></g>
    <Ch p={dr(0.54, 0.58)} c="#9be8a8" d="M356 850Q340 920 366 1000M352 940C300 900 262 920 250 950C290 974 330 966 352 940Z" />
    <g transform={`rotate(${-8 + wave(t, 2) * 7} 830 940)`}><Ch p={dr(0.6, 0.67)} c="#8fd4ff" d={cap(830, 850, 270, 26, -Math.PI / 2)} /><Ch p={dr(0.67, 0.7)} c="#8fd4ff" d={cap(826, 866, 84, 20, Math.PI)} /><Ch p={dr(0.69, 0.72)} c="#8fd4ff" d={cap(834, 866, 84, 20, 0)} /><Ch p={dr(0.71, 0.74)} c="#8fd4ff" d={cap(830, 884, 100, 24, Math.PI / 2)} /></g>
    {[0, 1, 2, 3].map((i) => <Ch key={i} p={dr(0.76 + i * 0.015, 0.78 + i * 0.015)} c="#ffe27a" w={6} d={`M${[200, 540, 680, 980][i]} ${[640, 620, 650, 700][i]}m-18 0h36m-18 -18v36`} />)}</g>
    <g transform="translate(150 1036)"><rect width={90} height={16} rx={6} fill="#f4f6ee" /><rect x={110} width={70} height={16} rx={6} fill="#ff9cc4" /><rect x={1280} y={-22} width={170} height={40} rx={8} fill="#5a4a3a" /><rect x={1280} y={2} width={170} height={16} fill="#cfcabf" /></g>
    {many(12, 4, (r) => [200 + r() * 900, r(), r()]).map((p, i) => { const u = md(t * 2 + p[1]); return <circle key={i} cx={p[0] + u * 16} cy={700 + u * 330} r={2.4} fill="#fff" opacity={Math.sin(u * Math.PI) * 0.4} />; })}
  </Svg></AbsoluteFill>;
};
