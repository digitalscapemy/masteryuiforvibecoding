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

/** kereta api barang berkontena merentas ladang. */
export const U0663ContainerFreightLino: React.FC = () => { const t = useT(); const K = '#1b1a18', O = '#e5652b', P = '#f3e7cd'; const cars = ra(12, (i) => i); const wh = (x: N) => <g transform={`translate(${x} 0)`}><circle r={27} fill={K} stroke={P} strokeWidth={5} /><path d="M-17 0H17M0 -17V17" stroke={P} strokeWidth={5} transform={`rotate(${t * 360 * 12})`} /></g>;
  return <><Sv bg={P}>{ra(26, (i) => <path key={i} d={`M0 ${40 + i * 20}` + ra(25, (k) => `q40 ${((i + k) % 2 ? 1 : -1) * (3 + i % 4)} 80 0`).join('')} stroke={O} strokeWidth={2 + i * 0.42} fill="none" opacity={0.85} />)}<circle cx={1440} cy={330} r={170} fill={P} /><circle cx={1440} cy={330} r={146} fill={O} />{ra(9, (i) => <path key={i} d={`M${1440 - Math.sqrt(146 * 146 - (i * 30 - 120) ** 2)} ${210 + i * 30}h${2 * Math.sqrt(146 * 146 - (i * 30 - 120) ** 2)}`} stroke={P} strokeWidth={2 + i} />)}
    <path d="M0 610Q300 520 640 590T1240 560T1920 600V720H0Z" fill={K} />{ra(34, (i) => <path key={i} d={`M${i * 60 - 20} ${600 + (i % 3) * 20}q34 -18 70 0`} stroke={P} strokeWidth={4} fill="none" />)}{[330, 980, 1720].map((x, i) => <g key={x}>{[0, 46, -44].map((o) => <path key={o} d={`M${x + o} 640v-86a22 46 0 1 1 1 0Z`} fill={K} stroke={P} strokeWidth={5} />)}</g>)}
    <rect y={690} width={W} height={34} fill={K} /><rect y={682} width={W} height={9} fill={P} stroke={K} strokeWidth={3} />{ra(50, (i) => <rect key={i} x={i * 41} y={694} width={22} height={13} fill={P} />)}
    {cars.map((i) => { const x = 2200 - md(i / 12 + t, 1) * 0 - md(i / 12 - t + 1) * 0 + 0, q = md(i / 12 + t); const X = 2400 - q * 3360; return <g key={i} transform={`translate(${X} ${655 - Math.abs(wave(t, 24, i * 0.3)) * 3})`}>{i % 12 === 0 ? <><path d="M-126 -10V-176H10V-120H96Q128 -116 130 -80V-10Z" fill={O} stroke={K} strokeWidth={9} transform="scale(-1 1)" /><path d="M-104 -154H-20V-104H-104Z" fill={P} stroke={K} strokeWidth={7} transform="scale(-1 1)" />{ra(7, (k) => <path key={k} d={`M${-118 + k * 15} -96v66`} stroke={K} strokeWidth={6} />)}<rect x={-98} y={-150} width={26} height={34} fill={K} />{ra(6, (k) => { const p = md(k / 6 + t * 4); return <circle key={k} cx={-86 + p * 300} cy={-170 - p * 130} r={12 + p * 42} fill={P} stroke={K} strokeWidth={7} opacity={1 - p * p} />; })}</> : <><rect x={-132} y={-20} width={264} height={16} fill={K} /><rect x={-126} y={-142} width={252} height={124} fill={[O, K, P][i % 3]} stroke={K} strokeWidth={8} />{ra(8, (k) => <path key={k} d={`M${-112 + k * 32} -132V-30`} stroke={[K, P, K][i % 3]} strokeWidth={4.5} />)}<g transform="translate(0 -80)"><circle r={38} fill={P} stroke={K} strokeWidth={6} /><path d={GL[i % 10]} fill={K} fillRule="evenodd" transform="scale(.66)" /></g></>}{[-88, -30, 30, 88].map((w) => <g key={w}>{wh(w)}</g>)}</g>; })}
    <path d="M0 724H1920V1080H0Z" fill={O} />{ra(26, (i) => <path key={i} d={pg([[960 + (i - 12.6) * 60, 724], [960 + (i - 12.1) * 60, 724], [960 + (i - 12.1) * 330, 1080], [960 + (i - 12.9) * 330, 1080]])} fill={i % 2 ? K : P} />)}{ra(8, (i) => { const q = (i + 0.5) / 8, y = 724 + q * q * 356; return <path key={i} d={`M0 ${y}H1920`} stroke={K} strokeWidth={3 + q * 9} strokeDasharray={`${20 + q * 60} ${16 + q * 40}`} opacity={0.55} />; })}
  </Sv><Gr a={0.35} n={26000} c={['#f3e7cd', '#1b1a18']} s={2} /></>; };
