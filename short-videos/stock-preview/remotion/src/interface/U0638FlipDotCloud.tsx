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

/** dinding cakera flip-dot memaparkan awan dan anak panah naik. */
export const U0638FlipDotCloud: React.FC = () => { const t = useT(); const B = [[-9, 2, 5.5], [-3.5, -2.5, 6.6], [4.5, -3.5, 6.8], [10.5, 1.6, 5.6]];
  return <AbsoluteFill style={{background: '#0d0d0f'}}><Cv t={t} d={(c, t) => { const nx = 48, ny = 27, s = 40, r = mulberry32(5); for (let j = 0; j < ny; j++) for (let i = 0; i < nx; i++) { const x = i - 23.5, y = j - 13 + 1, n = r(); const inC = y < 6.5 && (B.some((b) => Math.hypot(x - b[0], y - b[1]) < b[2]) || (y > 1.5 && Math.abs(x) < 12)); const at = (q: N) => { const ay = md(y + q * 30 + 4, 15) - 7.5; const arrow = Math.abs(x) < 1.6 && ay > -3 && ay < 4.5 || (ay <= -0.5 && ay > -5.5 && Math.abs(x) < (ay + 5.5) * 1.05); const w = Math.sin(Math.hypot(x, y - 1) * 0.55 - q * TAU * 3) > 0.72; return inC ? (arrow && y > -8 ? 0 : 1) : w && Math.hypot(x, y * 1.25) > 15 ? 1 : 0; }; const st = 120, k = Math.floor(t * st), f = t * st - k; const a = at(k / st), b = at((k + 1) / st), d = n * 0.4; const u = es((f - d) / 0.6), v = a === b ? a : lp(a, b, u), sc = Math.abs(v * 2 - 1); const X = (i + 0.5) * s, Yy = (j + 0.5) * s; c.fillStyle = '#17171a'; c.beginPath(); c.arc(X, Yy, 18.5, 0, TAU); c.fill(); c.save(); c.translate(X, Yy); c.rotate(-0.78); c.scale(1, Math.max(0.08, sc)); c.fillStyle = v > 0.5 ? (inC ? mx('#ffe433', '#d9b400', n * 0.5) : '#7d6a12') : '#2b2b30'; c.beginPath(); c.arc(0, 0, 17, 0, TAU); c.fill(); if (v > 0.5) { c.fillStyle = 'rgba(255,255,255,.28)'; c.beginPath(); c.arc(-4, -5, 8, 0, TAU); c.fill(); } c.restore(); } }} /></AbsoluteFill>; };
