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
const RG: React.FC<{id: string; c: string[]; x?: number; y?: number; r?: number}> = ({id, c, x = 0.5, y = 0.5, r = 0.5}) => <radialGradient id={id} cx={x} cy={y} r={r}>{stops(c)}</radialGradient>;
const Snow: React.FC<{t: number; n?: number; s?: number; c?: string; r?: number[]; o?: number; w?: number}> = ({t, n = 120, s = 5, c = '#ffffff', r = [1.5, 5], o = 0.9, w = 26}) => <g fill={c}>{rg(s, n, (q, i) => {
  const a = q(), b = q(), d = q(), k = d > 0.6 ? 2 : 1;
  return <circle key={i} cx={a * W + wave(t, 1 + (i % 2), q()) * w} cy={mod(b + k * t) * (H + 40) - 20} r={r[0] + d * d * (r[1] - r[0])} opacity={o * (0.45 + 0.55 * q())} />;
})}</g>;

const CX = 980, CY = 540, R = 360;
const BK = (s: number, top: boolean) => { const r = mulberry32(s); return seq(41).map((i) => { const x = i * 50 - 40, d = Math.abs(x - CX), y = top ? 120 + 0.16 * x * 0.6 + 40 * Math.sin(x / 210) - 130 * Math.exp(-((d / 330) ** 2)) + (r() - 0.5) * 16 : 900 - 0.02 * x + 46 * Math.sin(x / 190 + 2) + 120 * Math.exp(-((d / 330) ** 2)) + (r() - 0.5) * 16; return [x, y]; }); };
const T1 = BK(3, true), T2 = BK(5, false);
const FR = rg(8, 60, (r, i) => { const a = (i / 60) * TAU; return [Math.cos(a) * R * (0.985 + r() * 0.03), Math.sin(a) * R * (0.985 + r() * 0.03)]; });
const SPI = rg(15, 34, (r) => ({R: R * (0.14 + r() * 0.8), a: r() * TAU, L: 0.5 + r() * 2.2, w: 3 + r() * 9, c: r()}));
const TR = rg(21, 90, (r, i) => { const up = i % 2, x = r() * W, b = up ? T1 : T2, y0 = b[Math.min(40, Math.round((x + 40) / 50))][1]; return {x, y: up ? y0 - 60 - r() * 320 : y0 + 60 + r() * 320, s: 0.5 + r() * 0.7, a: r() * 360, k: r()}; }).filter((q) => q.y > -60 && q.y < 1140 && !(q.x < 520 && q.y < 250) && !(q.x > 1420 && q.y > 860)).sort((a, b) => a.y - b.y);
export const X0136IceDisc: React.FC = () => {
  const t = useT();

  const fl = (y0: number, k: number, p: number) => { const x = mod(p + t * k) * (W + 700) - 350, dx = x - CX, dy = y0 - 540, s = Math.sign(dy) || 1, d = Math.abs(dx), y = y0 + s * Math.max(0, (R + 70 - Math.abs(dy) * 0.7)) * Math.exp(-((d / 400) ** 2)) * (Math.abs(dy) < R ? 1 : 0.3); return [x, y]; };
  return (
    <Svg bg="#122c3a">
      <defs><LG id="w" c={['#1c4a5a', '#0f2f3e .5', '#0a2230']} /><RG id="i" c={['#f6fbfd', '#dcebf2 .6', '#b5d2de .92', '#8fb8c9']} /><RG id="s" c={['#02090f 0 .8', '#02090f .86 .6', '#02090f 1 0']} /></defs>
      <rect width={W} height={H} fill="url(#w)" />
      {rg(4, 64, (r, i) => { const y0 = 210 + r() * 660, p = r(), k = 1 + (i % 2), q = seq(7).map((j) => fl(y0, k, p + j * 0.006)); const ok = q.every((a, j) => j === 0 || Math.abs(a[0] - q[j - 1][0]) < 200); return ok && <path key={i} d={poly(q, false)} stroke={i % 3 ? '#4f8ea0' : '#d6ecf2'} strokeWidth={2.5 + r() * 4} fill="none" strokeLinecap="round" opacity={0.3 + r() * 0.3} />; })}
      {rg(6, 30, (r, i) => { const q = fl(230 + r() * 620, 1, r()), s = 10 + r() * 24; return <path key={i} transform={`translate(${q[0]} ${q[1]}) rotate(${360 * t * (i % 2 ? 1 : -1) + r() * 360})`} d={poly(seq(6).map((j) => [Math.cos(j * 1.05) * s * (0.7 + 0.4 * Math.abs(Math.sin(j * 3 + i))), Math.sin(j * 1.05) * s * (0.7 + 0.4 * Math.abs(Math.sin(j * 3 + i)))]))} fill="#e6f2f6" stroke="#a9ccd9" strokeWidth={2.5} />; })}
      <circle cx={CX + 10} cy={CY + 14} r={R + 46} fill="url(#s)" />{[0, 0.33, 0.66].map((q, i) => { const p = mod(t * 2 + q); return <circle key={i} cx={CX} cy={CY} r={R + 8 + p * 46} fill="none" stroke="#bfe0ea" strokeWidth={4 * (1 - p) + 1} opacity={(1 - p) * 0.5} />; })}
      <g transform={`translate(${CX} ${CY})`}><g transform={`rotate(${360 * t})`}><path d={poly(FR.map(([x, y]) => [x * 1.018, y * 1.018]))} fill="#7fabbd" /><path d={poly(FR)} fill="url(#i)" />{seq(5).map((i) => <circle key={i} r={R * (0.92 - i * 0.17)} fill="none" stroke={i % 2 ? '#9fc3d2' : '#ffffff'} strokeWidth={7 - i} opacity={0.6} />)}
        {SPI.map((s, i) => { const a1 = s.a + s.L; return <path key={i} d={`M${Math.cos(s.a) * s.R} ${Math.sin(s.a) * s.R}A${s.R} ${s.R} 0 ${s.L > Math.PI ? 1 : 0} 1 ${Math.cos(a1) * s.R} ${Math.sin(a1) * s.R}`} stroke={s.c > 0.5 ? '#ffffff' : '#a5c8d6'} strokeWidth={s.w} fill="none" strokeLinecap="round" opacity={0.7} />; })}
        <path d="M-60 -330C-20 -200 -80 -120 -30 -40L-120 10M-30 -40C60 20 40 90 140 130L330 110M140 130L180 260" stroke="#7fabbd" strokeWidth={5} fill="none" strokeLinejoin="round" /><path d="M-56 -330C-16 -200 -76 -120 -26 -40" stroke="#fff" strokeWidth={3} fill="none" />{rg(9, 26, (r, i) => { const a = r() * TAU, d = Math.sqrt(r()) * R * 0.86; return <ellipse key={i} cx={Math.cos(a) * d} cy={Math.sin(a) * d} rx={14 + r() * 46} ry={9 + r() * 22} transform={`rotate(${(a * 57.3 + 90).toFixed(1)} ${Math.cos(a) * d} ${Math.sin(a) * d})`} fill="#ffffff" opacity={0.5} />; })}{[[120, -210, 20], [-220, 60, 200], [60, 220, 80]].map(([x, y, a], i) => <g key={i} transform={`translate(${x} ${y}) rotate(${a})`}><path d="M-34 0H34M-10 0l16 -18M6 0l16 16" stroke="#6b5444" strokeWidth={6} strokeLinecap="round" fill="none" /></g>)}</g>
        <path d={`M${-R * 0.7} ${-R * 0.7}A${R} ${R} 0 0 1 ${R * 0.3} ${-R * 0.95}`} stroke="#fff" strokeWidth={9} fill="none" strokeLinecap="round" opacity={0.8} /></g>
      <path d={poly([...T1.map(([x, y]) => [x, y + 20]), [W + 60, -40], [-60, -40]])} fill="#0a2230" opacity={0.6} /><path d={poly([...T1, [W + 60, -40], [-60, -40]])} fill="#eef5f9" /><path d={poly(T1, false)} stroke="#fff" strokeWidth={13} fill="none" /><path d={poly([...T2.map(([x, y]) => [x, y - 8]), [W + 60, 1140], [-60, 1140]])} fill="#a9c6d4" /><path d={poly([...T2, [W + 60, 1140], [-60, 1140]])} fill="#f4f9fc" />
      {TR.map((q, i) => { const r = 58 * q.s, s = 1.5 * wave(t, 2, q.k); return <g key={i} transform={`translate(${q.x} ${q.y})`}><ellipse cx={r * 0.8} cy={r * 0.8} rx={r} ry={r * 0.74} transform={`rotate(45 ${r * 0.8} ${r * 0.8})`} fill="#8fb0c4" opacity={0.5} /><g transform={`rotate(${q.a + s})`}>{[[1, 10, '#1f4a48'], [0.68, 8, '#2f6660'], [0.38, 7, '#4f8a80']].map(([k, n, c], l) => <path key={l} d={poly(seq(+n * 2).map((j) => { const a = (j / (+n * 2)) * TAU + l, d = r * +k * (j % 2 ? 0.55 : 1); return [Math.cos(a) * d, Math.sin(a) * d]; }))} fill={c as string} />)}{seq(7).map((j) => <circle key={j} cx={Math.cos(j * 2.1) * r * 0.6} cy={Math.sin(j * 2.1) * r * 0.6} r={r * 0.13} fill="#fff" />)}</g></g>; })}
      <Snow t={t} n={60} s={5} r={[2, 6]} />
    </Svg>
  );
};
