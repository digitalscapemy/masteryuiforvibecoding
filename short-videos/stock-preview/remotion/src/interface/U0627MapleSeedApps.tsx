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

/** Tekstur bintik pegun, dilukis sekali. */
const Gr: React.FC<{a?: N; n?: N; c?: string[]; s?: N}> = ({a = 0.07, n = 26000, c = ['#000', '#fff'], s = 1.6}) => {
  const ref = React.useRef<HTMLCanvasElement>(null);
  React.useLayoutEffect(() => { const g = ref.current!.getContext('2d')!, r = mulberry32(9); g.clearRect(0, 0, W, H); for (let i = 0; i < n; i++) { g.fillStyle = c[i % c.length]; g.globalAlpha = a * (0.4 + r()); const k = s * (0.5 + r()); g.fillRect(r() * W, r() * H, k, k); } }, []);
  return <canvas ref={ref} width={W} height={H} style={{position: 'absolute', inset: 0}} />;
};

/** Garis luar awan: n bonggol atas elips w x h, tapak rata di y=0. */
const cd = (w: N, h: N, n: N, sd = 1) => { const r = mulberry32(sd), p = ra(n + 1, (i) => { const a = Math.PI * (1 - i / n), k = 0.86 + r() * 0.28; return [Math.cos(a) * w / 2, -Math.pow(Math.max(0, Math.sin(a)), 0.8) * h * (i % n ? k : 1)]; }); p[0][1] = p[n][1] = 0;
  return `M${p[0][0]} 0` + p.slice(1).map((q, i) => { const l = Math.hypot(q[0] - p[i][0], q[1] - p[i][1]) * 0.56; return `A${l} ${l} 0 0 1 ${q[0]} ${q[1]}`; }).join('') + 'Z'; };

/** Ikon app generik dalam kotak 100x100 berpusat 0,0. */
const GL = ['M-28 20L-8 -8L6 10L14 0L30 20ZM12 -22a7 7 0 1 0 .1 0Z', 'M-16 -24L26 0L-16 24Z', 'M-22 -28H10L24 -14V28H-22Z', 'M-28 26V4H-14V26ZM-7 26V-12H7V26ZM14 26V-28H28V26Z', 'M-28 -22H28V14H-4L-18 28V14H-28Z', 'M0 26C-40 -2 -24 -28 -8 -24C-3 -23 0 -18 0 -14C0 -18 3 -23 8 -24C24 -28 40 -2 0 26Z', 'M0 30C-14 10 -22 2 -22 -8A22 22 0 1 1 22 -8C22 2 14 10 0 30ZM0 -16a8 8 0 1 0 .1 0Z', 'M-10 20V-26L22 -32V12A9 8 0 1 1 14 5V-18L-2 -15V20A9 8 0 1 1 -10 13Z', 'M-30 -24H-20L-14 8H18L26 -14H-10ZM-10 16a6 6 0 1 0 .1 0ZM14 16a6 6 0 1 0 .1 0Z', 'M0 -30L8 -9L30 -8L12 6L19 28L0 15L-19 28L-12 6L-30 -8L-8 -9Z'];
const Ap: React.FC<{x?: N; y?: N; s?: N; k: N; c: string; g?: string; r?: N; st?: string; sw?: N; a?: N}> = ({x = 0, y = 0, s = 1, k, c, g = '#fff', r = 22, st, sw = 4, a = 0}) => <g transform={`translate(${x} ${y}) rotate(${a}) scale(${s})`}><rect x={-50} y={-50} width={100} height={100} rx={r} fill={c} stroke={st} strokeWidth={st ? sw : 0} /><path d={GL[md(k, 10)]} fill={g} fillRule="evenodd" /></g>;

/** biji maple berputar turun membawa kiub app dari awan. */
export const U0627MapleSeedApps: React.FC = () => { const t = useT(); const P = '#ff5d8f', B = '#2447c4', mul = '#6b2a9c'; return <><Sv bg="#f6efe0"><defs><pattern id="d" width="14" height="14" patternUnits="userSpaceOnUse" patternTransform="rotate(28)"><circle cx="7" cy="7" r="4" fill={P} /></pattern><pattern id="d2" width="12" height="12" patternUnits="userSpaceOnUse" patternTransform="rotate(60)"><circle cx="6" cy="6" r="3.1" fill={B} /></pattern></defs>
    <circle cx={1500} cy={330} r={210} fill="url(#d)" /><path d="M0 760Q360 560 760 720T1500 640T1920 720V1080H0Z" fill="url(#d)" /><path d="M6 772Q366 572 766 732T1506 652T1926 732V760Q1500 690 1200 740T400 690T6 800Z" fill={P} opacity={0.55} /><path d="M0 900Q500 740 1000 870T1920 850V1080H0Z" fill={B} /><path d="M0 980Q700 860 1300 980T1920 960V1080H0Z" fill={mul} />{ra(13, (i) => { const x = 60 + i * 150, y = 880 - Math.sin(i * 0.9) * 26; return <path key={i} d={`M${x} ${y}l-30 0l30 -${80 + i * 23 % 50}l30 ${80 + i * 23 % 50}Z`} fill={i % 2 ? mul : B} />; })}
    <g transform={`translate(${1060 + wave(t, 1) * 14} 300)`}><path d={cd(1040, 250, 9, 28)} fill={P} transform="translate(-12 10)" opacity={0.85} /><path d={cd(1040, 250, 9, 28)} fill="#f6efe0" /><path d={cd(1040, 250, 9, 28)} fill="url(#d2)" opacity={0.65} /><path d={cd(860, 180, 8, 11)} fill="#f6efe0" transform="translate(-30 -18)" /></g>
    {ra(13, (i) => { const p = md(i * 0.618 + t), x = 560 + md(i * 0.7548 + 0.1) * 1080 + wave(t, 1, i * 0.2) * 40, y = 270 + p * 740, sp = Math.cos(TAU * (t * 12 + i * 0.3)), s = Math.min(1, p * 7, (1 - p) * 9) * (0.85 + (i % 3) * 0.16), c = i % 2 ? P : B; return <g key={i} transform={`translate(${x} ${y}) scale(${s})`}>{[1, -1].map((q) => <path key={q} d="M0 0C30 -50 90 -80 150 -66C140 -30 80 -4 0 6Z" fill={q > 0 ? c : mul} opacity={0.9} transform={`scale(${sp * q} 1)`} />)}{[1, -1].map((q) => <path key={q} d="M6 0C40 -34 90 -60 138 -60M20 -4C60 -24 90 -30 120 -36" stroke="#f6efe0" strokeWidth={4} fill="none" transform={`scale(${sp * q} 1)`} />)}<path d="M0 0V26" stroke={mul} strokeWidth={6} /><Ap y={64} s={0.78} k={i + 1} c={c} g="#f6efe0" a={wave(t, 2, i * 0.13) * 8} /></g>; })}
  </Sv><Gr a={0.16} n={40000} c={['#f6efe0', '#f6efe0', '#6b2a9c']} s={2.2} /></>; };
