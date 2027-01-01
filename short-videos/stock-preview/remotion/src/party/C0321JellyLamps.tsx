import React, {useLayoutEffect, useRef} from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, W, mulberry32, useT, wave} from '../lib';

/** ubur-ubur bertopi bercahaya | mengembang kuncup naik | laut dalam | depan | cahaya gradient | nila, magenta, cyan | tengah */
const md = (v: number) => ((v % 1) + 1) % 1;
const many = <T,>(n: number, seed: number, f: (r: () => number, i: number) => T) => { const r = mulberry32(seed); return Array.from({length: n}, (_, i) => f(r, i)); };
const pl = (p: number[][], z = true) => 'M' + p.map((a) => `${a[0].toFixed(1)} ${a[1].toFixed(1)}`).join('L') + (z ? 'Z' : '');
const Svg: React.FC<{children: React.ReactNode}> = ({children}) => <svg width={W} height={H} viewBox={`0 0 ${W} ${H}`} style={{position: 'absolute', inset: 0}}>{children}</svg>;
const Rg: React.FC<{id: string; s: (string | number)[][]; c?: number[]; u?: boolean}> = ({id, s, c = [0.5, 0.5, 0.5], u}) => <radialGradient id={id} cx={c[0]} cy={c[1]} r={c[2]} gradientUnits={u ? 'userSpaceOnUse' : 'objectBoundingBox'}>{s.map((q, i) => <stop key={i} offset={q[0]} stopColor={q[1] as string} stopOpacity={q[2] ?? 1} />)}</radialGradient>;
/** Cahaya lembut tanpa blur. */
const Gl: React.FC<{x: number; y: number; r: number; c: string; o?: number; ry?: number}> = ({x, y, r, c, o = 1, ry}) => <g opacity={o}><radialGradient id={'gl' + c.slice(1)}><stop offset="0" stopColor={c} /><stop offset="0.25" stopColor={c} stopOpacity={0.55} /><stop offset="0.6" stopColor={c} stopOpacity={0.14} /><stop offset="1" stopColor={c} stopOpacity={0} /></radialGradient><ellipse cx={x} cy={y} rx={r} ry={ry ?? r} fill={`url(#gl${c.slice(1)})`} /></g>;
/** Topi parti kon: asal di tengah tapak. */
const Hat: React.FC<{x: number; y: number; s: number; c: string; c2: string; a?: number}> = ({x, y, s, c, c2, a = 0}) => <g transform={`translate(${x} ${y}) rotate(${a}) scale(${s})`}><path d="M-40 0Q0 14 40 0L3 -104Q0 -110 -3 -104Z" fill={c} /><path d="M-33 -18Q4 -4 34 -17L29 -32Q2 -20 -27 -35ZM-21 -52Q2 -40 23 -50L17 -66Q2 -58 -15 -69Z" fill={c2} /><path d="M8 11Q26 8 40 0L3 -104Z" fill="#000" opacity={0.13} /><circle cy={-108} r={15} fill={c2} /><circle cx={-4} cy={-112} r={6} fill="#fff" opacity={0.5} /></g>;
const rgba = (c: string, a: number) => `rgba(${parseInt(c.slice(1, 3), 16)},${parseInt(c.slice(3, 5), 16)},${parseInt(c.slice(5, 7), 16)},${a})`;
/** Cahaya lembut pada canvas. */
const blob = (g: CanvasRenderingContext2D, x: number, y: number, r: number, c: string, a: number, k = 1) => { const q = g.createRadialGradient(0, 0, 0, 0, 0, r); q.addColorStop(0, rgba(c, a)); q.addColorStop(0.3, rgba(c, a * 0.5)); q.addColorStop(0.65, rgba(c, a * 0.12)); q.addColorStop(1, rgba(c, 0)); g.save(); g.translate(x, y); g.scale(1, k); g.fillStyle = q; g.fillRect(-r, -r, r * 2, r * 2); g.restore(); };
/** Isi seluruh kanvas dengan gradien menegak. */
const lin = (g: CanvasRenderingContext2D, s: [number, string][], a = [0, 0, 0, H]) => { const q = g.createLinearGradient(a[0], a[1], a[2], a[3]); s.forEach((v) => q.addColorStop(v[0], v[1])); g.fillStyle = q; g.fillRect(0, 0, W, H); };
/** Kanvas 2D deterministik; still = lukis sekali sahaja. */
const Cv: React.FC<{d: (g: CanvasRenderingContext2D, t: number) => void; t?: number; s?: number}> = ({d, t = 0, s = 2}) => { const ref = useRef<HTMLCanvasElement>(null); useLayoutEffect(() => { const g = ref.current!.getContext('2d', {willReadFrequently: true})!; g.setTransform(s, 0, 0, s, 0, 0); g.clearRect(0, 0, W, H); d(g, t); }, [t]); return <canvas ref={ref} width={W * s} height={H * s} style={{position: 'absolute', inset: 0, width: W, height: H}} />; };
const J = [[260, 340, 1.25, '#ff5fd0', '#ffd0f4', 0], [1640, 410, 1.3, '#3fd8ff', '#d0f8ff', 0.35], [620, 760, 0.85, '#8f7aff', '#e0d8ff', 0.6], [1290, 800, 0.95, '#ff8a5f', '#ffe4d0', 0.15], [1080, 190, 0.5, '#5fffc8', '#e0fff4', 0.8], [60, 820, 0.65, '#3fd8ff', '#d0f8ff', 0.5], [1860, 850, 0.7, '#ff5fd0', '#ffd0f4', 0.9]] as [number, number, number, string, string, number][];
const sea = (g: CanvasRenderingContext2D) => { lin(g, [[0, '#0e2a6e'], [0.5, '#0a1648'], [1, '#050a26']]); blob(g, 960, 0, 1000, '#3a6ae0', 0.4, 0.6); const r = mulberry32(3); for (let i = 0; i < 160; i++) { g.fillStyle = `rgba(160,210,255,${r() * 0.4})`; g.beginPath(); g.arc(r() * W, r() * H, 1 + r() * 2, 0, TAU); g.fill(); } };

export const C0321JellyLamps: React.FC = () => {
  const t = useT();
return <AbsoluteFill><Cv d={sea} /><Svg>
    <defs>{J.map((j, i) => <Rg key={i} id={`j${i}`} c={[0.5, 0.25, 0.8]} s={[[0, j[4], 0.95], [0.5, j[3], 0.7], [1, j[3], 0.35]]} />)}</defs>
    {J.map(([x, y, s, c, l, p], i) => { const k = wave(t, 3, p), sq = 1 + k * 0.13, Y = y - wave(t, 1, p) * 50 - wave(t, 3, p - 0.2) * 16, X = x + wave(t, 1, p + 0.3) * 34, w = 130 * (1 - k * 0.1), h = 130 * sq; return <g key={i} transform={`translate(${X} ${Y}) rotate(${wave(t, 1, p + 0.3) * 8}) scale(${s})`}><Gl x={0} y={-20} r={360} c={c} o={0.5 + k * 0.12} />
      {Array.from({length: 9}, (_, j) => { const q = (j - 4) / 4; return <path key={j} d={pl(Array.from({length: 15}, (_, n) => { const u = n / 14; return [q * w * 0.82 + Math.sin(TAU * (3 * t + p - u * 0.9 + j * 0.07)) * 24 * u + q * 14 * u, 8 + u * (250 + (j % 3) * 70)]; }), false)} stroke={j % 2 ? l : c} strokeWidth={3.5} fill="none" opacity={0.65} strokeLinecap="round" />; })}
      {[-1, 0, 1].map((q) => { const A = Array.from({length: 17}, (_, n) => { const u = n / 16; return [q * 42 + Math.sin(TAU * (3 * t + p - u * 0.8 + q * 0.1)) * 22 * u, u * 210, 24 * (1 - u * 0.7) * (1 + 0.5 * Math.sin(n * 2.1))]; }); return <path key={q} d={pl(A.map((a) => [a[0] - a[2], a[1]]).concat(A.map((a) => [a[0] + a[2], a[1]]).reverse()))} fill={l} opacity={0.32} />; })}
      <path d={`M${-w} 10C${-w * 1.06} ${-h * 0.9} ${-w * 0.5} ${-h * 1.1} 0 ${-h * 1.1}C${w * 0.5} ${-h * 1.1} ${w * 1.06} ${-h * 0.9} ${w} 10` + Array.from({length: 7}, (_, n) => `Q${w - ((n + 0.5) * 2 * w) / 7} ${40 + k * 8} ${w - ((n + 1) * 2 * w) / 7} 10`).join('') + 'Z'} fill={`url(#j${i})`} stroke={l} strokeWidth={3.5} /><path d={`M${-w * 0.7} -10Q${-w * 0.66} ${-h * 0.76} ${-w * 0.2} ${-h * 0.9}`} stroke="#fff" strokeWidth={9} fill="none" strokeLinecap="round" opacity={0.65} />{[[-36, -50, 13], [30, -66, 17], [6, -24, 10], [60, -30, 9]].map((d, n) => <circle key={n} cx={d[0]} cy={d[1] * sq} r={d[2]} fill={l} opacity={0.5} />)}<circle cx={-24} cy={-4} r={6} fill="#1a1040" /><circle cx={24} cy={-4} r={6} fill="#1a1040" /><path d="M-10 6Q0 14 10 6" stroke="#1a1040" strokeWidth={4} fill="none" strokeLinecap="round" /><Hat x={0} y={-h * 1.06} s={0.62} c={['#ffd23f', '#ff6f9a', '#5fe0c8'][i % 3]} c2="#ffffff" a={wave(t, 3, p + 0.1) * 6} /></g>; })}
    {many(40, 9, (r) => [r() * W, r(), 1.5 + r() * 4, r()]).map((p, i) => <circle key={i} cx={p[0] + wave(t, 1, p[3]) * 20} cy={1100 - md(p[1] + t) * 1120} r={p[2]} fill="#bfe8ff" opacity={0.3 + 0.3 * wave(t, 2, p[3])} />)}
  </Svg></AbsoluteFill>;
};
