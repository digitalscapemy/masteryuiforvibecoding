import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W} from '../lib';

const N = (n: number) => Array.from({length: n}, (_, i) => i);
const cl = (v: number, a = 0, b = 1) => Math.min(b, Math.max(a, v));
const fr = (v: number) => ((v % 1) + 1) % 1;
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

/** topi merah melompat sendiri | berbaris melompat meninggalkan lekuk | bukit salji | sisi | kartun ceria | merah, putih | atas */
export const X0311HoppingHats: React.FC = () => {
  const t = useT();
  const gy = (x: number) => 760 + 46 * Math.sin((x / 1920) * TAU * 1 - 0.6), n = 6, st = 420, hops = 2;
  return <Sv bg="#bfe3f5"><defs><G id="b" v s="0 #8fcdf0, .7 #e4f5fc, 1 #fff" /><G id="rd" d="0 0 1 1" s="0 #ff5f52, .5 #e0303a, 1 #a81528" /></defs><rect width={W} height={H} fill="url(#b)" />{[[0.1, 180, 1], [0.45, 280, 0.7], [0.8, 140, 0.85]].map(([p, y, s], i) => <g key={i} transform={tr(-260 + fr(p + t) * 2440, y, s)}><path d="M-150 30Q-190 -10 -130 -34Q-110 -90 -40 -70Q20 -120 76 -62Q150 -60 146 -10Q180 24 140 30Z" fill="#fff" opacity={0.9} /></g>)}
    <path d={P([...N(25).map((i) => [i * 80, 640 + 60 * Math.sin(i * 0.5 + 2)]), [1920, 1080], [0, 1080]])} fill="#cfe8f5" />{N(12).map((i) => { const x = 60 + i * 168, y = 640 + 60 * Math.sin((x / 80) * 0.5 + 2); return <g key={i} transform={tr(x, y + 10, 0.6 + (i % 3) * 0.16)}><path d="M0 -150L50 -60H26L66 10H-66L-26 -60H-50Z" fill="#5fa8a0" /><path d="M0 -150L32 -92L0 -104L-32 -92Z" fill="#fff" /></g>; })}
    <path d={P([...N(49).map((i) => [i * 40, gy(i * 40)]), [1920, 1080], [0, 1080]])} fill="#fff" /><path d={P([...N(49).map((i) => [i * 40, gy(i * 40) + 130 + 20 * Math.sin(i * 0.3)]), [1920, 1080], [0, 1080]])} fill="#e6f2f9" />
    {N(14).map((i) => { const x = i * 210 + 105 - 420, y = gy(x) + 20; return <g key={i}><ellipse cx={x} cy={y} rx={66} ry={14} fill="#c5dfee" /><path d={`M${x - 66} ${y + 2}A66 14 0 0 0 ${x + 66} ${y + 2}`} stroke="#fff" strokeWidth={6} fill="none" /></g>; })}
    {N(n).map((i) => { const hp = (t * 4 * 1) + i * 0.06, H0 = Math.floor(hp), f = hp - H0, base = ((i * st + 0) % 2520), k = cl((f - 0.2) / 0.6), e = k, X = (((i * 420 + (H0 + e - i * 0.06 + i * 0.06) * 210 * 3 / 1) % 2520) + 2520) % 2520 - 315, x = X, lift = Math.sin(k * Math.PI), y = gy(x) + 14 - 210 * lift, sq = f < 0.2 ? 0.24 * Math.sin((f / 0.2) * Math.PI) : f > 0.8 ? 0.26 * Math.sin(((f - 0.8) / 0.2) * Math.PI) : -0.1 * lift, sz = [1, 0.8, 1.1, 0.72, 0.92, 0.84, 1][i], tp = 24 * Math.cos(k * Math.PI) * (k > 0 && k < 1 ? 1 : 0); return <g key={i}><ellipse cx={x} cy={gy(x) + 22} rx={(90 - 30 * lift) * sz} ry={13} fill="#a9cbdf" opacity={0.7} /><g transform={`translate(${x} ${y}) scale(${sz * (1 + sq)} ${sz * (1 - sq)})`}><path d={`M-100 -30Q-96 -150 -20 -210Q${50} -250 ${110 - tp * 1.4} ${-190 - tp * 2.4}L${100 - tp * 1.2} ${-160 - tp * 2}Q90 -90 100 -30Z`} fill="url(#rd)" /><path d="M-70 -70Q-60 -150 0 -190" stroke="#ff9c8f" strokeWidth={11} fill="none" strokeLinecap="round" opacity={0.7} /><circle cx={118 - tp * 1.5} cy={-172 - tp * 2.5} r={34} fill="#fff" /><circle cx={110 - tp * 1.5} cy={-180 - tp * 2.5} r={14} fill="#f0f6fa" />{N(9).map((q) => <circle key={q} cx={-104 + q * 26} cy={-20 + 4 * Math.sin(q * 2)} r={30} fill="#fff" />)}<path d="M-120 4Q0 26 120 4" stroke="#dbe8f0" strokeWidth={9} fill="none" strokeLinecap="round" /></g>{f < 0.22 && N(6).map((q) => <circle key={q} cx={x + (q - 2.5) * 40 * (1 + f * 3)} cy={gy(x) + 10 - Math.sin((f / 0.22) * Math.PI) * 40} r={9} fill="#fff" stroke="#cfe3ef" strokeWidth={3} />)}</g>; })}
    <Snow p={fall(t, 5, 60)} k={1.4} />
  </Sv>;
};
