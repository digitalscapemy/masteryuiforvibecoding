import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

const N = (n: number) => Array.from({length: n}, (_, i) => i);
const fr = (v: number) => ((v % 1) + 1) % 1;
const lp = (a: number, b: number, k: number) => a + (b - a) * k;
const P = (pts: number[][], z = true) => 'M' + pts.map((p) => `${p[0].toFixed(1)} ${p[1].toFixed(1)}`).join('L') + (z ? 'Z' : '');
/** Titik bintang: n bucu, jejari luar/dalam, putaran rad. */
const star = (x: number, y: number, r: number, q: number, n = 5, a = 0) => N(n * 2).map((i) => { const w = a - Math.PI / 2 + (i * Math.PI) / n, k = i % 2 ? q : r; return [x + k * Math.cos(w), y + k * Math.sin(w)]; });
/** Senarai n nombor rawak tetap, k lajur. */
const rnd = (s: number, n: number, k = 4) => { const r = mulberry32(s); return N(n).map(() => N(k).map(() => r())); };
const Stops = (s: string) => s.split(',').map((q, i) => { const [o, c, a] = q.trim().split(' '); return <stop key={i} offset={o} stopColor={c} stopOpacity={a ?? 1} />; });
/** Gradient linear: s = "offset warna [opacity], ..."; v menegak; d = "x1 y1 x2 y2". */
const G: React.FC<{id: string; s: string; v?: boolean; d?: string; u?: boolean}> = ({id, s, v, d, u}) => { const [x1, y1, x2, y2] = d ? d.split(' ') : v ? [0, 0, 0, 1] : [0, 0, 1, 0]; return <linearGradient id={id} x1={x1} y1={y1} x2={x2} y2={y2} gradientUnits={u ? 'userSpaceOnUse' : undefined}>{Stops(s)}</linearGradient>; };
const R: React.FC<{id: string; s: string; x?: number; y?: number; r?: number; u?: boolean}> = ({id, s, x = 0.5, y = 0.5, r = 0.5, u}) => <radialGradient id={id} cx={x} cy={y} r={r} gradientUnits={u ? 'userSpaceOnUse' : undefined}>{Stops(s)}</radialGradient>;
const Sv: React.FC<{bg: string; children: React.ReactNode}> = ({bg, children}) => <AbsoluteFill style={{background: bg}}><svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>{children}</svg></AbsoluteFill>;
const tr = (x: number, y: number, s = 1, r = 0) => `translate(${x.toFixed(2)} ${y.toFixed(2)}) rotate(${r.toFixed(2)}) scale(${s.toFixed(4)})`;
/** Salji/zarah: [x, y, saiz, opacity] jatuh berkala n butir. */
const fall = (t: number, s: number, n: number, x0 = 0, x1 = 1920, y0 = -20, y1 = 1100, sway = 30) => rnd(s, n, 5).map(([a, b, c, d, e]) => { const k = fr(b + t * (1 + Math.floor(d * 2))), q = Math.min(1, k * 8, (1 - k) * 8); return [lp(x0, x1, a) + sway * Math.sin(TAU * (t * (1 + Math.floor(e * 2)) + c)), lp(y0, y1, k), 1.5 + c * 4, q]; });
const Snow: React.FC<{p: number[][]; c?: string; k?: number; o?: number}> = ({p, c = '#fff', k = 1, o = 0.9}) => <g fill={c}>{p.map((q, i) => <circle key={i} cx={q[0].toFixed(1)} cy={q[1].toFixed(1)} r={(q[2] * k).toFixed(2)} opacity={(q[3] * o).toFixed(2)} />)}</g>;

/** giring dan rusa melintasi bulan purnama | rusa berlari di udara | langit malam atas pekan | jauh | siluet | biru, kuning pucat | atas */
export const X0301SleighAcrossMoon: React.FC = () => {
  const t = useT();
  const k = t, X = -700 + k * 3500, arc = (x: number) => 480 - 90 * Math.sin((x / 1920) * Math.PI) + 10 * wave(t, 3, x / 2400), Rd = (x: number, i: number) => { const y = arc(x), g = TAU * (t * 9 + i * 0.27), a = Math.sin(g), b = Math.sin(g + 2.2), sl = ((arc(x + 20) - arc(x - 20)) / 40) * 57; return <g key={i} transform={`translate(${x} ${y}) rotate(${sl - 6})`}><g stroke="#0c1536" strokeWidth={8} fill="none" strokeLinecap="round" strokeLinejoin="round"><path d={`M28 -30L${46 + 22 * a} ${-4}L${40 + 40 * a} ${20 - 8 * a}M22 -30L${36 + 24 * b} -2L${32 + 40 * b} ${20 - 8 * b}`} /><path d={`M-44 -32L${-54 + 22 * b} -4L${-66 + 36 * b} ${18 - 8 * b}M-50 -32L${-58 + 22 * a} -6L${-74 + 36 * a} ${16 - 8 * a}`} /></g><path d="M-62 -52Q-60 -70 -30 -66H20Q44 -70 62 -102L76 -114L104 -100L100 -90L78 -84Q62 -46 34 -28Q-10 -18 -52 -30Q-66 -40 -62 -52Z" fill="#0c1536" /><path d="M72 -110Q52 -130 56 -156M60 -132L40 -146M58 -146L74 -166M80 -112Q84 -136 104 -150M86 -130L78 -152M94 -142L116 -144M-60 -50L-74 -62" stroke="#0c1536" strokeWidth={5.5} fill="none" strokeLinecap="round" /></g>; };
  const sx = X - 470, sy = arc(sx), sl = ((arc(sx + 20) - arc(sx - 20)) / 40) * 57;
  return <Sv bg="#101c4a"><defs><G id="b" v s="0 #0b1440, .55 #20408c, 1 #5f8fd0" /><R id="m" x={0.42} y={0.4} s="0 #fffdf0, .7 #fff0bf, 1 #f5d98c" /><R id="g" s=".4 #fff0bf .5, .7 #cfe0ff .15, 1 #cfe0ff 0" /></defs><rect width={W} height={H} fill="url(#b)" />{rnd(3, 90, 4).map((q, i) => <circle key={i} cx={q[0] * 1920} cy={q[1] * 760} r={1.2 + q[2] * 2.6} fill="#fff" opacity={0.5 + 0.45 * wave(t, 1 + (i % 3), q[3])} />)}
    <circle cx={1180} cy={430} r={560} fill="url(#g)" /><circle cx={1180} cy={430} r={290} fill="url(#m)" />{[[1080, 340, 46], [1260, 300, 30], [1290, 500, 58], [1120, 540, 34], [1180, 430, 22]].map(([x, y, r], i) => <circle key={i} cx={x} cy={y} r={r} fill="#e8cd80" opacity={0.45} />)}
    {[[0.1, 560, 1.2], [0.6, 610, 1.5]].map(([p, y, s], i) => <g key={i} transform={tr(-400 + fr(p + t) * 2720, y, s)} opacity={0.3}><path d="M-220 20Q-240 -10 -160 -20Q-120 -60 -40 -40Q30 -80 90 -34Q200 -40 230 10Q160 30 -220 20Z" fill="#dfeaff" /></g>)}
    <g>{[0, 1, 2, 3].map((i) => Rd(X - i * 128, i))}<path d={P(N(24).map((i) => { const x = X + 60 - i * 21; return [x, arc(x) - 46 + 8 * Math.sin(i * 1.1)]; }), false)} stroke="#0c1536" strokeWidth={4} fill="none" /><g transform={`translate(${sx} ${sy}) rotate(${sl})`}><path d="M-110 -96Q-130 -50 -90 -26H50Q84 -30 86 -72Q66 -62 50 -74Q20 -86 -40 -74Q-80 -66 -84 -100Q-96 -118 -110 -96Z" fill="#0c1536" /><path d="M-110 10H70Q104 6 104 -24M-70 8V-28M40 8V-28" stroke="#0c1536" strokeWidth={8} fill="none" strokeLinecap="round" /><path d="M-92 -76Q-110 -160 -50 -172Q10 -160 4 -76ZM-12 -76V-124H38V-76Z" fill="#0c1536" /><path d="M-54 -170L-70 -190M-54 -170L-40 -192" stroke="#0c1536" strokeWidth={8} strokeLinecap="round" /></g></g>
    {rnd(9, 60, 5).map((q, i) => { const d = q[0] * 620, x = sx - 90 - d; return <path key={i} d={P(star(x, arc(x) - 10 + (q[1] - 0.5) * 90 * (0.3 + d / 500), (4 + q[2] * 11) * (1 - d / 700), 2, 4, t * 6))} fill="#ffe9a0" opacity={(1 - d / 640) * (0.5 + 0.5 * wave(t, 6, q[3]))} />; })}
    <path d="M0 880Q480 800 960 870T1920 850V1080H0Z" fill="#2c4c94" />{[[90, 1], [230, 0.8], [420, 1.1], [610, 0.85], [800, 1], [1010, 0.9], [1190, 1.15], [1400, 0.85], [1590, 1.05], [1790, 0.9]].map(([x, s], i) => <g key={i} transform={tr(x, 960 - (i % 3) * 18, s)}><path d="M-70 60V-40L0 -100L70 -40V60Z" fill="#152556" /><path d="M-90 -28L0 -112L90 -28L76 -12L0 -80L-76 -12Z" fill="#dce8ff" /><path d="M30 -76V-120H52V-58Z" fill="#152556" />{[[-40, -14], [14, -14], [-40, 22]].map(([a, b], j) => <rect key={j} x={a} y={b} width={24} height={24} fill="#ffd76b" opacity={0.7 + 0.3 * wave(t, 1 + (j % 2), i * 0.13)} />)}{N(3).map((j) => { const q = fr(j / 3 + t * 2 + i * 0.17); return <circle key={j} cx={42 + 20 * q} cy={-124 - 90 * q} r={6 + 14 * q} fill="#dce8ff" opacity={0.35 * (1 - q)} />; })}</g>)}<path d="M0 1010Q500 960 1000 1016T1920 1000V1080H0Z" fill="#eef4ff" />
    <Snow p={fall(t, 11, 70)} />
  </Sv>;
};
