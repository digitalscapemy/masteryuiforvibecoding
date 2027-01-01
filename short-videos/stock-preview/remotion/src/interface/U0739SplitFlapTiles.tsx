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

/** papan jubin terbalik bertukar warna berombak. */
export const U0739SplitFlapTiles: React.FC = () => { const t = useT(); const P = ['#14110f', '#e9a22f', '#14110f', '#c9562f', '#f2e3c4', '#14110f']; return <AbsoluteFill style={{background: '#0a0908'}}><Cv t={t} d={(c, t) => { const nx = 20, ny = 9, w = W / nx, h = H / ny, r = mulberry32(6); for (let j = 0; j < ny; j++) for (let i = 0; i < nx; i++) { const n = r(), d = (i * 0.9 + j * 1.5 + Math.sin(i * 0.5 + j) * 1.6) / 30 + n * 0.03; const v = t * 6 - d * 3 + 60, k = Math.floor(v), f = cl((v - k) / 0.34), a = md(k, 6), b = md(k + 1, 6); const f2 = v - k < 0.34 ? f : 1; const ca = P[a], cb = P[b]; const x = i * w + 4, y = j * h + 4, ww = w - 8, hh = h - 8, m = y + hh / 2; const cell = (top: boolean, col: string, sy: N, sh: N) => { c.save(); c.translate(0, m); c.scale(1, sy); const gy = top ? -hh / 2 : 1.5; c.fillStyle = mx(col, '#000000', sh); c.beginPath(); c.roundRect(x, gy, ww, hh / 2 - 1.5, top ? [9, 9, 2, 2] : [2, 2, 9, 9]); c.fill(); if (col === '#e9a22f' || col === '#c9562f') { c.fillStyle = col === '#e9a22f' ? '#14110f' : '#f2e3c4'; c.save(); c.beginPath(); c.rect(x, gy, ww, hh / 2 - 1.5); c.clip(); c.beginPath(); if (col === '#e9a22f') c.arc(x + ww / 2, 0, hh * 0.2, 0, TAU); else { c.moveTo(x + ww / 2, -hh * 0.26); c.lineTo(x + ww / 2 + hh * 0.26, 0); c.lineTo(x + ww / 2, hh * 0.26); c.lineTo(x + ww / 2 - hh * 0.26, 0); } c.globalAlpha = 0.85; c.fill(); c.restore(); } c.globalAlpha = 0.09; c.fillStyle = '#fff'; c.fillRect(x + 4, top ? gy + 3 : gy, ww - 8, 4); c.globalAlpha = 1; c.restore(); };
      c.fillStyle = '#050404'; c.beginPath(); c.roundRect(x - 2, y - 2, ww + 4, hh + 4, 11); c.fill(); cell(true, cb, 1, 0.05); cell(false, f2 >= 1 ? cb : ca, 1, 0.14 + (f2 < 1 && f2 > 0.5 ? (1 - f2) * 0.6 : 0)); if (f2 < 0.5) cell(true, ca, Math.cos(f2 * Math.PI), f2 * 0.9); else if (f2 < 1) cell(false, cb, -Math.cos(f2 * Math.PI), (1 - f2) * 0.7); c.fillStyle = '#4a4038'; c.fillRect(x - 2, m - 9, 5, 18); c.fillRect(x + ww - 3, m - 9, 5, 18); } }} /></AbsoluteFill>; };
