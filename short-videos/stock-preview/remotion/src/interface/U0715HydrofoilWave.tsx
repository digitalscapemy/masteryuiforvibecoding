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

/** bot hidrofoil meluncur laju atas ombak bergaya cetakan blok. */
export const U0715HydrofoilWave: React.FC = () => { const t = useT(); const K = '#1b2a4a', P = '#f4ead2'; const wv = (y: N, a: N, L: N, v: N, c: string, lc: string, k: N) => { const off = md(t * v) * L; const pts = ra(Math.ceil(W / L) + 3, (i) => i * L - L - off); return <g key={k}><path d={`M-400 1100V${y}` + pts.map((x) => `L${x} ${y}C${x + L * 0.25} ${y - a * 0.2} ${x + L * 0.4} ${y - a} ${x + L * 0.64} ${y - a}C${x + L * 0.86} ${y - a} ${x + L * 0.9} ${y - a * 0.4} ${x + L * 0.76} ${y - a * 0.34}C${x + L * 0.86} ${y - a * 0.16} ${x + L * 0.94} ${y} ${x + L} ${y}`).join('') + 'V1100Z'} fill={c} stroke={K} strokeWidth={6} strokeLinejoin="round" />{pts.map((x, i) => <g key={i}>{ra(3, (q) => <path key={q} d={`M${x + L * (0.12 + q * 0.08)} ${y + 14 + q * 16}C${x + L * (0.32 + q * 0.06)} ${y - a * 0.1 + q * 16} ${x + L * (0.44 + q * 0.03)} ${y - a * 0.7 + q * 18} ${x + L * 0.64} ${y - a * 0.78 + q * 17}`} stroke={lc} strokeWidth={6} fill="none" strokeLinecap="round" />)}{ra(5, (q) => <circle key={'c' + q} cx={x + L * (0.56 + q * 0.062)} cy={y - a + (q > 2 ? (q - 2) * a * 0.2 : 0) - 2} r={a * 0.1 + q % 2 * 4} fill={P} stroke={K} strokeWidth={4} />)}</g>)}</g>; };
  const y = 520 + wave(t, 2) * 12;
  return <><Sv><defs><LG id="s" c={['#d98f5f', '#f0c98f', '#f4ead2']} /></defs><rect width={W} height={H} fill="url(#s)" /><circle cx={430} cy={330} r={120} fill="#c8402f" />{ra(5, (i) => <path key={i} d={`M${2200 - md(i * 0.21 + t) * 2800} ${130 + i * 62}h${330 - i * 30}q26 0 26 13t-26 13h-${220 - i * 20}`} stroke="#b5683f" strokeWidth={6} fill="none" strokeLinecap="round" opacity={0.6} />)}
    <path d="M1020 660L1340 470L1420 500L1500 462L1860 660Z" fill="#5f8a7a" stroke={K} strokeWidth={6} /><path d="M1340 470L1420 500L1500 462L1560 496L1500 530L1440 512L1370 540L1290 500Z" fill={P} stroke={K} strokeWidth={5} />
    {wv(690, 50, 300, 2, '#7fb09a', '#c3dccb', 0)}{wv(770, 74, 390, 3, '#3f7f86', '#8fc0b8', 1)}
    <g transform={`translate(${980 + wave(t, 1) * 30} ${y}) rotate(${-5 + wave(t, 2, 0.2) * 1.4})`}><path d="M-210 60L-180 290M210 50L190 290" stroke={K} strokeWidth={30} /><path d="M-210 60L-180 290M210 50L190 290" stroke="#b5683f" strokeWidth={16} /><path d="M-270 292Q-180 268 -90 292ZM110 292Q190 268 280 292Z" fill="#b5683f" stroke={K} strokeWidth={7} /><path d="M-380 -30C-200 -44 180 -54 430 -60C380 20 280 70 180 74H-250C-330 70 -370 20 -380 -30Z" fill={P} stroke={K} strokeWidth={10} strokeLinejoin="round" /><path d="M-376 -4C-180 -14 200 -20 408 -28" stroke="#c8402f" strokeWidth={20} /><path d="M-200 -46L-130 -150H90Q170 -140 220 -56Z" fill="#2b4f7a" stroke={K} strokeWidth={9} strokeLinejoin="round" /><path d="M-110 -130H-20V-64H-154ZM6 -130H80Q134 -124 170 -68H6Z" fill="#bfd9d0" stroke={K} strokeWidth={6} /><path d="M-240 -44V-190M-240 -190L-170 -164L-240 -140Z" stroke={K} strokeWidth={8} fill="#c8402f" /><path d="M-60 20a26 26 0 0 1 52 0M-84 20a50 50 0 0 1 100 0M-34 24v2" stroke="#2b4f7a" strokeWidth={11} fill="none" strokeLinecap="round" />
      {[-180, 190].map((x) => ra(12, (i) => { const q = md(i / 12 + t * 6); return <circle key={x + '-' + i} cx={x - q * (180 + i * 13)} cy={250 - Math.sin(q * 2.7) * (60 + i * 7)} r={5 + (i % 4) * 5} fill={P} stroke={K} strokeWidth={4} opacity={1 - q * q} />; }))}{ra(4, (i) => <path key={i} d={`M${-430 - md(t * 7 + i * 0.27) * 260} ${-90 + i * 48}h-130`} stroke={K} strokeWidth={7} strokeLinecap="round" opacity={1 - md(t * 7 + i * 0.27)} />)}</g>
    {wv(880, 92, 480, 4, '#2b4f7a', '#6f9ac4', 2)}{wv(1010, 110, 640, 4, '#1d3a5f', '#5a86ad', 3)}
  </Sv><Gr a={0.16} s={2.2} n={36000} c={['#7a5a30', '#fff']} /></>; };
