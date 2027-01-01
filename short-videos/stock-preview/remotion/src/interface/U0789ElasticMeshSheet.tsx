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

const Cv: React.FC<{t: N; d: (c: CanvasRenderingContext2D, t: N) => void}> = ({t, d}) => {
  const ref = React.useRef<HTMLCanvasElement>(null);
  React.useLayoutEffect(() => { const c = ref.current!.getContext('2d', {willReadFrequently: true})!; c.setTransform(2, 0, 0, 2, 0, 0); c.globalAlpha = 1; c.clearRect(0, 0, W, H); d(c, t); });
  return <canvas ref={ref} width={W * 2} height={H * 2} style={{position: 'absolute', inset: 0, width: W, height: H}} />;
};

/** helaian jaring elastik dengan nod melambung. */
export const U0789ElasticMeshSheet: React.FC = () => { const t = useT(); return <><Sv><defs><LG id="s" c={['#ffffff', '#f1f5ff', '#dbe5ff']} /></defs><rect width={W} height={H} fill="url(#s)" /></Sv><Cv t={t} d={(c, t) => { const nx = 30, nz = 20; const z0 = (i: N, j: N) => { let h = 62 * Math.sin(TAU * (t * 2 - i * 0.07 - j * 0.045)) + 34 * Math.sin(TAU * (t * 3 + i * 0.09 - j * 0.11)); for (const [a, b, p] of [[8, 7, 0], [20, 12, 0.33], [14, 3, 0.66]]) { const d = Math.hypot(i - a, j - b), u = md(t * 2 - p); h += 190 * Math.exp(-d * d / 9) * Math.sin(TAU * u * 2) * Math.exp(-u * 3) * Math.min(1, u * 10) * Math.min(1, (1 - u) * 6); } return h; }; const P = ra(nz, (j) => ra(nx, (i) => { const X = (i - (nx - 1) / 2) * 118, Z = 560 + (nz - 1 - j) * 112, Y = 430 - z0(i, j), f = 1180 / Z; return [960 + X * f * 0.92, 300 + Y * f * 0.95, f, z0(i, j)]; })); const L = (a: N[], b: N[], d: N) => { const h = cl((a[3] + b[3]) / 260 + 0.4); c.strokeStyle = mx('#8fb0ff', '#0a3cff', h); c.globalAlpha = cl(0.16 + d * 0.95); c.lineWidth = 1.2 + d * 2.6 * (0.6 + h * 0.6); c.beginPath(); c.moveTo(a[0], a[1]); c.lineTo(b[0], b[1]); c.stroke(); }; for (let j = 0; j < nz; j++) { const d = (j + 1) / nz; for (let i = 0; i < nx; i++) { if (i < nx - 1) L(P[j][i], P[j][i + 1], d); if (j < nz - 1) L(P[j][i], P[j + 1][i], d); } } for (let j = 0; j < nz; j++) for (let i = 0; i < nx; i++) { const p = P[j][i], d = (j + 1) / nz, big = (i * 7 + j * 11) % 23 === 0; c.globalAlpha = cl(0.3 + d); c.fillStyle = big ? '#ffffff' : '#0a3cff'; c.beginPath(); c.arc(p[0], p[1], (big ? 9 : 3.2) * p[2] * 1.3, 0, TAU); c.fill(); if (big) { c.strokeStyle = '#0a3cff'; c.lineWidth = 4 * p[2]; c.stroke(); } }
      for (let m = 0; m < 34; m++) { const row = m % 2 === 0, u = md(t * (1 + m % 3) + m * 0.618), o = Math.min(1, u * 8, (1 - u) * 8); const at = (w: N) => { if (row) { const j = (m * 7) % nz, x = w * (nx - 1), i = Math.min(nx - 2, Math.floor(x)); return [0, 1, 2].map((k) => lp(P[j][i][k], P[j][i + 1][k], x - i)); } const i = (m * 5) % nx, x = w * (nz - 1), j = Math.min(nz - 2, Math.floor(x)); return [0, 1, 2].map((k) => lp(P[j][i][k], P[j + 1][i][k], x - j)); }; for (let k = 8; k >= 0; k--) { const w = u - k * 0.006; if (w < 0) continue; const p = at(w); c.globalAlpha = o * (1 - k / 9) * (k ? 0.5 : 1); c.fillStyle = k ? '#2b6bff' : '#ff5a2e'; c.beginPath(); c.arc(p[0], p[1], (k ? 8 - k * 0.6 : 10) * p[2] * 1.2, 0, TAU); c.fill(); } } c.globalAlpha = 1; }} /></>; };
