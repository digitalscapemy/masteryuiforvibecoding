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

/** corak batik awan berlapis mengalir. */
export const U0644MegaCloudBatik: React.FC = () => { const t = useT(); const pal = ['#f6ead2', '#9fc0e0', '#4d7fbd', '#23498f', '#132a63', '#b3312c', '#e0705a', '#f4c9a6'];
  const mot = (x: N, y: N, s: N, f: N, id: N) => { const D = 'M-230 60C-330 60 -330 -50 -230 -56C-250 -150 -110 -180 -70 -110C-30 -200 120 -190 120 -90C200 -130 290 -60 230 10C300 50 250 110 180 90C120 140 30 120 10 84C-60 140 -190 130 -230 60Z'; return <g key={id} transform={`translate(${x} ${y}) scale(${s * f} ${s})`}>{ra(9, (i) => { const q = 1 - (i - md(t * 8)) / 8; if (q <= 0.02) return null; const k = Math.min(1, q); return <path key={i} d={D} fill={pal[md(i + Math.floor(t * 8) + id * 3, 8)]} stroke="#f6ead2" strokeWidth={5 / k} transform={`translate(${(1 - k) * -14} ${(1 - k) * 10}) scale(${k})`} opacity={i === 0 ? 1 : 1} />; })}<path d={D} fill="none" stroke="#f6ead2" strokeWidth={9} /></g>; };
  return <><Sv bg="#132a63">{ra(20, (j) => ra(34, (i) => <g key={i + '-' + j} transform={`translate(${i * 60 + (j % 2) * 30} ${j * 58 + 10})`}><circle r={4.5} fill="#f6ead2" opacity={0.75} /><path d="M-13 0h5M8 0h5M0 -13v5M0 8v5" stroke="#9fc0e0" strokeWidth={3} /></g>))}
    {[[250, 200, 1.05, 1], [860, 150, 0.9, -1], [1430, 230, 1.1, 1], [1900, 120, 0.9, -1], [-20, 560, 0.95, -1], [560, 560, 1.15, 1], [1180, 560, 1, -1], [1760, 590, 1.1, 1], [240, 930, 1.05, 1], [860, 960, 1, -1], [1450, 920, 1.1, 1], [1960, 980, 0.9, 1]].map((m, i) => mot(m[0], m[1] + wave(t, 1, i * 0.13) * 8, m[2], m[3], i))}
  </Sv><Gr a={0.16} n={50000} c={['#f6ead2', '#0b1a40']} s={2} /></>; };
