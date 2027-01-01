import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, useT, W, wave} from '../lib';

const mod = (a: number, b = 1) => ((a % b) + b) % b;
const cl = (x: number, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const ss = (a: number, b: number, x: number) => { const k = cl((x - a) / (b - a)); return k * k * (3 - 2 * k); };
const mix = (a: string, b: string, k: number) => '#' + [1, 3, 5].map((i) => Math.round(parseInt(a.slice(i, i + 2), 16) * (1 - k) + parseInt(b.slice(i, i + 2), 16) * k).toString(16).padStart(2, '0')).join('');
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
const star = (x: number, y: number, R: number, r: number, n = 5, a = -Math.PI / 2) => poly(seq(n * 2).map((i) => { const q = i % 2 ? r : R, b = a + (i * Math.PI) / n; return [x + Math.cos(b) * q, y + Math.sin(b) * q]; }));

const I = (x: number, y: number, z = 0) => [690 + (x - y) * 0.866, 800 + (x + y) * 0.5 - z];
const f = (...p: number[][]) => poly(p.map((q) => I(q[0], q[1], q[2])));
const bx = (x0: number, x1: number, y0: number, y1: number, z0: number, z1: number, c: string, k: string) => <g key={k}><path d={f([x0, y1, z0], [x1, y1, z0], [x1, y1, z1], [x0, y1, z1])} fill={c} /><path d={f([x1, y0, z0], [x1, y1, z0], [x1, y1, z1], [x1, y0, z1])} fill={mix(c, '#3a1f1a', 0.3)} /><path d={f([x0, y0, z1], [x1, y0, z1], [x1, y1, z1], [x0, y1, z1])} fill={mix(c, '#ffffff', 0.25)} /></g>;
export const X0175MarketHut: React.FC = () => {
  const t = useT();

  const e = ss(0.1, 0.38, mod(t)) * (1 - ss(0.62, 0.9, mod(t))), st = (k: number) => cl(e * 1.35 - k * 0.35), fo = (k: number) => 7 * e * wave(t, 2, k), G = (p: {k: number; dx?: number; dy?: number; dz?: number; children: React.ReactNode}) => { const s = st(p.k), d = I((p.dx || 0) * s, (p.dy || 0) * s, (p.dz || 0) * s), o = I(0, 0, 0); return <g transform={`translate(${d[0] - o[0]} ${d[1] - o[1] + fo(p.k)})`}>{p.children}</g>; };
  const w = 170, d = 120, line = (a: number[], b: number[], k: string) => { const p = I(a[0], a[1], a[2]), q = I(b[0], b[1], b[2]); return <path key={k} d={`M${p[0]} ${p[1]}L${q[0]} ${q[1]}`} stroke="#8fa9c9" strokeWidth={3} strokeDasharray="10 9" strokeDashoffset={-t * 190} opacity={e} />; };
  return (
    <Svg bg="#dfeaf5">
      <defs><LG id="s" c={['#bcd5ec', '#e6eff8 .65', '#fdf3ea']} /><RG id="sh" c={['#8fabc9 0 .7', '#8fabc9 .7 .35', '#8fabc9 1 0']} /></defs><rect width={W} height={H} fill="url(#s)" /><path d="M0 800C400 760 900 830 1920 780V1080H0Z" fill="#fff" /><path d="M0 930C500 890 1100 960 1920 910V1080H0Z" fill="#eaf1f8" />{[[1500, 800, 0.8], [1700, 810, 1.1], [1850, 800, 0.9], [60, 800, 0.9]].map(([x, y, s], i) => <g key={i} transform={`translate(${x} ${y}) scale(${s})`}>{[0, 1, 2].map((k) => <path key={k} d={`M0 ${-170 + k * 40}L${34 + k * 14} ${-84 + k * 42}H${-34 - k * 14}Z`} fill="#b9d0e6" />)}</g>)}<ellipse cx={690} cy={790} rx={360 + 60 * e} ry={150 + 20 * e} fill="url(#sh)" />
      {[[-w, -d], [w, -d], [w, d], [-w, d]].map(([x, y], i) => line([x, y, 12], [x, y, 12 + 560], `l${i}`))}
      <G k={0} dz={-20}>{bx(-w - 16, w + 16, -d - 16, d + 16, 0, 14, '#a8703f', 'fl')}{seq(7).map((i) => <path key={i} d={f([-w - 16 + (i + 1) * 46, -d - 16, 14.5], [-w - 16 + (i + 1) * 46, d + 16, 14.5])} stroke="#8a5430" strokeWidth={3} />)}</G>
      <G k={0.35} dy={-200} dz={40}>{bx(-w, w, -d, -d + 12, 14, 200, '#c98a54', 'bk')}{seq(7).map((i) => <path key={i} d={f([-w, -d + 12.5, 40 + i * 24], [w, -d + 12.5, 40 + i * 24])} stroke="#a8703f" strokeWidth={3} />)}{[90, 140].map((z, i) => <g key={z}>{bx(-w + 20, w - 20, -d + 12, -d + 36, z, z + 6, '#e9c08a', `s${i}`)}{seq(7).map((j) => { const p = I(-w + 44 + j * 42, -d + 26, z + 6); return j % 2 ? <circle key={j} cx={p[0]} cy={p[1] - 11} r={11} fill={['#d9402f', '#3f8a5e', '#f2b43a'][(j + i) % 3]} /> : <path key={j} d={`M${p[0] - 9} ${p[1]}v-22h18v22Z`} fill={['#2f7fa8', '#d98a9a', '#f4ead6'][(j / 2 + i) % 3]} />; })}</g>)}</G>
      <G k={0.5} dx={-230} dz={60}>{bx(-w, -w + 12, -d, d, 14, 200, '#b87a48', 'lf')}{seq(7).map((i) => <path key={i} d={f([-w, d + 0.5, 40 + i * 24], [-w + 12, d + 0.5, 40 + i * 24])} stroke="#8a5430" strokeWidth={3} />)}</G>
      <G k={0.5} dx={230} dz={60}>{bx(w - 12, w, -d, d, 14, 200, '#c98a54', 'rt')}{seq(7).map((i) => <path key={i} d={f([w + 0.5, -d, 40 + i * 24], [w + 0.5, d, 40 + i * 24])} stroke="#6b3f26" strokeWidth={3} />)}<path d={f([w + 1, -40, 84], [w + 1, 50, 84], [w + 1, 50, 164], [w + 1, -40, 164])} fill={mix('#f2a53a', '#ffe6a0', 0.5 + 0.5 * wave(t, 2))} stroke="#f4ead6" strokeWidth={7} /><path d={f([w + 1, 5, 84], [w + 1, 5, 164])} stroke="#f4ead6" strokeWidth={5} /></G>
      <G k={0.25} dy={220} dz={-10}>{bx(-w + 12, w - 12, d - 12, d, 14, 90, '#c9352f', 'fr')}{seq(6).map((i) => <path key={i} d={f([-w + 30 + i * 52, d + 0.6, 24], [-w + 66 + i * 52, d + 0.6, 24], [-w + 66 + i * 52, d + 0.6, 80], [-w + 30 + i * 52, d + 0.6, 80])} fill="none" stroke="#fff0dc" strokeWidth={4} />)}{bx(-w, w, d - 20, d + 26, 90, 98, '#e9c08a', 'ct')}{seq(8).map((i) => { const p = I(-w + 24 + i * 42, d + 6, 98); return <g key={i}><path d={`M${p[0] - 11} ${p[1] + 3}l4 -20h14l4 20Z`} fill={i % 2 ? '#fff6e6' : '#8a4a2f'} /><circle cx={p[0]} cy={p[1] - 20} r={7} fill={i % 2 ? '#c98a54' : '#f4ead6'} /></g>; })}</G>
      <G k={0.6} dz={190}>{[[-w + 6, d - 6], [w - 6, d - 6]].map(([x, y], i) => bx(x - 7, x + 7, y - 7, y + 7, 90, 200, '#8a5430', `p${i}`))}{bx(-w - 6, w + 6, d - 14, d + 2, 196, 212, '#8a5430', 'bm')}</G>
      <G k={0.8} dz={235}><path d={f([w + 20, -d - 30, 196], [w + 20, 0, 290], [w + 20, d + 34, 196])} fill="#a8703f" />{seq(8).map((i) => { const a = -w - 20 + i * ((2 * w + 40) / 8), b = a + (2 * w + 40) / 8; return <path key={i} d={f([a, d + 34, 196], [b, d + 34, 196], [b, 0, 290], [a, 0, 290])} fill={i % 2 ? '#fff6e6' : '#c9352f'} />; })}{seq(8).map((i) => { const a = -w - 20 + i * ((2 * w + 40) / 8), b = a + (2 * w + 40) / 8, p = I(a, d + 34, 196), q = I(b, d + 34, 196); return <path key={i} d={`M${p[0]} ${p[1]}L${q[0]} ${q[1]}v14Q${(p[0] + q[0]) / 2} ${(p[1] + q[1]) / 2 + 34} ${p[0]} ${p[1] + 14}Z`} fill={i % 2 ? '#e9d3b8' : '#a82a26'} />; })}{seq(9).map((i) => { const p = I(-w - 16 + i * 47, d + 36, 184); return <g key={i}><circle cx={p[0]} cy={p[1] + 12} r={15} fill="#ffd27a" opacity={0.3} /><circle cx={p[0]} cy={p[1] + 12} r={6.5} fill={mix('#f2a53a', '#fffbe0', 0.5 + 0.5 * wave(t, 3, i * 0.3))} /></g>; })}</G>
      <G k={1} dz={315}><path d={f([-w - 26, d * 0.72, 232], [-w * 0.4, d * 0.86, 222], [w * 0.2, d * 0.66, 238], [w + 26, d * 0.84, 226], [w + 26, 0, 304], [-w - 26, 0, 304])} fill="#fff" /><path d={f([w + 26, d * 0.84, 226], [w + 26, 0, 304], [w + 26, -d * 0.8, 228], [w + 26, -d * 0.7, 222], [w + 26, 0, 288], [w + 26, d * 0.74, 222])} fill="#cfdff0" />{(() => { const p = I(0, 4, 318); return <><path d={star(p[0], p[1] - 26, 40, 17, 5)} fill="#f2c43a" stroke="#d99a2a" strokeWidth={4} /><circle cx={p[0]} cy={p[1] - 26} r={62} fill="#ffe08a" opacity={0.22 + 0.12 * wave(t, 2)} /></>; })()}</G><Snow t={t} n={100} s={6} r={[3, 7]} />
    </Svg>
  );
};
