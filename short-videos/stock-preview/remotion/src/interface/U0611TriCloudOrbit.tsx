import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, pulse, TAU, useT, W, wave} from '../lib';

type N = number;
const cl = (x: N, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const es = (x: N) => { const k = cl(x); return k * k * (3 - 2 * k); };
const md = (x: N, m = 1) => ((x % m) + m) % m;
const lp = (a: N, b: N, k: N) => a + (b - a) * k;
const ra = <T,>(n: N, f: (i: N) => T) => Array.from({length: n}, (_, i) => f(i));
/** 0..1 licin antara fasa a dan b; hold = naik a-b, turun c-d. */
const seg = (t: N, a: N, b: N) => es((t - a) / (b - a));
const hold = (t: N, a: N, b: N, c: N, d: N) => seg(t, a, b) - seg(t, c, d);
const mx = (a: string, b: string, k: N) => { const p = (s: string, i: N) => parseInt(s.length < 6 ? s[i + 1] + s[i + 1] : s.slice(1 + i * 2, 3 + i * 2), 16); return '#' + [0, 1, 2].map((i) => Math.round(lp(p(a, i), p(b, i), cl(k))).toString(16).padStart(2, '0')).join(''); };
const pg = (p: N[][], close = true) => 'M' + p.map((q) => q[0].toFixed(1) + ' ' + q[1].toFixed(1)).join('L') + (close ? 'Z' : '');
const Sv: React.FC<{bg?: string; children?: React.ReactNode}> = ({bg, children}) => <AbsoluteFill style={{background: bg}}><svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>{children}</svg></AbsoluteFill>;
const LG: React.FC<{id: string; c: string[]; h?: boolean; o?: N[]}> = ({id, c, h, o}) => <linearGradient id={id} x1="0" y1="0" x2={h ? 1 : 0} y2={h ? 0 : 1}>{c.map((k, i) => <stop key={i} offset={o ? o[i] : i / (c.length - 1)} stopColor={k} />)}</linearGradient>;
const RG: React.FC<{id: string; c: string; a?: N; m?: string}> = ({id, c, a = 1, m}) => <radialGradient id={id}><stop offset="0" stopColor={m ?? c} stopOpacity={a} /><stop offset=".45" stopColor={c} stopOpacity={a * 0.4} /><stop offset="1" stopColor={c} stopOpacity="0" /></radialGradient>;

/** Garis luar awan: n bonggol atas elips w x h, tapak rata di y=0. */
const cd = (w: N, h: N, n: N, sd = 1) => { const r = mulberry32(sd), p = ra(n + 1, (i) => { const a = Math.PI * (1 - i / n), k = 0.86 + r() * 0.28; return [Math.cos(a) * w / 2, -Math.pow(Math.max(0, Math.sin(a)), 0.8) * h * (i % n ? k : 1)]; }); p[0][1] = p[n][1] = 0;
  return `M${p[0][0]} 0` + p.slice(1).map((q, i) => { const l = Math.hypot(q[0] - p[i][0], q[1] - p[i][1]) * 0.56; return `A${l} ${l} 0 0 1 ${q[0]} ${q[1]}`; }).join('') + 'Z'; };

/** Ikon app generik dalam kotak 100x100 berpusat 0,0. */
const GL = ['M-28 20L-8 -8L6 10L14 0L30 20ZM12 -22a7 7 0 1 0 .1 0Z', 'M-16 -24L26 0L-16 24Z', 'M-22 -28H10L24 -14V28H-22Z', 'M-28 26V4H-14V26ZM-7 26V-12H7V26ZM14 26V-28H28V26Z', 'M-28 -22H28V14H-4L-18 28V14H-28Z', 'M0 26C-40 -2 -24 -28 -8 -24C-3 -23 0 -18 0 -14C0 -18 3 -23 8 -24C24 -28 40 -2 0 26Z', 'M0 30C-14 10 -22 2 -22 -8A22 22 0 1 1 22 -8C22 2 14 10 0 30ZM0 -16a8 8 0 1 0 .1 0Z', 'M-10 20V-26L22 -32V12A9 8 0 1 1 14 5V-18L-2 -15V20A9 8 0 1 1 -10 13Z', 'M-30 -24H-20L-14 8H18L26 -14H-10ZM-10 16a6 6 0 1 0 .1 0ZM14 16a6 6 0 1 0 .1 0Z', 'M0 -30L8 -9L30 -8L12 6L19 28L0 15L-19 28L-12 6L-30 -8L-8 -9Z'];
const Ap: React.FC<{x?: N; y?: N; s?: N; k: N; c: string; g?: string; r?: N; st?: string; sw?: N; a?: N}> = ({x = 0, y = 0, s = 1, k, c, g = '#fff', r = 22, st, sw = 4, a = 0}) => <g transform={`translate(${x} ${y}) rotate(${a}) scale(${s})`}><rect x={-50} y={-50} width={100} height={100} rx={r} fill={c} stroke={st} strokeWidth={st ? sw : 0} /><path d={GL[md(k, 10)]} fill={g} fillRule="evenodd" /></g>;

/** Putar titik 3D (paksi y lalu x) dan unjur: [x, y, kedalaman, skala]. */
const p3 = (x: N, y: N, z: N, ry: N, rx: N, cx: N, cy: N, f = 1400): N[] => { const a = x * Math.cos(ry) + z * Math.sin(ry), b = -x * Math.sin(ry) + z * Math.cos(ry), c = y * Math.cos(rx) - b * Math.sin(rx), d = y * Math.sin(rx) + b * Math.cos(rx), k = f / (f + d); return [cx + a * k, cy + c * k, d, k]; };

/** tiga awan kaca berbeza warna mengorbit satu peranti. */
export const U0611TriCloudOrbit: React.FC = () => { const t = useT(); const C = ['#3fe0ff', '#ff6fd0', '#8f7bff']; const P = C.map((c, i) => ({c, i, p: p3(560 * Math.cos(TAU * (t + i / 3)), 0, 560 * Math.sin(TAU * (t + i / 3)), 0, -0.42, 960, 600, 1900)})); const ord = [...P].sort((a, b) => b.p[2] - a.p[2]);
  const Cl = ({c, i, p}: (typeof P)[0]) => <g transform={`translate(${p[0]} ${p[1] + 50}) scale(${p[3] * 1.05})`}><ellipse cy={110} rx={170} ry={26} fill="#05030f" opacity={0.4} /><path d={cd(380, 200, 6, 3 + i * 7)} fill={`url(#k${i})`} stroke="#fff" strokeOpacity={0.65} strokeWidth={3} /><path d={cd(300, 140, 5, 9 + i)} fill="#fff" opacity={0.13} transform="translate(-14 -16)" />{ra(3, (j) => <g key={j} transform={`translate(${-70 + j * 70} -48)`}><Ap s={0.5} k={i * 3 + j} c="#ffffff" g={c} /></g>)}</g>;
  const dev = <g transform="translate(960 560)"><ellipse cy={210} rx={300} ry={46} fill="#05030f" opacity={0.45} /><rect x={-210} y={-150} width={420} height={290} rx={34} fill="#fff" fillOpacity={0.16} stroke="#fff" strokeOpacity={0.7} strokeWidth={3} /><rect x={-186} y={-126} width={372} height={242} rx={20} fill="url(#dv)" /><path d={'M-170 30' + ra(35, (i) => `L${-170 + i * 10} ${10 + wave(t, 2, i / 14) * 40 + wave(t, 3, i / 7) * 16}`).join('')} stroke="#fff" strokeWidth={6} fill="none" strokeLinecap="round" />{ra(3, (i) => <circle key={i} cx={-150 + i * 44} cy={-96} r={12} fill={C[i]} />)}<path d="M-60 140l-20 62H80l-20 -62Z" fill="#fff" opacity={0.3} /></g>;
  return <Sv><defs><LG id="s" c={['#140b3d', '#32136b', '#0c2358']} /><LG id="dv" c={['#5a49e8', '#b03fd0']} />{C.map((c, i) => <linearGradient key={i} id={'k' + i} x1="0" y1="0" x2="1" y2="1"><stop stopColor="#fff" stopOpacity=".62" /><stop offset=".5" stopColor={c} stopOpacity=".5" /><stop offset="1" stopColor={c} stopOpacity=".25" /></linearGradient>)}<RG id="g1" c="#ff5bbd" a={0.55} /><RG id="g2" c="#2fc4ff" a={0.5} /></defs><rect width={W} height={H} fill="url(#s)" /><circle cx={300 + wave(t, 1) * 60} cy={820} r={620} fill="url(#g1)" /><circle cx={1640} cy={240 + wave(t, 1, 0.3) * 50} r={640} fill="url(#g2)" />
    <ellipse cx={960} cy={600} rx={585} ry={232} fill="none" stroke="#fff" strokeOpacity={0.3} strokeWidth={3} strokeDasharray="6 16" strokeDashoffset={-22 * 8 * t} />
    {ord.filter((q) => q.p[2] >= 0).map((q) => <Cl key={q.i} {...q} />)}{ord.filter((q) => q.p[2] >= 0).map((q) => <g key={q.i}>{ra(3, (j) => { const k = md(t * 3 + j / 3); return <circle key={j} cx={lp(q.p[0], 960, k)} cy={lp(q.p[1], 560, k)} r={9} fill={q.c} opacity={Math.sin(Math.PI * k)} />; })}</g>)}{dev}
    {ord.filter((q) => q.p[2] < 0).map((q) => <g key={q.i}>{ra(4, (j) => { const k = md(t * 3 + j / 4); return <rect key={j} x={lp(960, q.p[0], k) - 14} y={lp(560, q.p[1], k) - Math.sin(Math.PI * k) * 60 - 10} width={28} height={20} rx={5} fill="#fff" opacity={Math.sin(Math.PI * k)} />; })}<Cl {...q} /></g>)}
  </Sv>; };
