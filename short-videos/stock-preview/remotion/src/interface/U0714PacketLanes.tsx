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

/** lorong lumba paket dengan kelajuan berbeza. */
export const U0714PacketLanes: React.FC = () => { const t = useT(); const n = 6, lh = 150, y0 = 90, sp = [4, 2, 5, 3, 1, 3], C = ['#ffd24a', '#5fd0ff', '#7dffb0', '#ff9ad0', '#ffffff', '#c9a6ff'];
  return <><Sv bg="#b8452f">{ra(900, (i) => <circle key={i} cx={i * 167.3 % 1920} cy={i * 91.7 % 1080} r={2.4 + i % 3} fill={i % 2 ? '#a83d28' : '#c95a42'} />)}<rect width={W} height={70} fill="#4f8f4a" /><rect y={1010} width={W} height={70} fill="#4f8f4a" />{ra(30, (i) => <rect key={i} x={i * 128} width={64} height={70} fill="#5fa357" />)}{ra(30, (i) => <rect key={i} x={i * 128} y={1010} width={64} height={70} fill="#5fa357" />)}{ra(n + 1, (i) => <rect key={i} y={y0 + i * lh - 5} width={W} height={10} fill="#fff" />)}
    <g>{ra(2, (c) => ra(23, (r) => <rect key={c + '-' + r} x={1560 + c * 40} y={y0 + r * 39.5} width={40} height={39.5} fill={(r + c) % 2 ? '#15151c' : '#fff'} />))}</g><rect x={200} y={y0} width={12} height={n * lh} fill="#fff" />
    {ra(n, (i) => { const k = sp[i], y = y0 + (i + 0.5) * lh, m = k >= 4 ? 2 : 1; return <g key={i}>{ra(m, (q) => { const p = md(t * k + i * 0.37 + q / m), x = -260 + p * 2440, tl = 90 + k * 95, hit = Math.exp(-(((x - 1600) / 90) ** 2)); return <g key={q}><defs><linearGradient id={`t${i}${q}`} x1="0" x2="1"><stop stopColor={C[i]} stopOpacity="0" /><stop offset="1" stopColor={C[i]} stopOpacity=".85" /></linearGradient></defs><rect x={x - tl} y={y - 30} width={tl} height={60} rx={10} fill={`url(#t${i}${q})`} />{ra(3, (z) => <rect key={z} x={x - tl * (0.5 + z * 0.24) - md(t * 20 + z * 0.3) * 40} y={y - 42 + z * 34} width={70} height={6} rx={3} fill="#fff" opacity={0.6} />)}<rect x={x - 54} y={y - 44} width={124} height={100} rx={18} fill="#3a120a" opacity={0.4} /><rect x={x - 62} y={y - 52} width={124} height={100} rx={18} fill={C[i]} /><rect x={x - 62} y={y - 52} width={124} height={26} rx={13} fill="#fff" opacity={0.55} /><path d={GL[(i * 3 + 1) % 10]} transform={`translate(${x} ${y + 8}) scale(.92)`} fill="#3a120a" fillRule="evenodd" /><circle cx={x} cy={y} r={70 + hit * 60} fill="none" stroke="#fff" strokeWidth={10 * hit} opacity={hit} /></g>; })}<g transform={`translate(100 ${y})`}>{ra(5, (d) => <circle key={d} cx={-60 + d * 27} r={10} fill={d < k ? '#fff' : '#8f3320'} />)}</g></g>; })}
  </Sv><Gr a={0.08} s={2} /></>; };
