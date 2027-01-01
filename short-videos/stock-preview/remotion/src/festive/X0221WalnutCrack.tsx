import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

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
/** Titik bintang: n bucu, jejari luar/dalam, putaran rad. */
const star = (x: number, y: number, r: number, q: number, n = 5, a = 0) => N(n * 2).map((i) => { const w = a - Math.PI / 2 + (i * Math.PI) / n, k = i % 2 ? q : r; return [x + k * Math.cos(w), y + k * Math.sin(w)]; });
const ell = (x: number, y: number, a: number, b = a) => `M${x - a} ${y}a${a} ${b} 0 1 0 ${2 * a} 0a${a} ${b} 0 1 0 ${-2 * a} 0Z`;
/** Senarai n nombor rawak tetap, k lajur. */
const rnd = (s: number, n: number, k = 4) => { const r = mulberry32(s); return N(n).map(() => N(k).map(() => r())); };
const Stops = (s: string) => s.split(',').map((q, i) => { const [o, c, a] = q.trim().split(' '); return <stop key={i} offset={o} stopColor={c} stopOpacity={a ?? 1} />; });
/** Gradient linear: s = "offset warna [opacity], ..."; v menegak; d = "x1 y1 x2 y2". */
const G: React.FC<{id: string; s: string; v?: boolean; d?: string; u?: boolean}> = ({id, s, v, d, u}) => { const [x1, y1, x2, y2] = d ? d.split(' ') : v ? [0, 0, 0, 1] : [0, 0, 1, 0]; return <linearGradient id={id} x1={x1} y1={y1} x2={x2} y2={y2} gradientUnits={u ? 'userSpaceOnUse' : undefined}>{Stops(s)}</linearGradient>; };
const R: React.FC<{id: string; s: string; x?: number; y?: number; r?: number; u?: boolean}> = ({id, s, x = 0.5, y = 0.5, r = 0.5, u}) => <radialGradient id={id} cx={x} cy={y} r={r} gradientUnits={u ? 'userSpaceOnUse' : undefined}>{Stops(s)}</radialGradient>;
const Sv: React.FC<{bg: string; children: React.ReactNode}> = ({bg, children}) => <AbsoluteFill style={{background: bg}}><svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>{children}</svg></AbsoluteFill>;
const tr = (x: number, y: number, s = 1, r = 0) => `translate(${x.toFixed(2)} ${y.toFixed(2)}) rotate(${r.toFixed(2)}) scale(${s.toFixed(4)})`;

/** kulit walnut emas | terbelah dua dan tertutup, cahaya di dalam | baldu hitam | makro | ukiran logam | emas, hitam | kanan */
export const X0221WalnutCrack: React.FC = () => {
  const t = useT();
  const o = win(t, 0.1, 0.38, 0.66, 0.94), cx = 640, cy = 560, R0 = 300;
  const half = (s: number) => { const e = N(33).map((i) => { const a = (i / 32) * Math.PI, w = 1 + 0.035 * Math.sin(a * 9); return [s * R0 * 0.86 * Math.sin(a) * w, -R0 * 1.12 * Math.cos(a) - (i < 3 ? (3 - i) * 8 : 0)]; }); return e; };
  const Half: React.FC<{s: number}> = ({s}) => { const sq = lp(1, 0.55, o), x = cx + s * (o * 190), a = s * o * 26; return <g transform={`translate(${x} ${cy}) rotate(${a})`}>
      <g transform={`scale(${sq} 1)`}><path d={P(half(s))} fill={s < 0 ? 'url(#gl)' : 'url(#gr)'} />
        {N(7).map((k) => { const w = (k + 1) / 8; return <path key={k} d={S(N(11).map((i) => { const b = (i / 10) * Math.PI, q = 0.86 * w + 0.03 * Math.sin(i * 2.3 + k * 1.7); return [s * R0 * q * Math.sin(b), -R0 * 1.08 * Math.cos(b)]; }), false)} stroke={k % 2 ? '#7c4b0a' : '#fff1b3'} strokeWidth={k % 2 ? 9 : 5} opacity={k % 2 ? 0.5 : 0.55} fill="none" strokeLinecap="round" />; })}
        {rnd(s + 9, 34, 4).map((q, i) => { const b = q[0] * Math.PI, w = q[1] * 0.78; const x1 = s * R0 * w * Math.sin(b), y1 = -R0 * Math.cos(b) * 1.02; return <path key={i} d={`M${x1} ${y1}q${s * 20} ${10 + q[2] * 16} ${s * 8} ${34 + q[3] * 22}`} stroke={i % 2 ? '#8a560f' : '#ffe48f'} strokeWidth={6} fill="none" opacity={0.45} strokeLinecap="round" />; })}</g>
      {o > 0.02 && <><path d={ell(0, 0, R0 * 0.52 * o, R0 * 1.1)} fill="#5a3208" /><path d={ell(-s * 6 * o, 0, R0 * 0.43 * o, R0 * 1.0)} fill="url(#in)" /><path d={S(N(16).map((i) => { const b = (i / 16) * TAU; return [R0 * 0.24 * o * Math.cos(b) * (1 + 0.28 * Math.sin(b * 4)), R0 * 0.72 * Math.sin(b) * (1 + 0.06 * Math.cos(b * 6))]; }))} fill="#fff3c4" opacity={0.6} /></>}</g>; };
  return <Sv bg="#0a0809"><defs><R id="b" x={0.33} y={0.52} r={0.7} s="0 #3a2a1a, .4 #17100f, 1 #060506" /><G id="gl" d="0 0 1 1" s="0 #ffe9a0, .35 #e0a52c, .7 #9b6412, 1 #5a3507" /><G id="gr" d="0 0 1 1" s="0 #f6cf66, .4 #c48a1e, .8 #7a4a0c, 1 #e2b04a" /><R id="in" s="0 #fffbe0, .45 #ffd76b, 1 #b2700f" /><R id="lt" s="0 #fff3bd .95, .25 #ffcf5a .45, 1 #ffb52e 0" /></defs>
    <rect width={W} height={H} fill="url(#b)" />{N(10).map((i) => <path key={i} d={S(N(8).map((k) => [-60 + k * 300, 820 + i * 34 + 22 * Math.sin(k * 1.1 + i * 0.7)]), false)} stroke={i % 2 ? '#2a1e1a' : '#000'} strokeWidth={18} fill="none" opacity={0.6} />)}
    <ellipse cx={cx} cy={900} rx={360 + 130 * o} ry={36} fill="#000" opacity={0.7} />
    <circle cx={cx} cy={cy} r={720} fill="url(#lt)" opacity={0.95 * o * (0.93 + 0.07 * wave(t, 6))} />
    {N(14).map((i) => { const a = (i / 14) * TAU + TAU * t / 7, l = 620 * o * (0.8 + 0.2 * wave(t, 2, i / 5)); return <path key={i} d={`M${cx} ${cy}L${cx + l * Math.cos(a)} ${cy + l * Math.sin(a)}L${cx + l * Math.cos(a + 0.08)} ${cy + l * Math.sin(a + 0.08)}Z`} fill="#ffe29a" opacity={0.16} />; })}
    <g transform={tr(cx, cy, Math.max(0.001, o))}><circle r={120} fill="url(#lt)" /><path d={P(star(0, 0, 92, 26, 4, TAU * t / 2))} fill="#fffbe6" /><path d={P(star(0, 0, 62, 20, 4, TAU * t / 2 + Math.PI / 4))} fill="#ffe9a0" /></g>
    <Half s={-1} /><Half s={1} /><path d={`M${cx} ${cy - 330}Q${cx - 7} ${cy} ${cx} ${cy + 326}`} stroke="#4a2a06" strokeWidth={9 * (1 - o)} opacity={cl(1 - o * 6)} fill="none" />
    {rnd(3, 60, 5).map((q, i) => { const k = fr(q[1] + t * (1 + (i % 2))), a = q[0] * TAU, d = 120 + k * 760; return <circle key={i} cx={cx + d * Math.cos(a)} cy={cy + d * Math.sin(a) * 0.7 - 60 * k} r={1.5 + q[2] * 4.5} fill="#ffdf85" opacity={(0.15 + 0.85 * o) * Math.sin(k * Math.PI) * 0.9} />; })}
  </Sv>;
};
