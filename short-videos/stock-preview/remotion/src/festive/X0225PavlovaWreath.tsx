import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

const N = (n: number) => Array.from({length: n}, (_, i) => i);
const cl = (v: number, a = 0, b = 1) => Math.min(b, Math.max(a, v));
/** Peralihan licin 0..1 dari a ke b. */
const seg = (t: number, a: number, b: number) => { const k = cl((t - a) / (b - a)); return k * k * (3 - 2 * k); };
const P = (pts: number[][], z = true) => 'M' + pts.map((p) => `${p[0].toFixed(1)} ${p[1].toFixed(1)}`).join('L') + (z ? 'Z' : '');
/** Lengkung licin Catmull-Rom melalui titik. */
const S = (p: number[][], z = true) => { const n = p.length, g = (i: number) => (z ? p[(i + n) % n] : p[cl(i, 0, n - 1)]); let d = `M${p[0][0].toFixed(1)} ${p[0][1].toFixed(1)}`; for (let i = 0; i < (z ? n : n - 1); i++) { const [a, b, c, e] = [g(i - 1), g(i), g(i + 1), g(i + 2)]; d += `C${(b[0] + (c[0] - a[0]) / 6).toFixed(1)} ${(b[1] + (c[1] - a[1]) / 6).toFixed(1)} ${(c[0] - (e[0] - b[0]) / 6).toFixed(1)} ${(c[1] - (e[1] - b[1]) / 6).toFixed(1)} ${c[0].toFixed(1)} ${c[1].toFixed(1)}`; } return d + (z ? 'Z' : ''); };
/** Titik bintang: n bucu, jejari luar/dalam, putaran rad. */
const star = (x: number, y: number, r: number, q: number, n = 5, a = 0) => N(n * 2).map((i) => { const w = a - Math.PI / 2 + (i * Math.PI) / n, k = i % 2 ? q : r; return [x + k * Math.cos(w), y + k * Math.sin(w)]; });
/** Senarai n nombor rawak tetap, k lajur. */
const rnd = (s: number, n: number, k = 4) => { const r = mulberry32(s); return N(n).map(() => N(k).map(() => r())); };
const Stops = (s: string) => s.split(',').map((q, i) => { const [o, c, a] = q.trim().split(' '); return <stop key={i} offset={o} stopColor={c} stopOpacity={a ?? 1} />; });
const R: React.FC<{id: string; s: string; x?: number; y?: number; r?: number; u?: boolean}> = ({id, s, x = 0.5, y = 0.5, r = 0.5, u}) => <radialGradient id={id} cx={x} cy={y} r={r} gradientUnits={u ? 'userSpaceOnUse' : undefined}>{Stops(s)}</radialGradient>;
const Sv: React.FC<{bg: string; children: React.ReactNode}> = ({bg, children}) => <AbsoluteFill style={{background: bg}}><svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>{children}</svg></AbsoluteFill>;
const rot = (a: number, x = 0, y = 0) => `rotate(${a.toFixed(2)} ${x} ${y})`;
const tr = (x: number, y: number, s = 1, r = 0) => `translate(${x.toFixed(2)} ${y.toFixed(2)}) rotate(${r.toFixed(2)}) scale(${s.toFixed(4)})`;

/** kek meringue bentuk lingkaran dengan beri | beri jatuh tersusun pada lingkaran | meja musim panas Australia | atas | top-down pastel | putih, merah beri, aqua | tengah */
export const X0225PavlovaWreath: React.FC = () => {
  const t = useT();
  const cx = 960, cy = 540, r0 = 345, it = rnd(4, 64, 5);
  const Fr = [<g key="0"><path d="M0 46Q-46 8 -36 -24Q0 -46 36 -24Q46 8 0 46Z" fill="#e8364c" /><path d="M0 34Q-26 6 -20 -16Q0 -26 20 -16Q26 6 0 34Z" fill="#ff8b92" /><path d="M0 22V-8" stroke="#ffe0dd" strokeWidth={6} strokeLinecap="round" /></g>, <g key="1"><circle r={23} fill="#3c4fa0" /><circle cx={-6} cy={-7} r={8} fill="#8ea0e0" /><path d={P(star(4, 4, 9, 4, 5))} fill="#26336f" /></g>, <g key="2"><circle r={38} fill="#8a6b3a" /><circle r={34} fill="#93c94a" /><circle r={13} fill="#f4f7d4" />{N(12).map((i) => <ellipse key={i} cx={21 * Math.cos(i * 0.5236)} cy={21 * Math.sin(i * 0.5236)} rx={4} ry={2.4} fill="#222" transform={rot(i * 30, 21 * Math.cos(i * 0.5236), 21 * Math.sin(i * 0.5236))} />)}</g>, <g key="3">{N(7).map((i) => <circle key={i} cx={i ? 15 * Math.cos(i * 1.047) : 0} cy={i ? 15 * Math.sin(i * 1.047) : 0} r={10} fill={i % 2 ? '#d32458' : '#ee4a79'} />)}</g>, <g key="4"><path d="M0 0Q20 -30 58 -26Q46 10 0 0ZM0 0Q-26 -24 -54 -8Q-36 18 0 0Z" fill="#49a86f" /><path d="M0 0L46 -20M0 0L-44 -4" stroke="#bfe8c8" strokeWidth={3} /></g>];
  const wav = (r: number, m: number, h: number, p: number) => S(N(m * 2).map((i) => { const a = (i / (m * 2)) * TAU + p, q = r + (i % 2 ? h : -h); return [cx + q * Math.cos(a), cy + q * Math.sin(a)]; }));
  return <Sv bg="#a5e3e0"><defs><R id="b" r={0.75} s="0 #cdf5f0, .6 #a4e2df, 1 #6cc4c8" /><R id="hole" s="0 #d5f7f2, 1 #b5ebe6" /></defs><rect width={W} height={H} fill="url(#b)" />
    {N(7).map((i) => <path key={i} d={S(N(9).map((k) => [-60 + k * 260, 80 + i * 160 + 26 * Math.sin(k * 1.3 + i * 2 + TAU * t)]), false)} stroke="#fff" strokeWidth={10} opacity={0.22} fill="none" />)}
    {[[190, 860, 1.1, 20], [1730, 210, 1, 200], [1760, 900, 0.9, 120]].map(([x, y, s, a], i) => <g key={i} transform={tr(x, y, s, a + 4 * wave(t, 1, i / 3))}>{N(7).map((k) => <path key={k} d={`M0 0Q40 -110 0 -230Q-40 -110 0 0Z`} fill={k % 2 ? '#2f9c86' : '#43b79a'} transform={rot(-72 + k * 24)} />)}</g>)}
    <path d={wav(r0 + 24, 20, 12, 0)} fill="#4aa9ad" opacity={0.35} transform="translate(14 26) scale(1)" strokeWidth={250} />
    <circle cx={cx} cy={cy} r={r0 + 150} fill="#fff" opacity={0.55} /><path d={wav(r0 + 110, 20, 16, 0) + wav(r0 - 104, 14, 12, 0.1)} fillRule="evenodd" fill="#f1e5df" transform="translate(6 12)" /><path d={wav(r0 + 104, 20, 16, 0) + wav(r0 - 98, 14, 12, 0.1)} fillRule="evenodd" fill="#fffdf9" />
    <path d={wav(r0 + 58, 18, 16, 0.2) + wav(r0 - 58, 13, 13, 0)} fillRule="evenodd" fill="#fff1ea" /><path d={wav(r0 + 46, 18, 16, 0.25) + wav(r0 - 44, 13, 13, 0.05)} fillRule="evenodd" fill="#ffffff" />
    {it.map((q, i) => { const a = (i / 64) * TAU + q[0] * 0.05, r = r0 + [-34, 28, 0, 40, -14][i % 5], s = 0.04 + (i / 64) * 0.42, k = seg(t, s, s + 0.07) - seg(t, 0.9, 0.97), dp = 1 - seg(t, s, s + 0.07); const b = 1 + 0.16 * Math.sin(cl((t - s - 0.06) / 0.05) * Math.PI); return k > 0.01 ? <g key={i}><ellipse cx={cx + r * Math.cos(a) + 5 + dp * 50} cy={cy + r * Math.sin(a) + 9 + dp * 80} rx={28} ry={26} fill="#b98a8a" opacity={0.3 * k * (1 - dp * 0.6)} /><g transform={tr(cx + r * Math.cos(a), cy + r * Math.sin(a), (t > 0.5 ? k : 1 + dp * 1.1) * b * 1.06, q[1] * 360 + dp * 90)} opacity={cl(k * 4)}>{Fr[[0, 1, 2, 3, 4, 1, 0, 3][i % 8]]}</g></g> : null; })}
    <circle cx={cx} cy={cy} r={r0 - 122} fill="url(#hole)" opacity={0} />
  </Sv>;
};
