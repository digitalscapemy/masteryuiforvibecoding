import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

const mod = (a: number, b = 1) => ((a % b) + b) % b;
const rg = <T,>(s: number, n: number, f: (r: () => number, i: number) => T): T[] => { const r = mulberry32(s); return Array.from({length: n}, (_, i) => f(r, i)); };
const seq = (n: number) => Array.from({length: n}, (_, i) => i);
const poly = (p: number[][], z = true) => 'M' + p.map((q) => q[0].toFixed(1) + ' ' + q[1].toFixed(1)).join('L') + (z ? 'Z' : '');
const Svg: React.FC<{bg: string; children: React.ReactNode}> = ({bg, children}) => <AbsoluteFill style={{background: bg}}><svg width="100%" height="100%" viewBox={`0 0 ${W} ${H}`}>{children}</svg></AbsoluteFill>;
const stops = (c: string[]) => c.map((s, i) => { const [k, o, a] = s.split(' '); return <stop key={i} offset={o ?? i / (c.length - 1)} stopColor={k} stopOpacity={a ?? 1} />; });
const LG: React.FC<{id: string; c: string[]; h?: boolean; d?: boolean}> = ({id, c, h, d}) => <linearGradient id={id} x1="0" y1="0" x2={h || d ? 1 : 0} y2={h ? 0 : 1}>{stops(c)}</linearGradient>;
const Snow: React.FC<{t: number; n?: number; s?: number; c?: string; r?: number[]; o?: number; w?: number}> = ({t, n = 120, s = 5, c = '#ffffff', r = [1.5, 5], o = 0.9, w = 26}) => <g fill={c}>{rg(s, n, (q, i) => {
  const a = q(), b = q(), d = q(), k = d > 0.6 ? 2 : 1;
  return <circle key={i} cx={a * W + wave(t, 1 + (i % 2), q()) * w} cy={mod(b + k * t) * (H + 40) - 20} r={r[0] + d * d * (r[1] - r[0])} opacity={o * (0.45 + 0.55 * q())} />;
})}</g>;

const TR = (s: number, n: number, w0: number, w1: number) => rg(s, n, (r, i) => { const w = w0 + r() * (w1 - w0), x = ((i + 0.15 + r() * 0.7) / n) * W, lean = (r() - 0.5) * 50, e = (k: number) => seq(13).map((j) => { const u = j / 12; return [lean * (1 - u) + k * (w / 2) * (0.82 + 0.34 * u * u) + (r() - 0.5) * 5, -20 + u * 1140]; }); const L = e(-1), R = e(1); return {x, w, d: poly([...L, ...R.reverse()]), m: seq(Math.round(13 + w / 9)).map((j) => { const y = r() * 1080, side = r() > 0.5 ? 1 : -1, q = w * (0.2 + r() * 0.5), h = 3 + r() * w * 0.1, cx = lean * (1 - y / 1080) + side * (w * 0.46 - q * 0.5); return `M${cx - q * 0.5} ${y}Q${cx} ${y - h} ${cx + q * 0.5} ${y + h * 0.2}Q${cx} ${y + h} ${cx - q * 0.5} ${y}Z`; }).join(''), b: seq(w > 60 ? 2 : 1).map(() => ({y: 90 + r() * 380, s: r() > 0.5 ? 1 : -1, L: 90 + r() * 150})), ln: lean}; });
const A = TR(4, 22, 14, 30), B = TR(7, 11, 36, 62), C = TR(12, 5, 84, 130);
const torn = (y: number, a: number, s: number) => { const r = mulberry32(s), q = seq(97).map((i) => [i * 40, y + a * Math.sin((i / 48) * TAU + s) + a * 0.4 * Math.sin((i / 48) * TAU * 3) + (mulberry32(s * 100 + (i % 48))() - 0.5) * 13]); void r; return poly([...q, [3840, 1100], [0, 1100]]); };
export const X0133BirchGrove: React.FC = () => {
  const t = useT();

  const lay = (L: typeof A, k: number, c: string, mk: string, sh: number) => <g transform={`translate(${-mod(t * k) * W} 0)`}>{[0, W].map((o) => L.map((q, i) => <g key={`${o}${i}`} transform={`translate(${q.x + o} 0)`}><path d={q.d} fill="#3a2a3a" opacity={0.16} transform={`translate(${sh} ${sh * 0.5})`} /><path d={q.d} fill={c} /><path d={q.d} fill="#3a2a4a" opacity={0.1} transform={`translate(${q.w * 0.24} 0) scale(.55 1)`} />{q.b.map((b, j) => { const X = q.ln * (1 - b.y / 1080); return <path key={j} d={`M${X} ${b.y + q.w * 0.3}Q${X + b.s * b.L * 0.5} ${b.y} ${X + b.s * b.L} ${b.y - b.L * 0.7}L${X + b.s * b.L * 0.5} ${b.y - 14}L${X} ${b.y - q.w * 0.1}Z`} fill={mk} />; })}<path d={q.m} fill={mk} /></g>))}</g>;
  return (
    <Svg bg="#f6c9a8">
      <defs><LG id="s" c={['#e79a8f', '#f6bfa0 .4', '#fde3c0 .75', '#fbeedd']} /></defs>
      <rect width={W} height={H} fill="url(#s)" /><circle cx={1010} cy={560} r={170} fill="#fff3d8" /><circle cx={1016} cy={566} r={170} fill="none" stroke="#fff" strokeWidth={7} opacity={0.7} />
      <g transform={`translate(${-mod(t) * W} 0)`}><path d={torn(700, 40, 2)} fill="#fff" /><path d={torn(708, 40, 2)} fill="#cfa0a8" /></g>{lay(A, 1, '#e9cfc6', '#a87f88', 6)}
      <g transform={`translate(${-mod(t) * W} 0)`}><path d={torn(830, 26, 3)} fill="#fff" /><path d={torn(840, 26, 3)} fill="#f1e1de" /></g>{lay(B, 2, '#f7efe8', '#4f3f4f', 9)}
      <g transform={`translate(${-mod(t * 2) * W} 0)`}><path d={torn(930, 20, 5)} fill="#ffffff" /><path d={torn(944, 20, 5)} fill="#f4eef0" /></g>
      {rg(5, 34, (r, i) => { const k = 1 + (i % 2), p = mod(r() + t * k), x = mod(r() * W - p * 380 + 60 * Math.sin(p * 9 + i), W + 80) - 40, s = 13 + r() * 15, a = p * 540 * (i % 2 ? 1 : -1) + r() * 360; return <g key={i} transform={`translate(${x} ${p * 1160 - 40}) rotate(${a}) scale(1 ${0.45 + 0.55 * Math.abs(Math.cos(p * 11 + i))})`}><path d={`M0 ${-s}C${s} ${-s * 0.5} ${s * 0.9} ${s * 0.6} 0 ${s}C${-s * 0.9} ${s * 0.6} ${-s} ${-s * 0.5} 0 ${-s}Z`} fill={['#f2b23a', '#e8912f', '#f7cf6a', '#d9733a'][i % 4]} stroke="#fff" strokeWidth={2} /><path d={`M0 ${-s * 0.7}V${s * 1.5}`} stroke="#9c5a24" strokeWidth={2} /></g>; })}
      {lay(C, 3, '#fffaf4', '#332a3a', 16)}<g transform={`translate(${-mod(t * 3) * W} 0)`}><path d={torn(1020, 16, 7)} fill="#ffffff" /><path d={torn(1036, 16, 7)} fill="#dcd6e2" /></g><Snow t={t} n={50} s={8} r={[3, 7]} />
    </Svg>
  );
};
