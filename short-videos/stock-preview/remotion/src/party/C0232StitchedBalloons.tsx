import React, {useLayoutEffect, useRef} from 'react';
import {AbsoluteFill} from 'remotion';
import {H, W, mulberry32, pulse, useT, wave} from '../lib';

/** belon bersulam | benang bergerak mengisi, tali jahitan berlari | kain linen | hadapan | sulaman | linen, merah, indigo | kiri */
/** Campuran dua warna hex. */
const mix = (a: string, b: string, k: number) => { const p = (s: string) => [1, 3, 5].map((i) => parseInt(s.slice(i, i + 2), 16)), A = p(a), B = p(b); return '#' + A.map((v, i) => Math.round(v + (B[i] - v) * Math.max(0, Math.min(1, k))).toString(16).padStart(2, '0')).join(''); };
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
const linen = (g: CanvasRenderingContext2D) => { g.fillStyle = '#e6d8bf'; g.fillRect(0, 0, W, H); const r = mulberry32(4); for (let x = 0; x < W; x += 5) { g.fillStyle = `rgba(${r() > 0.5 ? '255,250,235' : '120,95,60'},${0.06 + r() * 0.13})`; g.fillRect(x, 0, 3, H); } for (let y = 0; y < H; y += 5) { g.fillStyle = `rgba(${r() > 0.5 ? '255,250,235' : '120,95,60'},${0.06 + r() * 0.13})`; g.fillRect(0, y, W, 3); } blob(g, 500, 300, 1100, '#fff6e2', 0.4); };
const BS = [[1180, 430, 200, '#c5313a', 0.5], [1500, 560, 170, '#2b3f8f', -0.4], [1010, 690, 130, '#d9952c', 0.9]] as [number, number, number, string, number][];
const ST = BS.map(([x, y, r, c, a], k) => { const q = mulberry32(k + 3), n = Math.floor((r * 2) / 5.2); return Array.from({length: n}, (_, i) => { const v = -r + (i + 0.5) * 5.2, h = Math.sqrt(Math.max(0, r * r - v * v)) * (1 + 0.03 * q()), C = Math.cos(a), S = Math.sin(a), e = (u: number) => [x + u * C - v * S, y + (u * S + v * C) * 1.12]; return {a: e(-h), b: e(h), m: e(h * 0.1 * (q() - 0.5)), c: mix(c, q() > 0.5 ? '#ffffff' : '#14081e', q() * 0.18), u: i / n}; }); });

export const C0232StitchedBalloons: React.FC = () => {
  const t = (useT() + 0.55) % 1;
const f = (k: number) => seg(t, 0.04 + k * 0.1, 0.38 + k * 0.1) - seg(t, 0.66 + k * 0.08, 0.84 + k * 0.08);
  let nd: number[] | null = null;
  const out = ST.map((s, k) => { const v = f(k) * s.length; return s.map((l, i) => { const p = cl(v - i); if (p <= 0) return null; const e = [l.a[0] + (l.b[0] - l.a[0]) * p, l.a[1] + (l.b[1] - l.a[1]) * p]; if (p < 1 || i === Math.floor(v) - 1) nd = [...e, i % 2]; return <g key={`${k}${i}`}><path d={`M${l.a}L${e}`} stroke={l.c} strokeWidth={6.4} strokeLinecap="round" /><path d={`M${l.a}L${e}`} stroke="#fff" strokeOpacity={0.3 * (0.4 + pulse(t, md(l.u * 0.4 + k * 0.3), 0.12))} strokeWidth={1.8} /></g>; }); });
  const th = nd as number[] | null, nx = th ? th[0] : 1500, ny = th ? th[1] : 560;
  return <AbsoluteFill><Cv d={linen} /><Svg>
    {BS.map(([x, y, r, c], k) => <g key={k}><path d={`M${x} ${y + r * 1.14}C${x + 30} ${y + r * 1.14 + 90} ${1230 + (x - 1230) * 0.3} 900 1230 1010`} stroke="#4f6b4a" strokeWidth={6} fill="none" strokeDasharray="17 9" strokeDashoffset={-t * 26 * 6} strokeLinecap="round" /><ellipse cx={x} cy={y} rx={r + 5} ry={(r + 5) * 1.12} fill="#7a5a3a" opacity={0.13} /><ellipse cx={x} cy={y} rx={r} ry={r * 1.12} fill="none" stroke={c} strokeWidth={4} strokeDasharray="11 9" opacity={0.7} /></g>)}
    {out}
    {BS.map(([x, y, r, c], k) => <g key={k} opacity={1}><path d={`M${x - 13} ${y + r * 1.22}l13 -20l13 20Z`} fill={c} stroke={mix(c, '#14081e', 0.3)} strokeWidth={4} strokeLinejoin="round" /><path d={`M${x - r * 0.55} ${y - r * 0.2}Q${x - r * 0.5} ${y - r * 0.62} ${x - r * 0.16} ${y - r * 0.76}`} stroke="#fff6e4" strokeWidth={8} strokeDasharray="18 9" fill="none" strokeLinecap="round" opacity={f(k)} /></g>)}
    {many(16, 20, (r) => [840 + r() * 980, 130 + r() * 860, r() * 180, Math.floor(r() * 4)]).filter((p) => BS.every((b) => Math.hypot(p[0] - b[0], p[1] - b[1]) > b[2] + 60)).map((p, i) => <g key={i} transform={`translate(${p[0]} ${p[1]}) rotate(${p[2] + wave(t, 1, i * 0.1) * 12})`} stroke={['#c5313a', '#2b3f8f', '#d9952c', '#4f6b4a'][p[3]]} strokeWidth={5} strokeLinecap="round"><path d="M-16 0H16M0 -16V16M-10 -10L10 10M-10 10L10 -10" /></g>)}
    <rect x={40} y={40} width={1840} height={1000} rx={26} fill="none" stroke="#c5313a" strokeWidth={6} strokeDasharray="26 16" strokeDashoffset={-t * 42 * 4} strokeLinecap="round" />
    <path d={`M${nx} ${ny}Q${nx + 120} ${ny + 160 + wave(t, 2) * 20} ${nx + 330} ${ny - 60}`} stroke="#c5313a" strokeWidth={5} fill="none" opacity={cl(Math.max(f(0), f(1), f(2)) * 14)} /><g opacity={cl(Math.max(f(0), f(1), f(2)) * 14)} transform={`translate(${nx} ${ny}) rotate(-28)`}><path d="M6 12L214 20L6 20Z" fill="#5a4630" opacity={0.3} transform="translate(6 12)" /><path d="M0 0L190 -7Q212 -6 212 0Q212 6 190 7Z" fill="#aeb8c4" /><path d="M0 0L190 -7Q212 -6 212 -1Z" fill="#f4f7fb" /><ellipse cx={194} rx={12} ry={2.6} fill="#4f5a66" /></g>
  </Svg></AbsoluteFill>;
};
