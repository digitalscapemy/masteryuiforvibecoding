// @ts-nocheck
import React, {useLayoutEffect, useRef} from 'react';
import {H, TAU, useT, W} from '../lib';

const cl = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const mx = (a, b, k) => a + (b - a) * k;
const fr = (x) => ((x % 1) + 1) % 1;
const hx = (s) => s[0] === 'r' ? s.match(/[\d.]+/g).slice(0, 3).map(Number) : s.length === 4 ? [1, 2, 3].map((i) => parseInt(s[i] + s[i], 16)) : [1, 3, 5].map((i) => parseInt(s.slice(i, i + 2), 16));
const mc = (a, b, k, o = 1) => { const p = hx(a), q = hx(b); return `rgba(${p.map((v, i) => Math.round(mx(v, q[i], cl(k)))).join()},${o})`; };
const sh = (h, k, o = 1) => (k < 0 ? mc(h, '#000000', -k, o) : mc(h, '#ffffff', k, o));
const lg = (c, x0, y0, x1, y1, ...s) => { const g = c.createLinearGradient(x0, y0, x1, y1); s.forEach((v, i) => (Array.isArray(v) ? g.addColorStop(v[0], v[1]) : g.addColorStop(i / (s.length - 1), v))); return g; };
const rg = (c, x, y, r, ...s) => { const g = c.createRadialGradient(x, y, 0, x, y, r); s.forEach((v, i) => (Array.isArray(v) ? g.addColorStop(v[0], v[1]) : g.addColorStop(i / (s.length - 1), v))); return g; };
const fs = (c, f, s, w) => { if (f) { c.fillStyle = f; c.fill(); } if (s) { c.strokeStyle = s; c.lineWidth = w ?? 2; c.stroke(); } };
const ci = (c, x, y, r, f, s, w) => { c.beginPath(); c.arc(x, y, Math.max(0, r), 0, TAU); fs(c, f, s, w); };
const re = (c, x, y, w, h, f) => { c.fillStyle = f; c.fillRect(x, y, w, h); };



const draw = (c, t) => {
re(c, 0, 0, W, H, '#7a0c1a'); const Q = 0.66, N = 12, f = fr(t) * 2, PL = [['#c4202a', '#ee5a4a', '#ffd9a0'], ['#f6e6c8', '#ffffff', '#c4202a'], ['#e5a034', '#ffd878', '#8f0f1b'], ['#8f0f1b', '#c4262e', '#f2c04c']]; for (let i = 8; i >= -N; i--) { const z = i + fr(f), idx = (((i - Math.floor(f)) % 2) + 2) % 2, j4 = idx * 2, R = 520 * Q ** -z, n = 12; for (const s of [0, 1]) { const C0 = PL[j4 + s], r = R * (s ? 0.83 : 1), a0 = (s ? TAU / 24 : 0) + (s ? 1 : -1) * (TAU / 12) * t; if (r < 2 || r > 9000) continue; if (r * 0.62 > 1300) continue; c.save(); c.translate(960, 540); c.rotate(a0); for (let k = 0; k < n; k++) { c.rotate(TAU / n); const P = () => { c.beginPath(); c.moveTo(0, 0); c.bezierCurveTo(r * 0.34, -r * 0.3, r * 0.74, -r * 0.3, r, 0); c.bezierCurveTo(r * 0.74, r * 0.3, r * 0.34, r * 0.3, 0, 0); c.closePath(); }; P(); c.fillStyle = lg(c, r * 0.45, 0, r, 0, sh(C0[0], -0.3), C0[0], C0[1]); c.fill(); c.strokeStyle = C0[2]; c.lineWidth = r * 0.009; c.stroke(); c.beginPath(); c.moveTo(r * 0.58, 0); c.bezierCurveTo(r * 0.68, -r * 0.1, r * 0.8, -r * 0.1, r * 0.89, 0); c.bezierCurveTo(r * 0.8, r * 0.1, r * 0.68, r * 0.1, r * 0.58, 0); c.fillStyle = C0[2]; c.fill(); ci(c, r * 0.775, 0, r * 0.021, C0[0]); } for (let k = 0; k < n; k++) { const a = ((k + 0.5) / n) * TAU; ci(c, r * 0.72 * Math.cos(a), r * 0.72 * Math.sin(a), r * 0.022, C0[2]); } c.restore(); } ci(c, 960, 540, R * 0.6, rg(c, 960, 540, R * 0.6, 'rgba(60,0,10,0)', [0.8, 'rgba(60,0,10,.1)'], 'rgba(60,0,10,.42)')); }
ci(c, 960, 540, 60, rg(c, 960, 540, 60, 'rgba(255,240,200,.95)', 'rgba(255,214,130,0)'));
};

/** Zum tanpa henti ke dalam bunga geometri di dalam bunga. */
export const X1000InfiniteFlowerZoom: React.FC = () => {
  const t = useT(), ref = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => {
    const c = ref.current!.getContext('2d', {willReadFrequently: true})!;
    c.setTransform(2, 0, 0, 2, 0, 0); c.globalAlpha = 1; c.lineCap = 'round'; c.lineJoin = 'round';
    draw(c, t);
  }, [t]);
  return <canvas ref={ref} width={W * 2} height={H * 2} style={{width: W, height: H, display: 'block'}} />;
};
