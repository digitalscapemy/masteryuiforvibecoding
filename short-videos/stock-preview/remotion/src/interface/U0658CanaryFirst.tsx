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

/** seekor kenari kuning terbang dahulu sebelum kawanan. */
const Bd: React.FC<{x: N; y: N; s: N; f: N; c: string[]; r?: N}> = ({x, y, s, f, c, r = 0}) => <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}><path d={`M-10 -14C-30 ${-60 - f * 66} -70 ${-80 - f * 96} -120 ${-64 - f * 120}C-104 ${-40 - f * 70} -70 ${-10 - f * 20} -44 4Z`} fill={c[2]} /><path d="M-80 10L-176 -6L-168 12L-182 28L-84 26Z" fill={c[2]} /><path d="M-100 20C-70 -24 -10 -42 40 -34C60 -62 108 -60 116 -26L140 -16L114 -8C104 26 50 48 0 44C-40 42 -76 34 -100 20Z" fill={c[0]} /><path d="M-60 26C-20 48 50 46 92 10C70 52 -10 62 -60 26Z" fill={c[1]} opacity={0.8} /><path d="M114 -28L142 -16L114 -6Z" fill="#e88a3a" /><circle cx={92} cy={-28} r={6} fill="#2a2630" /><circle cx={94} cy={-30} r={2} fill="#fff" /><path d={`M30 -16C10 ${-60 - f * 80} -30 ${-96 - f * 120} -96 ${-90 - f * 130}C-84 ${-62 - f * 84} -56 ${-20 - f * 30} -20 14C0 18 20 6 30 -16Z`} fill={c[3]} />{[0.35, 0.6, 0.82].map((k) => <path key={k} d={`M${20 - k * 30} ${-6 + k * 12}Q${-10 - k * 30} ${-40 - f * 60 * k} ${-90 + k * 20} ${-86 - f * 124 + k * 46}`} stroke={c[1]} strokeWidth={3} fill="none" opacity={0.6} />)}</g>;
export const U0658CanaryFirst: React.FC = () => { const t = useT(); const Yl = ['#ffd33d', '#f0a821', '#f6bd2c', '#ffe27a'], Gy = ['#a9b9c9', '#8296ac', '#8fa3b8', '#c6d3df'];
  return <><Sv><defs><LG id="s" c={['#dbe9f2', '#f3f4ee', '#fbead5']} />{['#9fc2da', '#c9dbe2', '#f2cfae', '#b9cfe0'].map((c, i) => <RG key={i} id={'w' + i} c={c} a={0.75} />)}<RG id="y" c="#ffe17a" a={0.8} /></defs><rect width={W} height={H} fill="url(#s)" />{ra(13, (i) => <ellipse key={i} cx={md(i * 0.137 - t) * 2900 - 480} cy={120 + (i * 211 % 860)} rx={400 + i % 4 * 80} ry={110 + i % 3 * 50} fill={`url(#w${i % 4})`} />)}
    {ra(3, (k) => <path key={k} d={`M0 ${930 + k * 50}Q480 ${860 + k * 40} 960 ${930 + k * 46}T1920 ${910 + k * 50}V1080H0Z`} fill={['#a9c4cc', '#8fb0b4', '#6f979a'][k]} opacity={0.55} />)}
    {ra(11, (i) => { const row = Math.floor(i / 3), x = 760 - row * 170 - (i % 3) * 84 + wave(t, 1, i * 0.13) * 22, y = 480 + ((i % 3) - 1) * 170 + (row % 2) * 70 + wave(t, 2, i * 0.19) * 16; return <Bd key={i} x={x} y={y} s={0.72 - row * 0.07} f={wave(t, 9, i * 0.17)} c={Gy} r={-4} />; })}
    <ellipse cx={1330} cy={430} rx={420} ry={330} fill="url(#y)" />{ra(5, (i) => <path key={i} d={`M${1120 - i * 30} ${430 + (i - 2) * 46}h${-110 - md(t * 6 + i * 0.3) * 120}`} stroke="#f0c04a" strokeWidth={5} strokeLinecap="round" opacity={0.7 * (1 - md(t * 6 + i * 0.3))} />)}
    <Bd x={1340 + wave(t, 1) * 30} y={430 + wave(t, 2) * 20} s={1.7} f={wave(t, 9)} c={Yl} r={-6} />
  </Sv><Gr a={0.13} n={42000} c={['#fff', '#8a9aa5']} s={2.4} /></>; };
