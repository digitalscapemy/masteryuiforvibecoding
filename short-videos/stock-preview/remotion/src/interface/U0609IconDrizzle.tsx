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

/** awan kertas menurunkan ikon app ke dalam payung terbalik. */
export const U0609IconDrizzle: React.FC = () => { const t = useT(); const C = ['#ef4b3f', '#ffb52e', '#2aa7a0', '#3466c9', '#f4f1ea']; const Sh: React.FC<{d: string; c: string; o?: N; tr?: string}> = ({d, c, o = 14, tr}) => <g transform={tr}><path d={d} fill="#123a66" opacity={0.22} transform={`translate(${o * 0.5} ${o})`} /><path d={d} fill={c} /></g>;
  return <><Sv><defs><LG id="s" c={['#8fc7ea', '#d7eef8']} /></defs><rect width={W} height={H} fill="url(#s)" />
    {[0, 1, 2].map((k) => <Sh key={k} d={`M-40 1100V${700 + k * 110}` + ra(13, (i) => `Q${i * 170 + 45} ${620 + k * 110 + (i * (k + 3) % 5) * 22} ${i * 170 + 130} ${700 + k * 110}`).join('') + 'V1100Z'} c={['#a9d6ee', '#7fbde2', '#549fd0'][k]} tr={`translate(${wave(t, 1, k * 0.2) * 14} 0)`} />)}
    {ra(36, (i) => { const p = md(i * 0.381 + t * 2), x = 1000 + md(i * 0.7548 + 0.2) * 640, y = 330 + p * 560, s = 0.36 * Math.min(1, p * 8) * Math.min(1, (1 - p) * 7); return <g key={i}><Ap x={x + 5} y={y + 10} s={s} k={i} c="#123a66" g="#123a66" a={wave(t, 2, i * 0.1) * 16} r={50} /><Ap x={x} y={y} s={s} k={i} c={C[i % 5]} g={i % 5 === 4 ? '#3466c9' : '#fff'} a={wave(t, 2, i * 0.1) * 16} r={50} /></g>; })}
    <Sh d={cd(980, 300, 7, 41)} c="#dfe9f5" o={24} tr={`translate(${1320 + wave(t, 1) * 16} 330)`} /><Sh d={cd(860, 250, 6, 14)} c="#f3f7fc" o={20} tr={`translate(${1290 + wave(t, 1, 0.15) * 20} 345)`} /><Sh d={cd(600, 170, 5, 7)} c="#ffffff" o={18} tr={`translate(${1380 + wave(t, 1, 0.3) * 24} 356)`} />
    <g transform={`translate(1310 870) rotate(${wave(t, 2) * 3})`}><path d="M-6 -20V150q0 40 34 40t34 -36" stroke="#123a66" strokeOpacity={0.25} strokeWidth={16} fill="none" transform="translate(8 14)" /><path d="M0 -150V150q0 40 34 40t34 -36" stroke="#7a4a2b" strokeWidth={16} fill="none" strokeLinecap="round" />
      <Sh d="M-400 -130Q-380 60 0 80Q380 60 400 -130Q340 -96 268 -130Q200 -90 134 -130Q66 -90 0 -130Q-66 -90 -134 -130Q-200 -90 -268 -130Q-340 -96 -400 -130Z" c="#ef4b3f" o={22} /><path d="M-268 -130Q-210 50 0 80Q-90 30 -134 -130Q-200 -90 -268 -130ZM134 -130Q90 30 0 80Q210 50 268 -130Q200 -90 134 -130Z" fill="#c9372d" /><path d="M0 80v22" stroke="#7a4a2b" strokeWidth={14} strokeLinecap="round" /></g>
  </Sv><Gr a={0.06} /></>; };
