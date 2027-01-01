import React, {useLayoutEffect, useRef} from 'react';
import {AbsoluteFill} from 'remotion';
import {H, W, mulberry32, useT, wave} from '../lib';

/** bayang belon pada dinding | bayang hanyut merentas cahaya tingkap | bilik pagi | hadapan | cahaya dan bayang | pasir, kelabu hangat | kiri */
const many = <T,>(n: number, seed: number, f: (r: () => number, i: number) => T) => { const r = mulberry32(seed); return Array.from({length: n}, (_, i) => f(r, i)); };
const pl = (p: number[][], z = true) => 'M' + p.map((a) => `${a[0].toFixed(1)} ${a[1].toFixed(1)}`).join('L') + (z ? 'Z' : '');
const Svg: React.FC<{children: React.ReactNode}> = ({children}) => <svg width={W} height={H} viewBox={`0 0 ${W} ${H}`} style={{position: 'absolute', inset: 0}}>{children}</svg>;
const Lg: React.FC<{id: string; s: (string | number)[][]; a?: number[]; u?: boolean}> = ({id, s, a = [0, 0, 0, 1], u}) => <linearGradient id={id} x1={a[0]} y1={a[1]} x2={a[2]} y2={a[3]} gradientUnits={u ? 'userSpaceOnUse' : 'objectBoundingBox'}>{s.map((q, i) => <stop key={i} offset={q[0]} stopColor={q[1] as string} stopOpacity={q[2] ?? 1} />)}</linearGradient>;
const rgba = (c: string, a: number) => `rgba(${parseInt(c.slice(1, 3), 16)},${parseInt(c.slice(3, 5), 16)},${parseInt(c.slice(5, 7), 16)},${a})`;
/** Isi seluruh kanvas dengan gradien menegak. */
const lin = (g: CanvasRenderingContext2D, s: [number, string][], a = [0, 0, 0, H]) => { const q = g.createLinearGradient(a[0], a[1], a[2], a[3]); s.forEach((v) => q.addColorStop(v[0], v[1])); g.fillStyle = q; g.fillRect(0, 0, W, H); };
/** Kanvas 2D deterministik; still = lukis sekali sahaja. */
const Cv: React.FC<{d: (g: CanvasRenderingContext2D, t: number) => void; t?: number; s?: number}> = ({d, t = 0, s = 2}) => { const ref = useRef<HTMLCanvasElement>(null); useLayoutEffect(() => { const g = ref.current!.getContext('2d', {willReadFrequently: true})!; g.setTransform(s, 0, 0, s, 0, 0); g.clearRect(0, 0, W, H); d(g, t); }, [t]); return <canvas ref={ref} width={W * s} height={H * s} style={{position: 'absolute', inset: 0, width: W, height: H}} />; };
/** Butir kertas halus. */
const grain = (g: CanvasRenderingContext2D, n: number, a: number, c = '#000000', seed = 5) => { const r = mulberry32(seed); for (let i = 0; i < n; i++) { g.fillStyle = rgba(c, a * r()); g.fillRect(r() * W, r() * H, 1 + r() * 2.5, 1 + r() * 2.5); } };
const wall = (g: CanvasRenderingContext2D) => { lin(g, [[0, '#cdb49a'], [1, '#bfa387']], [0, 0, W, H]); grain(g, 14000, 0.09, '#5a4030'); grain(g, 9000, 0.14, '#ffffff', 9); };
const PN = [0, 1, 2].flatMap((i) => [0, 1].map((j) => { const x = 620 + i * 330, y = 90 + j * 440, k = -0.24; const P = (a: number, b: number) => [a + b * 0.16, b + (a - 620) * k + 180]; return [P(x, y), P(x + 296, y), P(x + 296, y + 400), P(x, y + 400)]; }));

export const C0240WindowShadows: React.FC = () => {
  const t = useT();
const SB = ({x, y, r, a, o}: {x: number; y: number; r: number; a: number; o: number}) => <g transform={`translate(${x} ${y}) rotate(${a}) skewY(-13) skewX(8)`}>{[1.09, 1.045, 1, 0.955].map((s, i) => <path key={i} transform={`scale(${(r * s) / 100})`} d="M0 -106C62 -106 98 -58 96 -4C94 54 40 100 4 116L12 130H-12L-4 116C-40 100 -94 54 -96 -4C-98 -58 -62 -106 0 -106Z" fill="#6f5140" opacity={o * 0.27} />)}{[16, 10, 5].map((w, i) => <path key={i} d={`M0 ${r * 1.28}Q${30 + wave(t, 2, r / 300) * 30} ${r * 1.28 + 190} ${wave(t, 2, 0.2) * 24} ${r * 1.28 + 520}`} stroke="#6f5140" strokeWidth={w} fill="none" opacity={o * 0.22} />)}</g>;
  return <AbsoluteFill><Cv d={wall} /><Svg>
    <defs><clipPath id="pn">{PN.map((p, i) => <path key={i} d={pl(p)} />)}</clipPath><Lg id="li" a={[0, 0, 1, 1]} s={[[0, '#fff3d4'], [1, '#ffe0b0']]} /></defs>
    {PN.map((p, i) => <g key={i}>{[26, 17, 9].map((w) => <path key={w} d={pl(p)} fill="none" stroke="#ffeecb" strokeWidth={w} strokeLinejoin="round" opacity={0.16} />)}</g>)}
    <g clipPath="url(#pn)"><rect width={W} height={H} fill="url(#li)" opacity={0.93 + 0.05 * wave(t, 1)} />
      {many(11, 3, (r) => [r() * 130 - 65, 160 + r() * 200]).map((l, i) => <g key={i} transform={`translate(1700 40) rotate(${108 + l[0] + wave(t, 2, i * 0.09) * 5})`}><path d={`M0 0Q${l[1]} -60 ${l[1] * 2} 20Q${l[1]} 34 0 0Z`} fill="#8a6a50" opacity={0.26} /></g>)}
      <SB x={940 + wave(t, 1) * 120} y={470 + wave(t, 2) * 26} r={150} a={-4 + wave(t, 2, 0.1) * 5} o={1} /><SB x={1230 + wave(t, 1, 0.12) * 130} y={330 + wave(t, 2, 0.3) * 24} r={128} a={6 + wave(t, 2, 0.4) * 5} o={0.9} /><SB x={1390 + wave(t, 1, 0.3) * 100} y={600 + wave(t, 2, 0.6) * 26} r={112} a={wave(t, 2, 0.7) * 6} o={0.85} /></g>
    {many(26, 6, (r) => [660 + r() * 1000, 120 + r() * 860, r(), 1.5 + r() * 2.5]).map((p, i) => <circle key={i} cx={p[0] + wave(t, 1, p[2]) * 40} cy={p[1] + wave(t, 1, p[2] + 0.3) * 30} r={p[3]} fill="#fffbe8" opacity={0.3 + 0.3 * wave(t, 3, p[2])} />)}
  </Svg></AbsoluteFill>;
};
