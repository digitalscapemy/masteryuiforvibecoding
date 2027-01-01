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
const rot = (a: number, x = 0, y = 0) => `rotate(${a.toFixed(2)} ${x} ${y})`;
/** Salji/zarah: [x, y, saiz, opacity] jatuh berkala n butir. */
const fall = (t: number, s: number, n: number, x0 = 0, x1 = 1920, y0 = -20, y1 = 1100, sway = 30) => rnd(s, n, 5).map(([a, b, c, d, e]) => { const k = fr(b + t * (1 + Math.floor(d * 2))), q = Math.min(1, k * 8, (1 - k) * 8); return [lp(x0, x1, a) + sway * Math.sin(TAU * (t * (1 + Math.floor(e * 2)) + c)), lp(y0, y1, k), 1.5 + c * 4, q]; });
const Snow: React.FC<{p: number[][]; c?: string; k?: number; o?: number}> = ({p, c = '#fff', k = 1, o = 0.9}) => <g fill={c}>{p.map((q, i) => <circle key={i} cx={q[0].toFixed(1)} cy={q[1].toFixed(1)} r={(q[2] * k).toFixed(2)} opacity={(q[3] * o).toFixed(2)} />)}</g>;

/** biskut tingkap gula kaca | cahaya melalui gula berwarna, biskut bergilir | ambang tingkap | depan | kaca warna | permata | atas */
export const X0246SugarGlassCookies: React.FC = () => {
  const t = useT();
  const sun = 0.5 + 0.5 * wave(t, 1), K = [['M0 -210L70 -100H36L104 10H56L134 130H-134L-56 10H-104L-36 -100H-70Z', 'M0 -150L36 -94H14L64 -4H30L84 96H-84L-30 -4H-64L-14 -94H-36Z', '#1fa564', 330], [P(star(0, 0, 176, 82, 5)), P(star(0, 2, 118, 54, 5)), '#f2a71b', 730], ['M0 150C-190 20 -160 -140 -74 -140C-24 -140 0 -96 0 -70C0 -96 24 -140 74 -140C160 -140 190 20 0 150Z', 'M0 104C-132 8 -116 -96 -64 -96C-24 -96 0 -60 0 -26C0 -60 24 -96 64 -96C116 -96 132 8 0 104Z', '#d9224a', 1150], ['M-110 150V-40L0 -170L110 -40V150Z', 'M-66 106V-24L0 -102L66 -24V106Z', '#2f7fe0', 1560]] as [string, string, string, number][];
  const base = [130, 138, 132, 150];
  return <Sv bg="#bcdcee"><defs><G id="b" v s="0 #a7d0ea, .6 #e9f5fb, 1 #fff" /><R id="s" s="0 #fffbe2 .95, .3 #fff3c0 .4, 1 #fff3c0 0" /></defs><rect width={W} height={H} fill="url(#b)" />
    <circle cx={960} cy={420} r={700} fill="url(#s)" opacity={0.6 + 0.4 * sun} /><path d="M0 560Q260 470 560 550Q900 440 1240 550Q1560 470 1920 560V800H0Z" fill="#d9e9f2" />{N(14).map((i) => { const x = 60 + i * 140, h = 70 + ((i * 7) % 5) * 22; return <path key={i} d={`M${x} ${570 - h}L${x + 34} 580H${x - 34}Z`} fill="#8fb3bf" opacity={0.8} />; })}
    <Snow p={fall(t, 4, 80, 0, 1, -20, 800)} k={1.3} />
    <path d="M0 0H1920V44H0ZM930 0H990V800H930ZM0 0H44V800H0ZM1876 0H1920V800H1876Z" fill="#fffdf8" /><path d="M0 44H1920M930 0V800M990 0V800M44 0V800M1876 0V800" stroke="#cfd6d6" strokeWidth={5} />
    <rect y={780} width={W} height={300} fill="#f2e6d4" /><rect y={780} width={W} height={22} fill="#fffaf0" />
    {K.map(([o, i, c, x], n) => { const sway = (30 + 30 * sun), y = 786 - base[n]; return <g key={n}><g transform={`translate(${x} 800) matrix(1 0 ${-0.25 - (x - 960) / 1900} ${0.72 + 0.2 * sun} 0 0) translate(0 ${base[n]})`}><path d={o} fill="#a98e6c" opacity={0.42} /><path d={i} fill={c} opacity={0.5 + 0.3 * sun} /><path d={i} fill="#fff" opacity={0.25} transform="scale(.6)" /></g></g>; })}
    {K.map(([o, i, c, x], n) => { const y = 790 - base[n]; return <g key={n} transform={`translate(${x} ${y}) ${rot(3 * wave(t, 1, n * 0.23), 0, base[n])}`}><path d={o} fill="#8f5a26" stroke="#8f5a26" strokeWidth={16} strokeLinejoin="round" transform="translate(8 2)" /><path d={o} fill="#e5a95a" stroke="#e5a95a" strokeWidth={16} strokeLinejoin="round" /><path d={i} fill="#eaf6fb" /><path d={i} fill={c} opacity={0.78} /><path d={i} fill="#fff" opacity={0.1 + 0.28 * sun} transform="scale(.72) translate(-10 -12)" /><path d={i} fill="none" stroke="#b97a34" strokeWidth={8} strokeLinejoin="round" />{rnd(n + 3, 9, 3).map((q, k) => <circle key={k} cx={(q[0] - 0.5) * 80} cy={(q[1] - 0.3) * 90} r={3 + q[2] * 5} fill="#fff" opacity={0.5} />)}{rnd(n + 30, 30, 3).map((q, k) => { const b = q[0] * TAU; return <circle key={k} cx={140 * Math.cos(b)} cy={140 * Math.sin(b)} r={2.5} fill="#fff" opacity={0} />; })}<path d={o} fill="none" stroke="#fff3d6" strokeWidth={5} strokeDasharray="1 16" strokeLinecap="round" transform="scale(.94)" /></g>; })}
    {N(7).map((i) => <path key={i} d={`M960 420L${i * 360 - 300} 1080h${150}Z`} fill="#fff6cf" opacity={0.05 + 0.08 * sun} />)}
  </Sv>;
};
