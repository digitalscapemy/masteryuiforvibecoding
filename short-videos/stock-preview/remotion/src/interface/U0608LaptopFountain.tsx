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

const Fo: React.FC<{x?: N; y?: N; s?: N; a?: N; c?: string; b?: string; st?: string; sw?: N}> = ({x = 0, y = 0, s = 1, a = 0, c = '#ffc145', b = '#e09a1f', st, sw = 4}) => <g transform={`translate(${x} ${y}) rotate(${a}) scale(${s})`} stroke={st} strokeWidth={st ? sw : 0} strokeLinejoin="round"><path d="M-50 32V-34a7 7 0 0 1 7 -7H-14l11 12H43a7 7 0 0 1 7 7V32Z" fill={b} /><rect x={-40} y={-30} width={80} height={44} rx={3} fill="#fff" /><path d="M-50 -12H50V33a7 7 0 0 1 -7 7H-43a7 7 0 0 1 -7 -7Z" fill={c} /></g>;
/** Rak pelayan hadapan w x h dari kiri atas; lampu berkelip ikut t. */
const Rk: React.FC<{x?: N; y?: N; w?: N; h?: N; n?: N; t: N; c?: string; u?: string; l?: string[]; st?: string; sw?: N}> = ({x = 0, y = 0, w = 150, h = 240, n = 5, t, c = '#2b3358', u = '#3f4a7d', l = ['#5ef2b0', '#ffd166'], st, sw = 4}) => { const k = (h - 16) / n; return <g transform={`translate(${x} ${y})`}><rect width={w} height={h} rx={10} fill={c} stroke={st} strokeWidth={st ? sw : 0} />{ra(n, (i) => <g key={i}><rect x={9} y={10 + i * k} width={w - 18} height={k - 6} rx={5} fill={u} />{ra(3, (j) => <circle key={j} cx={w - 24 - j * k * 0.42} cy={7 + (i + 0.5) * k} r={k * 0.11} fill={l[(i + j) % l.length]} opacity={0.35 + 0.65 * (wave(t, 3 + ((i * 2 + j) % 4), i * 0.31 + j * 0.17) > 0 ? 1 : 0.15)} />)}<path d={`M${20} ${7 + (i + 0.5) * k}h${w * 0.36}`} stroke={c} strokeWidth={k * 0.14} strokeLinecap="round" strokeDasharray={`${k * 0.02} ${k * 0.24}`} /></g>)}</g>; };
/** Komputer riba hadapan, tapak di y=0. */
const Lt: React.FC<{x?: N; y?: N; s?: N; c?: string; k?: string; e?: string; children?: React.ReactNode}> = ({x = 0, y = 0, s = 1, c = '#3a4268', k = '#c9d2ea', e = '#eef3ff', children}) => <g transform={`translate(${x} ${y}) scale(${s})`}><rect x={-170} y={-230} width={340} height={218} rx={16} fill={c} /><rect x={-156} y={-216} width={312} height={190} rx={6} fill={e} />{children}<path d="M-215 -12H215L226 6a12 12 0 0 1 -10 12H-216a12 12 0 0 1 -10 -12Z" fill={k} /><path d="M-36 -12h72l-6 10h-60Z" fill={c} opacity={0.5} /></g>;

/** fail melompat dari laptop ke awan dalam lengkung air pancut. */
export const U0608LaptopFountain: React.FC = () => { const t = useT(); const C = ['#ff5a5f', '#ffc22e', '#22c1a5', '#ff8ac2', '#7b61ff', '#fff'];
  return <Sv bg="#1747d1"><defs><RG id="g" c="#5f8bff" a={0.8} /></defs>{ra(9, (i) => <circle key={i} cx={960} cy={820} r={150 + i * 130} fill="none" stroke="#2f5ee6" strokeWidth={46} opacity={0.5 - i * 0.045} />)}<circle cx={960} cy={300} r={520} fill="url(#g)" />
    <rect y={930} width={W} height={150} fill="#0d2f96" /><ellipse cx={960} cy={958} rx={400} ry={22} fill="#081f68" />
    {ra(28, (i) => { const p = md(i / 28 + t * 2), s = i % 2 ? 1 : -1, sp = 190 + (i * 61 % 220), x = 960 + s * sp * Math.sin(Math.PI * p) * 1.35, y = 800 - 560 * p - Math.sin(Math.PI * p) * 90, k = 0.28 + 0.62 * Math.sin(Math.PI * Math.min(1, p * 1.05)); return p < 0.97 && <Ap key={i} x={x} y={y} s={k * 0.95} k={i} c={C[i % 6]} g={i % 6 === 5 ? '#1747d1' : i % 6 === 1 ? '#0d2f96' : '#fff'} a={s * (p * 360)} />; })}
    <g transform={`translate(960 ${320 + wave(t, 2) * 7}) scale(${1 + pulse(md(t * 4), 0.5, 0.2) * 0.02})`}><path d={cd(640, 230, 6, 33)} fill="#0d2f96" opacity={0.35} transform="translate(0 26)" /><path d={cd(640, 230, 6, 33)} fill="#fff" /><path d="M0 -150L62 -84H24V-26H-24V-84H-62Z" fill="#ffc22e" transform={`translate(0 ${wave(t, 4) * 8})`} /></g>
    <Lt x={960} y={940} s={1.25} c="#0a1e5c" k="#eef2ff" e="#22c1a5">{ra(5, (i) => <rect key={i} x={-130 + i * 54} y={-60 - 90 * (0.5 + 0.5 * wave(t, 2, i * 0.18))} width={38} height={34 + 90 * (0.5 + 0.5 * wave(t, 2, i * 0.18))} rx={6} fill="#fff" opacity={0.85} />)}</Lt>
  </Sv>; };
