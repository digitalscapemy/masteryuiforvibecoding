import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W} from '../lib';

const N = (n: number) => Array.from({length: n}, (_, i) => i);
const cl = (v: number, a = 0, b = 1) => Math.min(b, Math.max(a, v));
const fr = (v: number) => ((v % 1) + 1) % 1;
/** Peralihan licin 0..1 dari a ke b. */
const seg = (t: number, a: number, b: number) => { const k = cl((t - a) / (b - a)); return k * k * (3 - 2 * k); };
const lp = (a: number, b: number, k: number) => a + (b - a) * k;
/** Senarai n nombor rawak tetap, k lajur. */
const rnd = (s: number, n: number, k = 4) => { const r = mulberry32(s); return N(n).map(() => N(k).map(() => r())); };
const Stops = (s: string) => s.split(',').map((q, i) => { const [o, c, a] = q.trim().split(' '); return <stop key={i} offset={o} stopColor={c} stopOpacity={a ?? 1} />; });
/** Gradient linear: s = "offset warna [opacity], ..."; v menegak; d = "x1 y1 x2 y2". */
const G: React.FC<{id: string; s: string; v?: boolean; d?: string; u?: boolean}> = ({id, s, v, d, u}) => { const [x1, y1, x2, y2] = d ? d.split(' ') : v ? [0, 0, 0, 1] : [0, 0, 1, 0]; return <linearGradient id={id} x1={x1} y1={y1} x2={x2} y2={y2} gradientUnits={u ? 'userSpaceOnUse' : undefined}>{Stops(s)}</linearGradient>; };
const Sv: React.FC<{bg: string; children: React.ReactNode}> = ({bg, children}) => <AbsoluteFill style={{background: bg}}><svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>{children}</svg></AbsoluteFill>;
const rot = (a: number, x = 0, y = 0) => `rotate(${a.toFixed(2)} ${x} ${y})`;
const tr = (x: number, y: number, s = 1, r = 0) => `translate(${x.toFixed(2)} ${y.toFixed(2)}) rotate(${r.toFixed(2)}) scale(${s.toFixed(4)})`;
/** Salji/zarah: [x, y, saiz, opacity] jatuh berkala n butir. */
const fall = (t: number, s: number, n: number, x0 = 0, x1 = 1920, y0 = -20, y1 = 1100, sway = 30) => rnd(s, n, 5).map(([a, b, c, d, e]) => { const k = fr(b + t * (1 + Math.floor(d * 2))), q = Math.min(1, k * 8, (1 - k) * 8); return [lp(x0, x1, a) + sway * Math.sin(TAU * (t * (1 + Math.floor(e * 2)) + c)), lp(y0, y1, k), 1.5 + c * 4, q]; });
const Snow: React.FC<{p: number[][]; c?: string; k?: number; o?: number}> = ({p, c = '#fff', k = 1, o = 0.9}) => <g fill={c}>{p.map((q, i) => <circle key={i} cx={q[0].toFixed(1)} cy={q[1].toFixed(1)} r={(q[2] * k).toFixed(2)} opacity={(q[3] * o).toFixed(2)} />)}</g>;

/** barisan penguin menghulur hadiah | hadiah berpindah dari penguin ke penguin | tebing ais | sisi | flat comel | biru, hitam, oren | atas */
export const X0345PenguinBucketBrigade: React.FC = () => {
  const t = useT();
  const n = 7, sp = 290, u = fr(t * 4), e = seg(u, 0.25, 0.85), pc = [['#ff5a5f', '#fff'], ['#ffc43d', '#e5383b'], ['#3fb8a0', '#fff'], ['#8f6fe0', '#ffc43d']], kk = Math.floor(t * 4), ln = (i: number) => lp(-1, 1, e) * (i % 1 === 0 ? 1 : 1);
  return <Sv bg="#9fd8ee"><defs><G id="b" v s="0 #6fc0e4, .6 #cfeef8, 1 #fff" /><G id="se" v s="0 #3f9fc8, 1 #1f6f9f" /></defs><rect width={W} height={H} fill="url(#b)" /><circle cx={420} cy={230} r={90} fill="#fff6d0" />{[[0.15, 200, 1], [0.6, 290, 0.8]].map(([p, y, s], i) => <path key={i} d="M-150 30Q-190 -8 -126 -30Q-110 -88 -40 -68Q16 -116 72 -60Q146 -58 144 -8Q176 26 130 30Z" fill="#fff" opacity={0.85} transform={tr(-260 + fr(p + t) * 2440, y, s)} />)}
    <path d="M1240 560L1380 330L1480 430L1600 250L1780 470L1880 400L1990 560ZM-60 560L60 420L160 490L270 360L430 560Z" fill="#e6f6fc" /><path d="M1380 330L1480 430L1420 560H1300ZM1600 250L1780 470L1700 560H1560ZM270 360L430 560H220Z" fill="#bfe2f0" /><rect y={550} width={W} height={200} fill="url(#se)" />{N(12).map((i) => <path key={i} d={`M${fr(i * 0.37 + t) * 2200 - 140} ${580 + (i % 5) * 32}h${70 + (i % 3) * 40}`} stroke="#bfe8f5" strokeWidth={6} strokeLinecap="round" opacity={0.7} />)}<path d="M0 760L180 716L420 744L700 708L980 742L1280 706L1560 738L1920 700V1080H0Z" fill="#f4fbfe" /><path d="M0 760L180 716L420 744L700 708L980 742L1280 706L1560 738L1920 700V724L1560 762L1280 730L980 766L700 732L420 768L180 740L0 784Z" fill="#c9e6f2" />
    {N(n + 1).map((i) => { const x = -40 + i * sp, od = i % 2, sw = (od ? -1 : 1) * Math.cos(Math.PI * (e + (kk % 2))) * 1, L = -sw, tl = 10 * L, bo = 8 * Math.sin(e * Math.PI); const ax = L * 84, arm = (s: number) => `M${s * 66} -210Q${s * 80 + ax * 0.5} -150 ${ax + s * 40} -152`; const hold = true; return <g key={i} transform={`translate(${x} 950)`}><ellipse cy={6} rx={92} ry={13} fill="#a9cfe0" opacity={0.8} /><path d="M-64 0Q-64 -26 -34 -26Q-8 -26 -8 0ZM8 0Q8 -26 34 -26Q64 -26 64 0Z" fill="#ff9a2e" /><g transform={`translate(0 ${-bo}) rotate(${tl * 0.7})`}><path d="M-84 -60Q-96 -330 0 -336Q96 -330 84 -60Q60 -14 0 -14Q-60 -14 -84 -60Z" fill="#24304f" /><path d="M-58 -62Q-66 -200 -46 -232Q-50 -292 -20 -292Q-4 -290 0 -272Q4 -290 20 -292Q50 -292 46 -232Q66 -200 58 -62Q40 -26 0 -26Q-40 -26 -58 -62Z" fill="#fff" /><g transform={`translate(${L * 12} 0)`}><circle cx={-22} cy={-250} r={8} fill="#1a1a2e" /><circle cx={22} cy={-250} r={8} fill="#1a1a2e" /><path d="M-15 -234H15L0 -214Z" fill="#ff9a2e" /></g>{i % 3 === 0 && <g><path d="M-76 -288Q0 -320 76 -288L70 -310Q50 -372 0 -374Q-50 -372 -70 -310Z" fill="#e5383b" /><path d="M-80 -284Q0 -318 80 -284L78 -304Q0 -336 -78 -304Z" fill="#fff" /><circle cy={-378} r={17} fill="#fff" /></g>}{i % 3 === 1 && <path d="M-76 -196Q0 -160 76 -196L78 -170Q0 -134 -78 -170Z" fill="#3fb8a0" />}{i % 3 === 2 && <path d="M-60 -262A62 62 0 0 1 60 -262" stroke="#ffc43d" strokeWidth={11} fill="none" />}</g></g>; })}
    {N(n + 2).filter((i) => (i + kk) % 2 === 1).map((i) => { const x0 = -40 + (i - 1) * sp, x = lp(x0 + sp / 2 - sp, x0 + sp / 2, e), y = 950 - 176 - 34 * Math.sin(e * Math.PI), c = pc[(((i - kk) % 4) + 8) % 4]; return <g key={i} transform={`translate(${x} ${y}) ${rot(9 * Math.sin(e * TAU))}`}><rect x={-46} y={-44} width={92} height={80} rx={5} fill={c[0]} /><path d="M-9 -44H9V36H-9ZM-46 -12H46V5H-46Z" fill={c[1]} /><path d="M0 -44q-38 -36 -34 -6q7 12 34 6q38 -36 34 -6q-7 12 -34 6" fill={c[1]} /></g>; })}
    {N(n + 1).map((i) => { const x = -40 + i * sp, L = -((i % 2 ? -1 : 1) * Math.cos(Math.PI * (e + (kk % 2)))), hx = L * 100; return <g key={i} transform={`translate(${x} 950)`}><path d={`M${L > 0 ? 62 : -62} -206Q${hx * 0.8} -130 ${hx} -140`} stroke="#33426b" strokeWidth={32} fill="none" strokeLinecap="round" /></g>; })}<path d="M0 1010L320 980L720 1016L1100 984L1500 1018L1920 986V1080H0Z" fill="#fff" /><Snow p={fall(t, 9, 70)} k={1.4} />
  </Sv>;
};
