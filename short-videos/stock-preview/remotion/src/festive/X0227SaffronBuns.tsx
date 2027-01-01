import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

const N = (n: number) => Array.from({length: n}, (_, i) => i);
const cl = (v: number, a = 0, b = 1) => Math.min(b, Math.max(a, v));
/** Peralihan licin 0..1 dari a ke b. */
const seg = (t: number, a: number, b: number) => { const k = cl((t - a) / (b - a)); return k * k * (3 - 2 * k); };
/** Naik a..b, tahan, turun c..d. */
const win = (t: number, a: number, b: number, c: number, d: number) => seg(t, a, b) - seg(t, c, d);
const lp = (a: number, b: number, k: number) => a + (b - a) * k;
const mix = (a: string, b: string, k: number) => { const p = (h: string, i: number) => parseInt(h.slice(1 + i * 2, 3 + i * 2), 16); return '#' + [0, 1, 2].map((i) => Math.round(lp(p(a, i), p(b, i), cl(k))).toString(16).padStart(2, '0')).join(''); };
const P = (pts: number[][], z = true) => 'M' + pts.map((p) => `${p[0].toFixed(1)} ${p[1].toFixed(1)}`).join('L') + (z ? 'Z' : '');
/** Lengkung licin Catmull-Rom melalui titik. */
const S = (p: number[][], z = true) => { const n = p.length, g = (i: number) => (z ? p[(i + n) % n] : p[cl(i, 0, n - 1)]); let d = `M${p[0][0].toFixed(1)} ${p[0][1].toFixed(1)}`; for (let i = 0; i < (z ? n : n - 1); i++) { const [a, b, c, e] = [g(i - 1), g(i), g(i + 1), g(i + 2)]; d += `C${(b[0] + (c[0] - a[0]) / 6).toFixed(1)} ${(b[1] + (c[1] - a[1]) / 6).toFixed(1)} ${(c[0] - (e[0] - b[0]) / 6).toFixed(1)} ${(c[1] - (e[1] - b[1]) / 6).toFixed(1)} ${c[0].toFixed(1)} ${c[1].toFixed(1)}`; } return d + (z ? 'Z' : ''); };
/** Senarai n nombor rawak tetap, k lajur. */
const rnd = (s: number, n: number, k = 4) => { const r = mulberry32(s); return N(n).map(() => N(k).map(() => r())); };
const Stops = (s: string) => s.split(',').map((q, i) => { const [o, c, a] = q.trim().split(' '); return <stop key={i} offset={o} stopColor={c} stopOpacity={a ?? 1} />; });
const R: React.FC<{id: string; s: string; x?: number; y?: number; r?: number; u?: boolean}> = ({id, s, x = 0.5, y = 0.5, r = 0.5, u}) => <radialGradient id={id} cx={x} cy={y} r={r} gradientUnits={u ? 'userSpaceOnUse' : undefined}>{Stops(s)}</radialGradient>;
const Sv: React.FC<{bg: string; children: React.ReactNode}> = ({bg, children}) => <AbsoluteFill style={{background: bg}}><svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>{children}</svg></AbsoluteFill>;
const rot = (a: number, x = 0, y = 0) => `rotate(${a.toFixed(2)} ${x} ${y})`;
const tr = (x: number, y: number, s = 1, r = 0) => `translate(${x.toFixed(2)} ${y.toFixed(2)}) rotate(${r.toFixed(2)}) scale(${s.toFixed(4)})`;

/** roti saffron pusar S Sweden | berkembang dan berkilat dalam dulang | dulang besi | atas serong | pastel kapur | kuning kunyit | atas */
export const X0227SaffronBuns: React.FC = () => {
  const t = useT();
  const Bun: React.FC<{x: number; y: number; k: number; s: number; a: number}> = ({x, y, k, s, a}) => { const w = lp(44, 74, k), c1 = mix('#f3dc92', '#f0a81f', k), c2 = mix('#dcbc62', '#b8650f', k); const arm = (q: number) => P(N(34).map((i) => { const u = i / 33, b = u * TAU * 1.22, r = lp(8, 62, u) * lp(0.9, 1.06, k); return [q * (-92 + r * Math.cos(b + 0.6) * 1), q * (r * Math.sin(b + 0.6) * 0.95)]; }).concat([[q * -50, q * -30], [0, 0]]).slice(0, 34), false); const e = N(34).map((i) => { const u = i / 33, b = u * TAU * 1.22 + 0.6, r = lp(8, 62, u); return [-92 + r * Math.cos(b), r * 0.95 * Math.sin(b)]; }); const l = e[33], mid = [[l[0], l[1]], [0, 0], [-l[0], -l[1]]]; return <g transform={tr(x, y, s, a)}><g transform="translate(10 24)" opacity={0.5} fill="none" stroke="#0c0d12" strokeWidth={w + 18} strokeLinecap="round" strokeLinejoin="round"><path d={arm(1) + arm(-1)} /><path d={S(mid, false)} /></g>{[[c2, w + 10, 0], [c1, w - 6, -4], [mix('#fbeebb', '#ffd45e', k), w * 0.4, -13]].map(([c, ww, d], i) => <g key={i} transform={`translate(0 ${d})`} fill="none" stroke={String(c)} strokeWidth={+ww} strokeLinecap="round" strokeLinejoin="round" opacity={i === 2 ? 0.55 : 1}><path d={S(mid, false)} /><path d={arm(1) + arm(-1)} />{i === 1 && <path d={arm(1) + arm(-1)} stroke={c2} strokeWidth={5} transform={`translate(0 ${w * 0.3})`} opacity={0.5} />}</g>)}{[-92, 92].map((q) => <g key={q}><ellipse cx={q} cy={-6} rx={20} ry={17} fill="#3d1a10" /><path d={`M${q - 9} -11q9 -6 17 0`} stroke="#8a4a30" strokeWidth={4} fill="none" /></g>)}</g>; };
  return <Sv bg="#232633"><defs><R id="b" x={0.5} y={0.7} r={0.8} s="0 #454a60, .6 #2a2e3e, 1 #171923" /><R id="h" y={1} r={0.9} s="0 #ff9a3c .4, 1 #ff9a3c 0" /></defs><rect width={W} height={H} fill="url(#b)" />
    {rnd(3, 420, 4).map((q, i) => <path key={i} d={`M${q[0] * 1920} ${q[1] * 1080}l${8 + q[2] * 26} ${-4 - q[3] * 14}`} stroke={i % 2 ? '#8a92b8' : '#0d0f16'} strokeWidth={2.5} opacity={0.16} />)}
    <path d="M90 420H1830L1950 1110H-30Z" fill="#14161e" /><path d="M120 440H1800L1906 1090H14Z" fill="#33384a" stroke="#6b7391" strokeWidth={5} /><rect width={W} height={H} fill="url(#h)" opacity={0.6 + 0.15 * wave(t, 2)} />
    {[[420, 560, 0.92, -12], [960, 548, 0.92, 8], [1500, 560, 0.92, -6], [330, 860, 1.3, 10], [960, 860, 1.3, -8], [1590, 860, 1.3, 12]].map(([x, y, s, a], i) => { const d = i * 0.025, k = win(t, 0.08 + d, 0.46 + d, 0.72 + d, 0.84 + d); return <Bun key={i} x={x} y={y} s={s * (0.9 + 0.1 * k)} a={a} k={k} />; })}
    {N(6).map((i) => <path key={i} d={S(N(8).map((k) => [360 + i * 250 + 30 * Math.sin(k * 0.9 - TAU * (t * (1 + (i % 2)) + i * 0.3)), 430 - k * 50]), false)} stroke="#e9dcc8" strokeWidth={18} opacity={0.07 + 0.05 * win(t, 0.3, 0.5, 0.7, 0.9)} fill="none" strokeLinecap="round" />)}
    {rnd(9, 30, 3).map((q, i) => <path key={i} d={`M${200 + q[0] * 1500} ${470 + q[1] * 560}q10 -14 24 -6`} stroke="#e0481c" strokeWidth={4} fill="none" strokeLinecap="round" transform={rot(q[2] * 360, 200 + q[0] * 1500, 470 + q[1] * 560)} />)}
  </Sv>;
};
