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

/** sepasang but hitam berjalan sendiri | melangkah, tapak tertinggal | salji petang | sisi | papercut bayang | ungu senja, hitam | atas */
export const X0312WalkingBoots: React.FC = () => {
  const t = useT();
  const n = 4, sl = 420, W0 = t * n, per = 2 * sl, foot = (o: number) => { const u = W0 / 2 + o, k = Math.floor(u), f = u - k, m = cl(f / 0.5), e = m * m * (3 - 2 * m), x = (k + e) * per; return {x, l: Math.sin(m * Math.PI), m, f}; }, bodyX = W0 * sl, L = foot(0), R0 = foot(0.5), sx = (x: number) => 960 + x - bodyX - sl * 0.25;
  const Bt = (x: number, y: number, a: number, c: string[], s: number) => <g transform={`translate(${x} ${y}) rotate(${a})`}><path d="M-74 -330H60V-130Q66 -96 130 -84Q190 -70 186 -14V6H-84Q-90 -60 -74 -130Z" fill={c[0]} /><path d="M-74 -330H-30V-120Q-34 -50 -30 6H-84Q-90 -60 -74 -130Z" fill={c[1]} /><path d="M-88 -4H188V22H-88Z" fill={c[2]} /><path d="M-88 22H-20V34H-88Z" fill={c[2]} /><path d="M86 -66Q140 -58 160 -34" stroke={c[3]} strokeWidth={11} fill="none" strokeLinecap="round" /><path d="M20 -300V-170" stroke={c[3]} strokeWidth={9} strokeLinecap="round" opacity={0.7} /><path d="M-80 -150H64V-118H-80Z" fill={c[2]} /><rect x={-10} y={-158} width={44} height={48} rx={6} fill="none" stroke="#ffcf6b" strokeWidth={9} />{N(7).map((i) => <circle key={i} cx={-78 + i * 24} cy={-336 + 5 * Math.sin(i * 2)} r={31} fill={s ? '#fff' : '#e4d8f0'} />)}</g>;
  const wr = (x: number, p: number) => ((x % p) + p) % p;
  return <Sv bg="#4a2f78"><defs><G id="b" v s="0 #2b1c5c, .5 #7a4a9c, .85 #e58aa4, 1 #ffc09a" /></defs><rect width={W} height={H} fill="url(#b)" /><circle cx={1480} cy={520} r={130} fill="#ffe0b8" /><circle cx={1480} cy={520} r={200} fill="#ffe0b8" opacity={0.2} />
    {[[0.5, 620, '#6b4596', 7, 0.9], [1, 700, '#4f3380', 6, 1.2]].map(([v, y, c, m, s], j) => { const p = 1680 * 1; const off = bodyX * +v; return <g key={j}><path d={P([...N(49).map((i) => [i * 40, +y + 26 * Math.sin(((i * 40 + off) / 840) * TAU) + 12 * Math.sin(((i * 40 + off) / 840) * TAU * 3)]), [1920, 1080], [0, 1080]])} fill={String(c)} />{N(18).map((i) => { const x = wr(i * 280 - off, 1680 * 3) - 200, k = i % 6; return <path key={i} d="M0 -210L52 -110H28L74 -20H34L90 50H-90L-34 -20H-74L-28 -110H-52Z" fill={String(c)} transform={tr(x, +y + 20, +s * (0.7 + (k % 3) * 0.2))} />; })}</g>; })}
    <path d="M0 800Q480 770 960 800T1920 790V1080H0Z" fill="#efe4f7" /><path d="M0 812Q480 782 960 812T1920 802" stroke="#fff" strokeWidth={9} fill="none" />
    {N(9).map((i) => { const far = i % 2 === 1, k = Math.floor(W0 / 2 + (far ? 0.5 : 0)) - Math.floor(i / 2), x = sx(k * per - (far ? 0 : 0)) + 0, fx = x; return fx < sx((far ? R0 : L).x) + 5 ? <g key={i} transform={`translate(${fx} ${far ? 868 : 930}) skewX(-20)`} opacity={cl((fx + 300) / 300)}><ellipse cx={80} rx={72} ry={17} fill="#b9a2d4" /><ellipse cx={-46} rx={40} ry={14} fill="#b9a2d4" /><path d="M10 10A72 17 0 0 0 150 6" stroke="#fff" strokeWidth={5} fill="none" /></g> : null; })}
    {[[R0, 868, ['#3a2a58', '#2c1f46', '#1f1534', '#7a66a8'], 0], [L, 930, ['#2b2140', '#1e1630', '#120c20', '#8f7cc0'], 1]].map(([F, y, c, s], i) => { const f = F as typeof L, x = sx(f.x), yy = +(y as number) - 96 * f.l, a = f.m < 1 ? 26 * Math.sin(f.m * TAU) * (f.m < 0.5 ? 1 : 0.7) : 0; return <g key={i}><ellipse cx={x + 50} cy={+(y as number) + 16} rx={150 - 40 * f.l} ry={18} fill="#8f74b5" opacity={0.5} />{Bt(x, yy, a, c as string[], s as number)}{f.m > 0 && f.m < 0.5 && N(6).map((q) => <circle key={q} cx={x - 90 - q * 24 * f.m * 2} cy={+(y as number) - 50 * Math.sin(f.m * TAU) - q * 7} r={10 - q} fill="#fff" opacity={1 - f.m * 2} />)}</g>; })}
    <path d="M0 1000Q500 960 1000 1004T1920 990V1080H0Z" fill="#fff" /><Snow p={fall(t, 9, 80)} k={1.3} />
  </Sv>;
};
