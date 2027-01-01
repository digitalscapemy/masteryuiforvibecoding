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

const Cv: React.FC<{t: N; d: (c: CanvasRenderingContext2D, t: N) => void}> = ({t, d}) => {
  const ref = React.useRef<HTMLCanvasElement>(null);
  React.useLayoutEffect(() => { const c = ref.current!.getContext('2d', {willReadFrequently: true})!; c.setTransform(2, 0, 0, 2, 0, 0); c.globalAlpha = 1; c.clearRect(0, 0, W, H); d(c, t); });
  return <canvas ref={ref} width={W * 2} height={H * 2} style={{position: 'absolute', inset: 0, width: W, height: H}} />;
};

/** wayar gegelung meregang dan mengecut. */
export const U0778CoiledCordStretch: React.FC = () => { const t = useT(); return <><Sv><defs><LG id="s" c={['#f4f2f8', '#e4e6ef', '#d6dae6']} /><RG id="g" c="#ffffff" a={0.9} /></defs><rect width={W} height={H} fill="url(#s)" /><ellipse cx={960} cy={480} rx={900} ry={400} fill="url(#g)" /></Sv><Cv t={t} d={(c, t) => { const n = 1500, tn = 22; const P: N[][] = []; for (let i = 0; i <= n; i++) { const u = i / n, d = 0.042 * Math.sin(TAU * (u * 2 - t)) + 0.016 * Math.sin(TAU * (u * 3 - t * 2)); const x = -140 + (u + d) * 2200, a = u * tn * TAU, dens = 1 + TAU * 2 * 0.042 * Math.cos(TAU * (u * 2 - t)) + TAU * 3 * 0.016 * Math.cos(TAU * (u * 3 - t * 2)); const R = 150 / Math.sqrt(Math.max(0.5, dens)); P.push([x + Math.cos(a) * 46, 540 + Math.sin(a) * R + 34 * Math.sin(TAU * (u - t)), Math.cos(a), u]); }
      c.lineCap = 'round'; c.globalAlpha = 0.1; c.strokeStyle = '#5a6080'; c.lineWidth = 40; c.beginPath(); c.moveTo(-100, 812); c.lineTo(2100, 812); c.stroke(); c.lineWidth = 78; c.globalAlpha = 0.05; c.stroke(); c.globalAlpha = 1; const col = (u: N, l: N) => { const A = ['#ff9fb0', '#ffc59a', '#a9d8c9', '#9fc0f0', '#c9aef0', '#ff9fb0'], k = cl(u, 0, 0.9999) * 5, i = Math.floor(k); return mx(mx(A[i], A[i + 1], k - i), l < 0 ? '#565a80' : '#ffffff', Math.abs(l)); };
      for (const front of [0, 1]) { let i = 0; while (i < n) { const f = P[i][2] > 0 ? 1 : 0; let j = i; while (j < n && (P[j][2] > 0 ? 1 : 0) === f) j++; if (f === front) { const seg2 = (w: N, l: N, dx: N, dy: N) => { for (let q = Math.max(0, i - 2); q < Math.min(n, j + 1); q += 6) { const e = Math.min(n, q + 7); c.strokeStyle = col(P[q][3], l + (front ? 0 : -0.3) * (l > 0 ? 0.6 : 1)); c.lineWidth = w; c.beginPath(); c.moveTo(P[q][0] + dx, P[q][1] + dy); for (let z = q + 1; z <= e; z++) c.lineTo(P[z][0] + dx, P[z][1] + dy); c.stroke(); } }; seg2(44, -0.38, 2, 4); seg2(37, -0.05, 0, 0); seg2(20, 0.28, -4, -4); seg2(7, 0.8, -8, -7); } i = j; } } }} /><Gr a={0.04} /></>; };
