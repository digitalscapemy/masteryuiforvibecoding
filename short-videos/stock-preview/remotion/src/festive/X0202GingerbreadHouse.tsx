import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W} from '../lib';

const N = (n: number) => Array.from({length: n}, (_, i) => i);
const cl = (v: number, a = 0, b = 1) => Math.min(b, Math.max(a, v));
const fr = (v: number) => ((v % 1) + 1) % 1;
/** Peralihan licin 0..1 dari a ke b. */
const seg = (t: number, a: number, b: number) => { const k = cl((t - a) / (b - a)); return k * k * (3 - 2 * k); };
/** Naik a..b, tahan, turun c..d. */
const win = (t: number, a: number, b: number, c: number, d: number) => seg(t, a, b) - seg(t, c, d);
const lp = (a: number, b: number, k: number) => a + (b - a) * k;
const P = (pts: number[][], z = true) => 'M' + pts.map((p) => `${p[0].toFixed(1)} ${p[1].toFixed(1)}`).join('L') + (z ? 'Z' : '');
/** Lengkung licin Catmull-Rom melalui titik. */
const S = (p: number[][], z = true) => { const n = p.length, g = (i: number) => (z ? p[(i + n) % n] : p[cl(i, 0, n - 1)]); let d = `M${p[0][0].toFixed(1)} ${p[0][1].toFixed(1)}`; for (let i = 0; i < (z ? n : n - 1); i++) { const [a, b, c, e] = [g(i - 1), g(i), g(i + 1), g(i + 2)]; d += `C${(b[0] + (c[0] - a[0]) / 6).toFixed(1)} ${(b[1] + (c[1] - a[1]) / 6).toFixed(1)} ${(c[0] - (e[0] - b[0]) / 6).toFixed(1)} ${(c[1] - (e[1] - b[1]) / 6).toFixed(1)} ${c[0].toFixed(1)} ${c[1].toFixed(1)}`; } return d + (z ? 'Z' : ''); };
const ell = (x: number, y: number, a: number, b = a) => `M${x - a} ${y}a${a} ${b} 0 1 0 ${2 * a} 0a${a} ${b} 0 1 0 ${-2 * a} 0Z`;
/** Senarai n nombor rawak tetap, k lajur. */
const rnd = (s: number, n: number, k = 4) => { const r = mulberry32(s); return N(n).map(() => N(k).map(() => r())); };
const Stops = (s: string) => s.split(',').map((q, i) => { const [o, c, a] = q.trim().split(' '); return <stop key={i} offset={o} stopColor={c} stopOpacity={a ?? 1} />; });
const R: React.FC<{id: string; s: string; x?: number; y?: number; r?: number; u?: boolean}> = ({id, s, x = 0.5, y = 0.5, r = 0.5, u}) => <radialGradient id={id} cx={x} cy={y} r={r} gradientUnits={u ? 'userSpaceOnUse' : undefined}>{Stops(s)}</radialGradient>;
const Sv: React.FC<{bg: string; children: React.ReactNode}> = ({bg, children}) => <AbsoluteFill style={{background: bg}}><svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>{children}</svg></AbsoluteFill>;
/** Salji/zarah: [x, y, saiz, opacity] jatuh berkala n butir. */
const fall = (t: number, s: number, n: number, x0 = 0, x1 = 1920, y0 = -20, y1 = 1100, sway = 30) => rnd(s, n, 5).map(([a, b, c, d, e]) => { const k = fr(b + t * (1 + Math.floor(d * 2))), q = Math.min(1, k * 8, (1 - k) * 8); return [lp(x0, x1, a) + sway * Math.sin(TAU * (t * (1 + Math.floor(e * 2)) + c)), lp(y0, y1, k), 1.5 + c * 4, q]; });
const Snow: React.FC<{p: number[][]; c?: string; k?: number; o?: number}> = ({p, c = '#fff', k = 1, o = 0.9}) => <g fill={c}>{p.map((q, i) => <circle key={i} cx={q[0].toFixed(1)} cy={q[1].toFixed(1)} r={(q[2] * k).toFixed(2)} opacity={(q[3] * o).toFixed(2)} />)}</g>;

const I = (x: number, y: number, z: number) => [690 + (x - y) * 0.866, 730 + (x + y) * 0.5 - z];
/** kepingan rumah biskut halia bercantum | dinding dan bumbung turun memasang diri lalu terbuka | ruang kosong pastel | isometrik | exploded isometrik | karamel, merah jambu | kanan */
export const X0202GingerbreadHouse: React.FC = () => {
  const t = useT();
  const o = (a: number) => { const s = win(t, 0.05 + a * 0.05, 0.22 + a * 0.05, 0.66 + (5 - a) * 0.04, 0.8 + (5 - a) * 0.03); const b = Math.sin(cl((t - 0.17 - a * 0.05) / 0.1) * Math.PI) * 0.03; return 1 - s + (s > 0.5 ? b : 0); };
  const a = 190, h = 250, pk = 420, [w1, w2, r1, r2, ch, ca] = [0, 1, 2, 3, 4, 5].map(o);
  const Face: React.FC<{p: number[][]; c: string; e?: string}> = ({p, c, e = '#8c4a22'}) => <path d={P(p)} fill={c} stroke={e} strokeWidth={6} strokeLinejoin="round" />;
  const ice = (p: number[][]) => <path d={P(p, false)} stroke="#fffaf2" strokeWidth={13} fill="none" strokeLinecap="round" strokeLinejoin="round" strokeDasharray="1 17" />;
  const dr = [[-60, 0], [-60, 130], [0, 175], [60, 130], [60, 0]];
  const d1 = w1 * 200, d2 = w2 * 200, u1 = r1 * 210, u2 = r2 * 280;
  const F = (x: number, z: number) => I(x, a + d1, z), Q = (y: number, z: number) => I(a + d2, y, z);
  return <Sv bg="#f7b9c4"><defs><R id="b" x={0.36} y={0.5} r={0.8} s="0 #ffe3e2, .55 #f9bcc6, 1 #e58fa4" /></defs><rect width={W} height={H} fill="url(#b)" />
    <path d={ell(690, 800, 560, 290)} fill="#d97f97" opacity={0.35} /><path d={ell(690, 780, 520, 268)} fill="#fff" /><path d={ell(690, 770, 490, 250)} fill="#eef6fb" />
    <Face p={[I(-a - 40, -a - 40, 0), I(a + 40, -a - 40, 0), I(a + 40, a + 40, 0), I(-a - 40, a + 40, 0)]} c="#c77a3c" />
    <Face p={[I(-a, -a - d1, 0), I(a, -a - d1, 0), I(a, -a - d1, h), I(0, -a - d1, pk), I(-a, -a - d1, h)]} c="#a9632f" />
    <Face p={[I(-a - d2, -a, 0), I(-a - d2, a, 0), I(-a - d2, a, h), I(-a - d2, -a, h)]} c="#a9632f" />
    <Face p={[I(-a - 30, -a - 30, h - 26 + u2), I(-a - 30, a + 30, h - 26 + u2), I(0, a + 30, pk + u2), I(0, -a - 30, pk + u2)]} c="#b56c34" />
    <Face p={[Q(-a, 0), Q(a, 0), Q(a, h), Q(-a, h)]} c="#bd7237" />
    {[-90, 70].map((y) => <g key={y}><Face p={[Q(y - 46, 90), Q(y + 46, 90), Q(y + 46, 190), Q(y - 46, 190)]} c="#ffd76b" e="#fffaf2" /><path d={P([Q(y, 90), Q(y, 190)], false) + P([Q(y - 46, 140), Q(y + 46, 140)], false)} stroke="#fffaf2" strokeWidth={6} /></g>)}
    {ice([Q(-a + 12, 14), Q(a - 12, 14)])}
    <Face p={[F(-a, 0), F(a, 0), F(a, h), F(0, pk), F(-a, h)]} c="#d68a47" />
    <Face p={dr.map(([x, z]) => F(x, z))} c="#c33a3a" e="#fffaf2" /><path d={ell(F(34, 70)[0], F(34, 70)[1], 7)} fill="#ffd76b" />
    <path d={S(N(12).map((i) => F(44 * Math.cos((i * TAU) / 12), 275 + 44 * Math.sin((i * TAU) / 12))))} fill="#ffd76b" stroke="#fffaf2" strokeWidth={8} />
    {ice([F(-a + 12, 16), F(-80, 16)])}{ice([F(80, 16), F(a - 12, 16)])}
    {[-130, 130].map((x, i) => <path key={x} d={ell(F(x, 130)[0], F(x, 130)[1], 20)} fill={i ? '#3aa36b' : '#8e5bd0'} />)}
    <Face p={[I(a + 30, -a - 30, h - 26 + u1), I(a + 30, a + 30, h - 26 + u1), I(0, a + 30, pk + u1), I(0, -a - 30, pk + u1)]} c="#e7a05c" />
    {N(4).map((r) => N(5).map((c) => { const k = (r + 0.5) / 4, y = -a + 4 + c * 92 + (r % 2 ? 24 : -4), p = I(lp(a + 20, 10, k), y, lp(h - 20, pk - 8, k) + u1); return <path key={`${r}${c}`} d={ell(p[0], p[1], 23, 19)} fill={['#e0434b', '#3aa36b', '#f4b63d', '#7fc4e8', '#ffffff'][(r * 2 + c) % 5]} stroke="#00000018" strokeWidth={3} />; }))}
    <path d={S(N(15).map((i) => { const k = i / 14, p = I(a + 30, lp(-a - 30, a + 30, k), h - 26 + u1); return [p[0], p[1] + (i % 2 ? 26 : 4)]; }), false)} stroke="#fffaf2" strokeWidth={20} fill="none" strokeLinecap="round" />
    <path d={P([I(0, a + 30, pk + u1), I(0, -a - 30, pk + u1)], false)} stroke="#fffaf2" strokeWidth={24} strokeLinecap="round" opacity={cl(1 - Math.abs(r1 - r2) * 8)} />
    {(() => { const z = pk - 40 + ch * 460, x = 90, y = -90, s = 42; return <g><Face p={[I(x - s, y + s, z - 60), I(x + s, y + s, z - 110), I(x + s, y + s, z + 90), I(x - s, y + s, z + 90)]} c="#d68a47" /><Face p={[I(x + s, y - s, z - 110), I(x + s, y + s, z - 110), I(x + s, y + s, z + 90), I(x + s, y - s, z + 90)]} c="#b56c34" /><path d={S([I(x - s - 6, y + s, z + 76), I(x, y + s, z + 66), I(x + s + 6, y + s, z + 76), I(x + s, y - s, z + 84), I(x, y - s, z + 104), I(x - s, y, z + 104)])} fill="#fffaf2" /></g>; })()}
    {[[250, 210, '#3aa36b'], [330, 130, "#e0434b"], [100, 330, '#8e5bd0'], [320, 20, '#f4b63d']].map(([x, y, c], i) => { const p = I(+x, +y, ca * (420 + i * 60)); return <g key={i}><path d={ell(I(+x, +y, 0)[0], I(+x, +y, 0)[1] + 4, 38, 16)} fill="#b9cbd6" opacity={0.7 - 0.5 * ca} /><path d={`M${p[0] - 38} ${p[1]}Q${p[0] - 36} ${p[1] - 74} ${p[0]} ${p[1] - 76}Q${p[0] + 36} ${p[1] - 74} ${p[0] + 38} ${p[1]}Q${p[0]} ${p[1] + 24} ${p[0] - 38} ${p[1]}Z`} fill={String(c)} /><path d={`M${p[0] - 18} ${p[1] - 50}q8 -12 20 -12`} stroke="#fff" strokeWidth={6} fill="none" strokeLinecap="round" opacity={0.7} /></g>; })}
    <Snow p={fall(t, 5, 50)} k={1.3} o={0.8} />
  </Sv>;
};
