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

/** kapal udara mengangkat kontena di subuh. */
export const U0653AirshipContainerHoist: React.FC = () => { const t = useT(); const l = 0.5 - 0.5 * Math.cos(TAU * t), ax = 1120 + wave(t, 1, 0.25) * 90, ay = 330 + wave(t, 2) * 10, L = lp(312, 60, l), D = '#1a1638', sw = wave(t, 3) * 2.2;
  return <><Sv><defs><LG id="s" c={['#27306b', '#7d4f8c', '#e8785f', '#ffc57a', '#ffe7b0']} /><LG id="a" c={['#f09a6a', '#7a3f6b', '#221a45']} /><RG id="g" c="#fff1c2" /></defs><rect width={W} height={H} fill="url(#s)" /><circle cx={560} cy={850} r={480} fill="url(#g)" /><circle cx={560} cy={850} r={100} fill="#fff7dc" />{ra(6, (i) => <rect key={i} x={md(i * 0.19 + t) * 2600 - 420} y={170 + i * 84} width={380 - i * 30} height={16 + i % 3 * 8} rx={14} fill={mx('#b86a8a', '#ffd9a0', i / 6)} opacity={0.5} />)}
    <path d={`M0 940` + ra(30, (i) => `H${i * 66}V${900 - (i * 47 % 90)}H${i * 66 + 40}V${920 - (i * 31 % 50)}`).join('') + 'V1080H0Z'} fill="#8a4a72" opacity={0.75} /><rect y={930} width={W} height={150} fill="#3c2858" />{ra(30, (i) => { const y = 944 + i * 4.4; return <rect key={i} x={560 - 60 - i * 7 + wave(t, 2, i * 0.11) * 22} y={y} width={120 + i * 14} height={2.6} rx={1} fill="#ffd79a" opacity={0.55} />; })}
    <path d="M780 960H1920V1080H780Z" fill={D} />{ra(3, (j) => ra(6 - j, (i) => <rect key={i + '-' + j} x={1300 + i * 104 + j * 40} y={916 - j * 46} width={100} height={43} fill={mx(D, '#7a3f6b', 0.18 + ((i + j) % 3) * 0.12)} />))}{[1000, 1090].map((x) => <path key={x} d={`M${x} 960v-54h14v54`} fill={D} />)}<path d="M860 960V700H880V960M860 700H1010M870 700L1010 690M870 660V700M870 660L1000 694" stroke={D} strokeWidth={9} fill="none" />
    <g transform={`translate(${ax} ${ay}) rotate(${wave(t, 2, 0.2) * 1.3})`}><path d="M360 -20L470 -110L450 0L470 110L360 24Z" fill={D} transform={`translate(0 ${wave(t, 3) * 3})`} /><ellipse rx={430} ry={118} fill="url(#a)" />{[0.35, 0.7].map((k) => <path key={k} d={`M-430 0Q0 ${-236 * k} 430 0Q0 ${236 * k} -430 0Z`} fill="none" stroke={D} strokeWidth={4} opacity={0.5} />)}<path d="M-150 110H150L120 166H-120Z" fill={D} />{ra(6, (i) => <rect key={i} x={-112 + i * 40} y={124} width={22} height={16} rx={3} fill="#ffdf96" opacity={0.6 + 0.4 * wave(t, 2, i * 0.17)} />)}<g transform="translate(196 128)"><path d="M-46 -24H0V0H-46Z" fill={D} /><ellipse rx={6} ry={42 * Math.abs(wave(t, 14)) + 4} fill={D} opacity={0.8} /></g></g>
    <g transform={`translate(${ax} ${ay + 164}) rotate(${sw})`}><path d={`M-70 0L-14 ${L}M70 0L14 ${L}`} stroke={D} strokeWidth={4} /><path d={`M0 ${L}L-100 ${L + 56}M0 ${L}L100 ${L + 56}`} stroke={D} strokeWidth={5} /><circle cy={L} r={12} fill={D} /><rect x={-118} y={L + 54} width={236} height={98} fill="#d8553f" /><path d={`M118 ${L + 54}V${L + 152}H-118`} stroke={D} strokeWidth={8} fill="none" />{ra(10, (i) => <rect key={i} x={-106 + i * 23} y={L + 64} width={7} height={80} fill={D} opacity={0.35} />)}<Ap y={L + 103} s={0.6} k={1} c="#ffe7b0" g="#d8553f" /></g>
  </Sv><Gr a={0.07} /></>; };
