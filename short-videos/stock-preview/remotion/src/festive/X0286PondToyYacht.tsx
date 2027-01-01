import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

const N = (n: number) => Array.from({length: n}, (_, i) => i);
const cl = (v: number, a = 0, b = 1) => Math.min(b, Math.max(a, v));
const fr = (v: number) => ((v % 1) + 1) % 1;
const lp = (a: number, b: number, k: number) => a + (b - a) * k;
const P = (pts: number[][], z = true) => 'M' + pts.map((p) => `${p[0].toFixed(1)} ${p[1].toFixed(1)}`).join('L') + (z ? 'Z' : '');
/** Lengkung licin Catmull-Rom melalui titik. */
const S = (p: number[][], z = true) => { const n = p.length, g = (i: number) => (z ? p[(i + n) % n] : p[cl(i, 0, n - 1)]); let d = `M${p[0][0].toFixed(1)} ${p[0][1].toFixed(1)}`; for (let i = 0; i < (z ? n : n - 1); i++) { const [a, b, c, e] = [g(i - 1), g(i), g(i + 1), g(i + 2)]; d += `C${(b[0] + (c[0] - a[0]) / 6).toFixed(1)} ${(b[1] + (c[1] - a[1]) / 6).toFixed(1)} ${(c[0] - (e[0] - b[0]) / 6).toFixed(1)} ${(c[1] - (e[1] - b[1]) / 6).toFixed(1)} ${c[0].toFixed(1)} ${c[1].toFixed(1)}`; } return d + (z ? 'Z' : ''); };
/** Titik bintang: n bucu, jejari luar/dalam, putaran rad. */
const star = (x: number, y: number, r: number, q: number, n = 5, a = 0) => N(n * 2).map((i) => { const w = a - Math.PI / 2 + (i * Math.PI) / n, k = i % 2 ? q : r; return [x + k * Math.cos(w), y + k * Math.sin(w)]; });
/** Senarai n nombor rawak tetap, k lajur. */
const rnd = (s: number, n: number, k = 4) => { const r = mulberry32(s); return N(n).map(() => N(k).map(() => r())); };
const Stops = (s: string) => s.split(',').map((q, i) => { const [o, c, a] = q.trim().split(' '); return <stop key={i} offset={o} stopColor={c} stopOpacity={a ?? 1} />; });
/** Gradient linear: s = "offset warna [opacity], ..."; v menegak; d = "x1 y1 x2 y2". */
const G: React.FC<{id: string; s: string; v?: boolean; d?: string; u?: boolean}> = ({id, s, v, d, u}) => { const [x1, y1, x2, y2] = d ? d.split(' ') : v ? [0, 0, 0, 1] : [0, 0, 1, 0]; return <linearGradient id={id} x1={x1} y1={y1} x2={x2} y2={y2} gradientUnits={u ? 'userSpaceOnUse' : undefined}>{Stops(s)}</linearGradient>; };
const Sv: React.FC<{bg: string; children: React.ReactNode}> = ({bg, children}) => <AbsoluteFill style={{background: bg}}><svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>{children}</svg></AbsoluteFill>;
/** Salji/zarah: [x, y, saiz, opacity] jatuh berkala n butir. */
const fall = (t: number, s: number, n: number, x0 = 0, x1 = 1920, y0 = -20, y1 = 1100, sway = 30) => rnd(s, n, 5).map(([a, b, c, d, e]) => { const k = fr(b + t * (1 + Math.floor(d * 2))), q = Math.min(1, k * 8, (1 - k) * 8); return [lp(x0, x1, a) + sway * Math.sin(TAU * (t * (1 + Math.floor(e * 2)) + c)), lp(y0, y1, k), 1.5 + c * 4, q]; });
const Snow: React.FC<{p: number[][]; c?: string; k?: number; o?: number}> = ({p, c = '#fff', k = 1, o = 0.9}) => <g fill={c}>{p.map((q, i) => <circle key={i} cx={q[0].toFixed(1)} cy={q[1].toFixed(1)} r={(q[2] * k).toFixed(2)} opacity={(q[3] * o).toFixed(2)} />)}</g>;

/** bot layar mainan | berlayar di kolam beriak | kolam taman musim sejuk | sisi | riak garis | biru abu, putih | atas */
export const X0286PondToyYacht: React.FC = () => {
  const t = useT();
  const x = 960 + 330 * wave(t, 1), y = 690 + 7 * wave(t, 3), d = Math.cos(TAU * t), rl = 5 * wave(t, 2, 0.1) + 4 * d, fl = 0.35 + 0.65 * Math.abs(d), sg = d >= 0 ? 1 : -1, sx = sg * (0.55 + 0.45 * Math.min(1, Math.abs(d) * 2.2));
  const Bt = <g><path d="M-170 0H176Q150 92 80 96H-110Q-160 80 -170 0Z" fill="#8f3a2e" /><path d="M-170 0H176L170 18H-168Z" fill="#fff3df" /><path d="M-150 46Q0 66 150 50" stroke="#6b251c" strokeWidth={5} fill="none" /><path d="M-166 -10H176V2H-170Z" fill="#c98d55" /><path d="M0 -10V-430" stroke="#a86f3c" strokeWidth={13} /><path d={`M14 -412Q${120 + 50 * fl} -220 ${176} -50Q90 -36 14 -44Z`} fill="#fff" /><path d={`M14 -412Q${120 + 50 * fl} -220 176 -50Q100 -130 14 -412Z`} fill="#dfe9ef" /><path d={`M-12 -380Q${-60 - 50 * fl} -200 -136 -46Q-70 -36 -12 -44Z`} fill="#f3d2c4" /><path d={`M0 -430l${54 + 6 * wave(t, 6)} 16l-54 18z`} fill="#d8483a" /><path d={P(star(70, -130, 28, 12))} fill="#d8483a" /></g>;
  return <Sv bg="#b9cdd6"><defs><G id="b" v s="0 #e6eef0, .5 #c9d9df, 1 #b5cad3" /><G id="w" v s="0 #a9c1cc, 1 #5f8496" /></defs><rect width={W} height={700} fill="url(#b)" />
    <circle cx={1420} cy={220} r={80} fill="#fff" opacity={0.75} /><path d="M0 520Q300 440 620 500Q960 430 1300 496Q1620 440 1920 510V640H0Z" fill="#a8bdc6" />{N(22).map((i) => { const px = 30 + i * 90, h = 90 + ((i * 53) % 90); return <g key={i} stroke="#8fa8b3" strokeWidth={6} strokeLinecap="round" fill="none"><path d={`M${px} 570V${570 - h}M${px} ${570 - h * 0.5}l-22 -34M${px} ${570 - h * 0.62}l24 -36M${px} ${570 - h * 0.8}l-14 -24`} /></g>; })}
    <path d="M0 560Q480 540 960 560T1920 556V620H0Z" fill="#eef4f6" /><rect y={606} width={W} height={474} fill="url(#w)" /><path d="M0 606H1920" stroke="#fff" strokeWidth={6} opacity={0.7} />
    <g transform={`translate(${x} ${y + 120}) scale(${sx} -0.62)`} opacity={0.3}>{Bt}</g>
    {N(13).map((i) => { const yy = 640 + i * i * 2.4 + i * 8; return <path key={i} d={S(N(13).map((q) => [q * 170 - 60, yy + (3 + i * 0.7) * Math.sin(q * 1.7 + i * 1.3 + TAU * t * (i % 2 ? 1 : -1))]), false)} stroke="#e3eef2" strokeWidth={2 + i * 0.25} fill="none" strokeDasharray={`${80 + i * 14} ${50 + ((i * 37) % 60)}`} opacity={0.65} />; })}
    {N(4).map((i) => { const k = fr(i / 4 + t * 3); return <ellipse key={i} cx={x - sg * 40} cy={y + 92} rx={190 + 260 * k} ry={16 + 40 * k} fill="none" stroke="#fff" strokeWidth={5 * (1 - k)} opacity={1 - k} />; })}<g transform={`translate(${x} ${y}) rotate(${rl}) scale(${sx} 1)`}>{Bt}</g><path d={`M${x - 190} ${y + 84}q50 -16 96 0t96 0t96 0t90 0v26h-378z`} fill="#8fb0be" opacity={0.9} />
    <g stroke="#6f6a62" fill="none" strokeLinecap="round"><path d="M-20 60Q200 40 420 110" strokeWidth={22} /><path d="M1940 30Q1760 60 1640 40" strokeWidth={16} />{N(11).map((i) => { const px = 30 + i * 38, q = 55 + i * 4.5, l = 170 + ((i * 67) % 190), s = 14 * wave(t, 1, i / 11); return <path key={i} d={`M${px} ${q}Q${px + 20 + s} ${q + l * 0.5} ${px + 8 + s * 2} ${q + l}`} strokeWidth={5} />; })}{N(6).map((i) => { const px = 1660 + i * 46, l = 110 + ((i * 71) % 120), s = 12 * wave(t, 1, i / 6); return <path key={i} d={`M${px} 48Q${px + 14 + s} ${48 + l * 0.5} ${px + s * 2} ${48 + l}`} strokeWidth={4.5} />; })}</g><Snow p={fall(t, 8, 60)} />
  </Sv>;
};
