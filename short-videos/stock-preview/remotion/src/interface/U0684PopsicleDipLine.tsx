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

/** Ikon app generik dalam kotak 100x100 berpusat 0,0. */
const GL = ['M-28 20L-8 -8L6 10L14 0L30 20ZM12 -22a7 7 0 1 0 .1 0Z', 'M-16 -24L26 0L-16 24Z', 'M-22 -28H10L24 -14V28H-22Z', 'M-28 26V4H-14V26ZM-7 26V-12H7V26ZM14 26V-28H28V26Z', 'M-28 -22H28V14H-4L-18 28V14H-28Z', 'M0 26C-40 -2 -24 -28 -8 -24C-3 -23 0 -18 0 -14C0 -18 3 -23 8 -24C24 -28 40 -2 0 26Z', 'M0 30C-14 10 -22 2 -22 -8A22 22 0 1 1 22 -8C22 2 14 10 0 30ZM0 -16a8 8 0 1 0 .1 0Z', 'M-10 20V-26L22 -32V12A9 8 0 1 1 14 5V-18L-2 -15V20A9 8 0 1 1 -10 13Z', 'M-30 -24H-20L-14 8H18L26 -14H-10ZM-10 16a6 6 0 1 0 .1 0ZM14 16a6 6 0 1 0 .1 0Z', 'M0 -30L8 -9L30 -8L12 6L19 28L0 15L-19 28L-12 6L-30 -8L-8 -9Z'];
const Ap: React.FC<{x?: N; y?: N; s?: N; k: N; c: string; g?: string; r?: N; st?: string; sw?: N; a?: N}> = ({x = 0, y = 0, s = 1, k, c, g = '#fff', r = 22, st, sw = 4, a = 0}) => <g transform={`translate(${x} ${y}) rotate(${a}) scale(${s})`}><rect x={-50} y={-50} width={100} height={100} rx={r} fill={c} stroke={st} strokeWidth={st ? sw : 0} /><path d={GL[md(k, 10)]} fill={g} fillRule="evenodd" /></g>;

/** aiskrim batang berikon app dicelup coklat dan tabur. */
export const U0684PopsicleDipLine: React.FC = () => { const t = useT(); const n = 10, sp = 240, v = md(t * 3), mv = es((v - 0.62) / 0.36), dp = hold(v, 0.04, 0.24, 0.34, 0.56); const X = (i: N) => -240 + (i + mv) * sp, K = '#5a3424', C = ['#ffb3c6', '#a8e0c8', '#ffe08a']; const body = 'M-62 60V-60Q-62 -120 0 -120T62 -60V60Q62 76 46 76H-46Q-62 76 -62 60Z';
  return <><Sv bg="#fbeed3">{ra(25, (i) => <rect key={i} x={i * 80} width={40} height={690} fill="#a8e0c8" opacity={0.35} />)}<path d="M0 0H1920V90H0Z" fill="#5a3424" />{ra(24, (i) => <path key={i} d={`M${i * 80} 90h80q0 62 -40 62t-40 -62Z`} fill={i % 2 ? '#fff6e2' : '#e98a9c'} />)}
    <path d="M-20 226H1940" stroke={K} strokeWidth={26} /><path d="M-20 222H1940" stroke="#d9a565" strokeWidth={14} />{ra(33, (i) => <circle key={i} cx={-60 + (i + mv) * 60 + 0} cy={226} r={6} fill={K} />)}
    <defs><clipPath id="v0"><rect x={820} y={0} width={300} height={700} /></clipPath><clipPath id="v1"><rect x={0} y={0} width={1920} height={714} /></clipPath></defs>
    {ra(n, (i) => { const at4 = i === 5, c = C[md(i - Math.floor(t * 3), 3)], kk = [5, 1, 9][md(i - Math.floor(t * 3), 3)]; const y = 470 + (at4 ? dp * 200 : 0), choc = i > 5 ? 1 : at4 ? (v > 0.24 ? 1 : dp) : 0, spr = i > 6 ? 1 : i === 6 ? cl(v * 2.2) : 0; return <g key={i} clipPath={at4 ? 'url(#v1)' : undefined}><g transform={`translate(${X(i)} ${y})`}><path d={`M0 ${-y + 226}V-180`} stroke={K} strokeWidth={9} /><path d="M-22 -196H22V-160H-22Z" fill="#d9a565" stroke={K} strokeWidth={6} /><rect x={-13} y={-180} width={26} height={90} rx={9} fill="#e9c48f" stroke={K} strokeWidth={5} /><path d={body} fill={c} stroke={K} strokeWidth={7} /><path d="M-38 -50V30" stroke="#fff" strokeWidth={12} strokeLinecap="round" opacity={0.6} /><path d={GL[kk]} transform="translate(2 -50) scale(.72)" fill="#fff" fillRule="evenodd" />{choc > 0.02 && <g><path d={`M-62 ${76 - choc * 82}q15 14 31 0t31 4t31 -6t31 2V60Q62 76 46 76H-46Q-62 76 -62 60Z`} fill="#6b3a22" stroke={K} strokeWidth={7} strokeLinejoin="round" /><path d="M-40 30V52" stroke="#a86a45" strokeWidth={9} strokeLinecap="round" opacity={choc} /></g>}{spr > 0 && ra(13, (q) => q / 13 < spr && <rect key={q} x={-46 + (q * 37 % 88)} y={14 + (q * 23 % 48)} width={17} height={7} rx={3} fill={['#ffe08a', '#ffb3c6', '#a8e0c8', '#fff'][q % 4]} transform={`rotate(${q * 50} ${-38 + (q * 37 % 88)} ${17 + (q * 23 % 48)})`} />)}</g></g>; })}
    <g transform="translate(960 0)"><path d="M-130 690H130V900Q130 930 100 930H-100Q-130 930 -130 900Z" fill="#e98a9c" stroke={K} strokeWidth={10} /><path d={`M-118 706q30 ${-10 - 8 * wave(t, 6)} 59 0t59 0t59 0t59 0V740H-118Z`} fill="#6b3a22" /><rect x={-144} y={676} width={288} height={26} rx={12} fill="#fff6e2" stroke={K} strokeWidth={8} /><path d="M-90 800q90 50 180 0" stroke="#fff6e2" strokeWidth={12} fill="none" strokeLinecap="round" />{dp > 0.5 && ra(4, (i) => <circle key={i} cx={-80 + i * 54} cy={690 - 30 * Math.abs(wave(t, 9, i * 0.2))} r={8} fill="#6b3a22" />)}</g>
    <g transform="translate(1200 0)"><path d="M-70 250H70L40 330H-40Z" fill="#a8e0c8" stroke={K} strokeWidth={9} strokeLinejoin="round" transform="translate(0 20)" opacity={0} /></g>{v < 0.5 && ra(22, (i) => { const p = md(i * 0.618 + t * 12); return <rect key={i} x={1140 + (i * 41 % 130)} y={340 + p * 180} width={17} height={7} rx={3} fill={['#ffc145', '#e98a9c', '#4fb58a', '#fff'][i % 4]} transform={`rotate(${p * 360 + i * 30} ${1148 + (i * 41 % 130)} ${343 + p * 180})`} opacity={Math.sin(Math.PI * p) * seg(v, 0, 0.06) * (1 - seg(v, 0.4, 0.5))} />; })}<g transform={`translate(1200 ${300 + wave(t, 12) * 4 * (v < 0.5 ? 1 : 0)})`}><path d="M-60 -36H60L44 36H-44Z" fill="#a8e0c8" stroke={K} strokeWidth={9} strokeLinejoin="round" />{ra(4, (i) => <circle key={i} cx={-27 + i * 18} cy={22} r={5} fill={K} />)}</g>
    <rect y={930} width={W} height={150} fill={K} /><rect y={920} width={W} height={18} fill="#d9a565" />{ra(20, (i) => <rect key={i} x={i * 100 + 8} y={950} width={84} height={120} fill="#6b4130" />)}
  </Sv><Gr a={0.1} s={2} /></>; };
