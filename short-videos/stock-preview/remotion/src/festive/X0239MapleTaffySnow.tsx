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
/** Senarai n nombor rawak tetap, k lajur. */
const rnd = (s: number, n: number, k = 4) => { const r = mulberry32(s); return N(n).map(() => N(k).map(() => r())); };
const Stops = (s: string) => s.split(',').map((q, i) => { const [o, c, a] = q.trim().split(' '); return <stop key={i} offset={o} stopColor={c} stopOpacity={a ?? 1} />; });
/** Gradient linear: s = "offset warna [opacity], ..."; v menegak; d = "x1 y1 x2 y2". */
const G: React.FC<{id: string; s: string; v?: boolean; d?: string; u?: boolean}> = ({id, s, v, d, u}) => { const [x1, y1, x2, y2] = d ? d.split(' ') : v ? [0, 0, 0, 1] : [0, 0, 1, 0]; return <linearGradient id={id} x1={x1} y1={y1} x2={x2} y2={y2} gradientUnits={u ? 'userSpaceOnUse' : undefined}>{Stops(s)}</linearGradient>; };
const Sv: React.FC<{bg: string; children: React.ReactNode}> = ({bg, children}) => <AbsoluteFill style={{background: bg}}><svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>{children}</svg></AbsoluteFill>;
const tr = (x: number, y: number, s = 1, r = 0) => `translate(${x.toFixed(2)} ${y.toFixed(2)}) rotate(${r.toFixed(2)}) scale(${s.toFixed(4)})`;
/** Salji/zarah: [x, y, saiz, opacity] jatuh berkala n butir. */
const fall = (t: number, s: number, n: number, x0 = 0, x1 = 1920, y0 = -20, y1 = 1100, sway = 30) => rnd(s, n, 5).map(([a, b, c, d, e]) => { const k = fr(b + t * (1 + Math.floor(d * 2))), q = Math.min(1, k * 8, (1 - k) * 8); return [lp(x0, x1, a) + sway * Math.sin(TAU * (t * (1 + Math.floor(e * 2)) + c)), lp(y0, y1, k), 1.5 + c * 4, q]; });
const Snow: React.FC<{p: number[][]; c?: string; k?: number; o?: number}> = ({p, c = '#fff', k = 1, o = 0.9}) => <g fill={c}>{p.map((q, i) => <circle key={i} cx={q[0].toFixed(1)} cy={q[1].toFixed(1)} r={(q[2] * k).toFixed(2)} opacity={(q[3] * o).toFixed(2)} />)}</g>;

/** sirap maple dituang atas salji | reben sirap mengalir membentuk gelung, batang bergolek | hutan maple | atas serong | low-poly | putih, amber | atas */
export const X0239MapleTaffySnow: React.FC = () => {
  const t = useT();
  const k = win(t, 0.06, 0.56, 0.8, 0.96), M = 220, rp = (u: number) => { const a = u * TAU * 9; return [460 + u * 980 + 86 * Math.sin(a), 800 + 64 * Math.cos(a) * 0.62 + 12 * Math.sin(u * 7)]; };
  const n = Math.max(2, Math.floor(M * cl(t < 0.7 ? k : 1))), pts = N(n).map((i) => rp(i / M)), fade = t < 0.7 ? cl(k * 60) : k, tip = rp(Math.min(1, k)), on = win(t, 0.03, 0.06, 0.55, 0.58), px = tip[0], py = lp(-260, 0, win(t, 0, 0.05, 0.58, 0.68));
  const tri = (x: number, y: number, s: number, c: string[], i: number) => <g key={i} transform={tr(x, y, s)}><path d="M-26 0L-20 -420H0V0Z" fill={c[0]} /><path d="M0 0V-420H18L28 0Z" fill={c[1]} /><path d="M-6 -260L-120 -380L-112 -392L-4 -300ZM4 -220L110 -350L120 -338L8 -180Z" fill={c[1]} />{[[-190, -430], [-90, -560], [60, -600], [170, -470], [0, -430]].map(([a, b], j) => <g key={j} transform={`translate(${a} ${b})`}><path d="M-100 40L-40 -80L40 -90L0 20Z" fill={c[2]} /><path d="M40 -90L110 0L60 80L0 20Z" fill={c[3]} /><path d="M-100 40L0 20L60 80L-30 90Z" fill={c[4]} /></g>)}</g>;
  return <Sv bg="#cfe3f2"><defs><G id="b" v s="0 #8fb9dc, .6 #dcecf6, 1 #fdf2e2" /><G id="sy" v s="0 #ffb84a, .5 #d97a16, 1 #a84d08" /></defs><rect width={W} height={H} fill="url(#b)" />
    <path d="M0 470L240 380L420 440L700 350L980 450L1240 360L1560 440L1920 370V700H0Z" fill="#a9c8df" /><path d="M240 380L420 440L330 560L120 560ZM700 350L980 450L820 560ZM1240 360L1560 440L1380 560Z" fill="#c2d9ea" />
    {[[120, 620, 0.62], [420, 600, 0.5], [1480, 600, 0.52], [1790, 630, 0.66], [700, 590, 0.4], [1230, 590, 0.42]].map(([x, y, s], i) => tri(x, y, s, ['#8a6a58', '#6f5346', '#e8eef4', '#c5d6e4', '#f8fbfd'], i))}
    <path d="M0 600L320 560L760 590L1180 556L1560 596L1920 560V1080H0Z" fill="#eef5fa" /><path d="M0 600L320 560L760 590L400 700ZM1180 556L1560 596L1300 720L760 590Z" fill="#ffffff" /><path d="M0 1080L0 820L260 940L700 1000L1200 960L1620 1010L1920 860V1080Z" fill="#cfe0ec" /><path d="M260 940L700 1000L420 1080H60ZM1200 960L1620 1010L1400 1080H980Z" fill="#dfeaf3" />
    <g transform={tr(1690, 720)}><path d="M-70 0L-58 -120H58L70 0L40 20H-40Z" fill="#9aa9b5" /><path d="M0 -120H58L70 0L40 20H0Z" fill="#7b8a97" /><path d="M-64 -118Q0 -200 64 -118" stroke="#55636f" strokeWidth={8} fill="none" /><ellipse cy={-120} rx={60} ry={14} fill="#d97a16" /></g>
    <g opacity={fade}><path d={P(pts.map((p) => [p[0] + 6, p[1] + 14]), false)} stroke="#a9bfd0" strokeWidth={40} fill="none" strokeLinecap="round" strokeLinejoin="round" /><path d={P(pts, false)} stroke="#9a4707" strokeWidth={34} fill="none" strokeLinecap="round" strokeLinejoin="round" /><path d={P(pts.map((p) => [p[0], p[1] - 3]), false)} stroke="#e58a1e" strokeWidth={24} fill="none" strokeLinecap="round" strokeLinejoin="round" /><path d={P(pts.map((p) => [p[0] - 3, p[1] - 9]), false)} stroke="#ffd184" strokeWidth={6} fill="none" strokeLinecap="round" strokeLinejoin="round" /></g>
    {on > 0.02 && <path d={`M${px - 9 * on} ${388 + py}Q${px - 7} 600 ${px - 11 * on} ${tip[1]}H${px + 11 * on}Q${px + 7} 600 ${px + 9 * on} ${388 + py}Z`} fill="#e58a1e" />}
    <g transform={`translate(${px} ${384 + py}) rotate(${-34 * on - 4})`}><path d="M0 0L-30 -34L-60 -30V60L-20 90H150L190 50V-60H20Z" fill="#c4774a" transform="translate(20 -30)" /><path d="M20 -90H210L170 -40V60L170 60H130L90 -60Z" fill="#e09a6c" /><path d="M210 -60Q300 -60 290 10Q280 60 205 50" stroke="#8a4a28" strokeWidth={20} fill="none" /><path d="M20 -90H210L196 -72H30Z" fill="#8a3f08" /></g>
    {[[-60, 560, -14], [0, 620, 10]].map(([x, y, a], i) => <g key={i} transform={tr(330 + x, y + 380, 1, a)}><path d="M0 0V-170" stroke="#e7c793" strokeWidth={16} strokeLinecap="round" /><path d="M-26 -120Q-36 -190 0 -206Q36 -190 26 -120Q0 -104 -26 -120Z" fill="#d97a16" /><path d="M-26 -140Q0 -126 27 -146M-28 -164Q0 -150 28 -170" stroke="#9a4707" strokeWidth={6} fill="none" /><path d="M-14 -176Q-10 -190 2 -194" stroke="#ffd184" strokeWidth={6} fill="none" strokeLinecap="round" /></g>)}
    <Snow p={fall(t, 7, 70)} o={0.9} />
  </Sv>;
};
