import React, {useLayoutEffect, useRef} from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, W, mulberry32, useT, wave} from '../lib';

/** hadiah daripada gulungan kertas quilling | gegelung memusing membuka | kertas putih | hadapan | quilling | ungu, teal, magenta | kanan */
/** Campuran dua warna hex. */
const mix = (a: string, b: string, k: number) => { const p = (q: string) => { const s = q.length === 4 ? q.replace(/\w/g, '$&$&') : q; return [1, 3, 5].map((i) => parseInt(s.slice(i, i + 2), 16)); }, A = p(a), B = p(b); return '#' + A.map((v, i) => Math.round(v + (B[i] - v) * Math.max(0, Math.min(1, k))).toString(16).padStart(2, '0')).join(''); };
const many = <T,>(n: number, seed: number, f: (r: () => number, i: number) => T) => { const r = mulberry32(seed); return Array.from({length: n}, (_, i) => f(r, i)); };
const Svg: React.FC<{children: React.ReactNode}> = ({children}) => <svg width={W} height={H} viewBox={`0 0 ${W} ${H}`} style={{position: 'absolute', inset: 0}}>{children}</svg>;
const rgba = (c: string, a: number) => `rgba(${parseInt(c.slice(1, 3), 16)},${parseInt(c.slice(3, 5), 16)},${parseInt(c.slice(5, 7), 16)},${a})`;
/** Isi seluruh kanvas dengan gradien menegak. */
const lin = (g: CanvasRenderingContext2D, s: [number, string][], a = [0, 0, 0, H]) => { const q = g.createLinearGradient(a[0], a[1], a[2], a[3]); s.forEach((v) => q.addColorStop(v[0], v[1])); g.fillStyle = q; g.fillRect(0, 0, W, H); };
/** Kanvas 2D deterministik; still = lukis sekali sahaja. */
const Cv: React.FC<{d: (g: CanvasRenderingContext2D, t: number) => void; t?: number; s?: number}> = ({d, t = 0, s = 2}) => { const ref = useRef<HTMLCanvasElement>(null); useLayoutEffect(() => { const g = ref.current!.getContext('2d', {willReadFrequently: true})!; g.setTransform(s, 0, 0, s, 0, 0); g.clearRect(0, 0, W, H); d(g, t); }, [t]); return <canvas ref={ref} width={W * s} height={H * s} style={{position: 'absolute', inset: 0, width: W, height: H}} />; };
/** Butir kertas halus. */
const grain = (g: CanvasRenderingContext2D, n: number, a: number, c = '#000000', seed = 5) => { const r = mulberry32(seed); for (let i = 0; i < n; i++) { g.fillStyle = rgba(c, a * r()); g.fillRect(r() * W, r() * H, 1 + r() * 2.5, 1 + r() * 2.5); } };
const coil = (R: number, n: number) => { const o: string[] = []; for (let i = 0; i <= n * 20; i++) { const a = (i / 20) * TAU, r = (R * i) / (n * 20); o.push(`${(Math.cos(a) * r).toFixed(1)} ${(Math.sin(a) * r).toFixed(1)}`); } return 'M' + o.join('L'); };
const Q: React.FC<{x: number; y: number; r: number; c: string; t: number; p: number; sx?: number; a?: number}> = ({x, y, r, c, t, p, sx = 1, a = 0}) => { const n = 4 + (r > 45 ? 2 : 0), k = 1 + 0.06 * wave(t, 2, p), d = coil(r * 0.93, n); return <g transform={`translate(${x} ${y}) rotate(${a}) scale(${sx * k} ${k}) rotate(${wave(t, 1, p) * 120})`}><g fill="none"><circle r={r} stroke="#3a2050" strokeOpacity={0.2} strokeWidth={7} transform="translate(4 7)" /><path d={d} stroke="#3a2050" strokeOpacity={0.14} strokeWidth={5} transform="translate(3 6)" /><circle r={r} stroke={c} strokeWidth={7} /><circle r={r + 1.5} stroke={mix(c, '#ffffff', 0.5)} strokeWidth={2} /><path d={d} stroke={c} strokeWidth={5} /><path d={d} stroke={mix(c, '#ffffff', 0.55)} strokeWidth={1.6} transform="translate(-1 -1)" /></g></g>; };
const pap = (g: CanvasRenderingContext2D) => { lin(g, [[0, '#fbf9ff'], [1, '#ece6f5']], [0, 0, W, H]); grain(g, 9000, 0.05, '#4a3a6a'); };
const P = many(200, 11, (r) => [430 + r() * 560, 520 + r() * 400, 20 + r() * 34, r(), Math.floor(r() * 3)]).reduce<number[][]>((o, p) => { const q = [...p]; if (q[0] - q[2] < 438 || q[0] + q[2] > 982 || q[1] - q[2] < 528 || q[1] + q[2] > 912) return o; if (Math.abs(q[0] - 710) < q[2] + 42) return o; return o.every((k) => Math.hypot(k[0] - q[0], k[1] - q[1]) > k[2] + q[2] + 4) ? [...o, q] : o; }, []);

export const C0281QuilledPresent: React.FC = () => {
  const t = useT();
const Str = ({d, c}: {d: string; c: string}) => <g fill="none" strokeLinecap="round" strokeLinejoin="round"><path d={d} stroke="#3a2050" strokeOpacity={0.2} strokeWidth={9} transform="translate(5 8)" /><path d={d} stroke={c} strokeWidth={9} /><path d={d} stroke={mix(c, '#ffffff', 0.6)} strokeWidth={2.5} transform="translate(-2 -2)" /></g>;
  return <AbsoluteFill><Cv d={pap} /><Svg>
    {P.map((p, i) => <Q key={i} x={p[0]} y={p[1]} r={p[2]} c={['#7a3fc0', '#a56be0', '#5a2a9c'][p[4]]} t={t} p={p[3]} />)}
    {Array.from({length: 7}, (_, i) => <Q key={i} x={710} y={552 + i * 56} r={27} c={i % 2 ? '#14a39a' : '#4fd0c4'} t={t} p={i * 0.14} />)}
    <Str c="#5a2a9c" d="M430 520H990V920H430Z" /><Str c="#14a39a" d="M674 520V920M746 520V920" /><Str c="#7a3fc0" d="M404 420H1016V520H404Z" />{Array.from({length: 11}, (_, i) => <Q key={i} x={436 + i * 55} y={470} r={25} c={i === 5 ? '#14a39a' : i % 2 ? '#d93a9a' : '#a56be0'} t={t} p={i * 0.09} />)}
    {[-1, 1].map((k) => <g key={k} transform={`translate(710 410) scale(${k} 1) rotate(${wave(t, 2) * 3})`}><Str c="#d93a9a" d="M0 0C60 -150 250 -190 270 -90C280 -10 120 20 0 0Z" /><g><Q x={84} y={-62} r={36} c="#f26abb" t={t} p={0.1} /><Q x={166} y={-92} r={46} c="#d93a9a" t={t} p={0.4} /><Q x={228} y={-56} r={26} c="#f26abb" t={t} p={0.7} /><Q x={150} y={-26} r={19} c="#4fd0c4" t={t} p={0.3} /></g></g>)}<Q x={710} y={396} r={36} c="#14a39a" t={t} p={0.5} />
    {[[230, 300, 0], [1180, 800, 0.4], [240, 850, 0.7], [1190, 260, 0.2]].map((f, i) => <g key={i} transform={`translate(${f[0]} ${f[1]}) rotate(${wave(t, 1, f[2]) * 14})`}>{[0, 1, 2, 3, 4, 5].map((j) => <g key={j} transform={`rotate(${j * 60})`}><path d="M0 -14C34 -44 30 -88 0 -106C-30 -88 -34 -44 0 -14Z" fill="none" stroke="#3a2050" strokeOpacity={0.18} strokeWidth={6} transform="translate(4 6)" /><path d="M0 -14C34 -44 30 -88 0 -106C-30 -88 -34 -44 0 -14Z" fill="none" stroke={i % 2 ? '#4fd0c4' : '#f26abb'} strokeWidth={6} /><path d="M0 -24C18 -46 16 -74 0 -86C-16 -74 -18 -46 0 -24Z" fill="none" stroke={i % 2 ? '#14a39a' : '#d93a9a'} strokeWidth={5} /></g>)}<Q x={0} y={0} r={20} c="#f0a93a" t={t} p={f[2]} /></g>)}
  </Svg></AbsoluteFill>;
};
