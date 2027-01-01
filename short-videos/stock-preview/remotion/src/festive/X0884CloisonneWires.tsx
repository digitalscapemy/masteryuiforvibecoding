// @ts-nocheck
import React, {useLayoutEffect, useRef} from 'react';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

const cl = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const mx = (a, b, k) => a + (b - a) * k;
const sm = (a, b, x) => { const k = cl((x - a) / (b - a)); return k * k * (3 - 2 * k); };
const fr = (x) => ((x % 1) + 1) % 1;
const hx = (s) => s[0] === 'r' ? s.match(/[\d.]+/g).slice(0, 3).map(Number) : [1, 3, 5].map((i) => parseInt(s.slice(i, i + 2), 16));
const mc = (a, b, k, o = 1) => { const p = hx(a), q = hx(b); return `rgba(${p.map((v, i) => Math.round(mx(v, q[i], cl(k)))).join()},${o})`; };
const sh = (h, k, o = 1) => (k < 0 ? mc(h, '#000000', -k, o) : mc(h, '#ffffff', k, o));
const lg = (c, x0, y0, x1, y1, ...s) => { const g = c.createLinearGradient(x0, y0, x1, y1); s.forEach((v, i) => (Array.isArray(v) ? g.addColorStop(v[0], v[1]) : g.addColorStop(i / (s.length - 1), v))); return g; };
const rg = (c, x, y, r, ...s) => { const g = c.createRadialGradient(x, y, 0, x, y, r); s.forEach((v, i) => (Array.isArray(v) ? g.addColorStop(v[0], v[1]) : g.addColorStop(i / (s.length - 1), v))); return g; };
const fs = (c, f, s, w) => { if (f) { c.fillStyle = f; c.fill(); } if (s) { c.strokeStyle = s; c.lineWidth = w ?? 2; c.stroke(); } };
const ci = (c, x, y, r, f, s, w) => { c.beginPath(); c.arc(x, y, Math.max(0, r), 0, TAU); fs(c, f, s, w); };
const el = (c, x, y, a, b, rot, f, s, w) => { c.beginPath(); c.ellipse(x, y, Math.abs(a), Math.abs(b), rot, 0, TAU); fs(c, f, s, w); };
const re = (c, x, y, w, h, f) => { c.fillStyle = f; c.fillRect(x, y, w, h); };
const memo = {};
/** Lapisan pegun: dilukis sekali, diguna semula setiap frame. */
const st = (c, key, fn) => { if (!memo[key]) { const o = document.createElement('canvas'); o.width = W * 2; o.height = H * 2; const g = o.getContext('2d', {willReadFrequently: true}); g.scale(2, 2); g.lineJoin = 'round'; g.lineCap = 'round'; fn(g); memo[key] = o; } c.drawImage(memo[key], 0, 0, W, H); };
const spk = (c, n, seed, col, a = 0.06, r = 1.6) => { const q = mulberry32(seed); c.save(); c.fillStyle = col; for (let i = 0; i < n; i++) { c.globalAlpha = a * q(); const s = r * (0.4 + q()); c.fillRect(q() * W, q() * H, s, s); } c.restore(); };
const hs = (x, y) => { const s = Math.sin(x * 127.1 + y * 311.7) * 43758.5453; return s - Math.floor(s); };
const spi = (c, x, y, r, turns, dir, s, w, a0 = 0) => { c.beginPath(); const n = Math.ceil(turns * 22); for (let i = 0; i <= n; i++) { const k = i / n, a = a0 + dir * k * turns * TAU, q = r * (1 - k * 0.92); c.lineTo(x + Math.cos(a) * q, y + Math.sin(a) * q); } c.strokeStyle = s; c.lineWidth = w; c.stroke(); };
/** Titik contoh pada lengkung Bezier. */
const bz = (a, b, d, e, n = 24) => Array.from({length: n + 1}, (_, i) => { const u = i / n, v = 1 - u; return [0, 1].map((q) => v * v * v * a[q] + 3 * v * v * u * b[q] + 3 * v * u * u * d[q] + u * u * u * e[q]); });
const arcP = (x, y, a, b, t0, t1, n = 30) => Array.from({length: n + 1}, (_, i) => { const q = mx(t0, t1, i / n); return [x + Math.cos(q) * a, y + Math.sin(q) * b]; });

const CE = (() => { const o = [], pet = (r0, r1, w, n, off, f) => { for (let i = 0; i < n; i++) { const a = ((i + off) / n) * TAU, p = (r, s) => [Math.cos(a + s) * r, Math.sin(a + s) * r]; o.push({d: [p(r0, 0), ...bz(p(r0, 0), p(mx(r0, r1, 0.35), -w), p(mx(r0, r1, 0.75), -w), p(r1, 0), 9), ...bz(p(r1, 0), p(mx(r0, r1, 0.75), w), p(mx(r0, r1, 0.35), w), p(r0, 0), 9)], f: f[i % f.length], r: (r0 + r1) / 2, a}); } }, ring = (r0, r1, n, f, off = 0) => { for (let i = 0; i < n; i++) { const a = ((i + off) / n) * TAU, b = ((i + 1 + off) / n) * TAU; o.push({d: [...arcP(0, 0, r0, r0, a, b, 6), ...arcP(0, 0, r1, r1, b, a, 6)], f: f[i % f.length], r: (r0 + r1) / 2, a: (a + b) / 2}); } }; ring(0, 46, 6, ['#f2b53a', '#e8912c']); pet(46, 148, 0.34, 8, 0, ['#d8324a', '#ef6a78']); pet(92, 196, 0.2, 8, 0.5, ['#f7c6cc', '#f29aa8']); ring(200, 232, 24, ['#1b3f9c', '#2f66c8']); pet(232, 344, 0.13, 16, 0, ['#1fa39a', '#57c9b6']); pet(262, 348, 0.085, 16, 0.5, ['#f2b53a', '#d8324a']); ring(350, 378, 32, ['#0f6f78', '#f4efe0']); pet(378, 446, 0.07, 24, 0, ['#d8324a', '#2f66c8', '#f2b53a']); return o; })();

const draw = (c, t) => {
st(c, 'bg', (g) => { re(g, 0, 0, W, H, rg(g, 1200, 480, 1400, '#2b4a5c', '#15293a', '#08121c')); spk(g, 5000, 2, '#9fd0e0', 0.06, 2); }); const X = 1190, Y = 540; c.save(); c.translate(X + 18, Y + 30); ci(c, 0, 0, 500, rg(c, 0, 0, 500, 'rgba(0,0,0,.75)', [0.93, 'rgba(0,0,0,.6)'], 'rgba(0,0,0,0)')); c.restore();
c.save(); c.translate(X, Y); c.rotate((TAU / 8) * 0 + 0.05 * wave(t, 1)); ci(c, 0, 0, 478, lg(c, -340, -340, 340, 340, '#fff0b0', '#d9a038', '#8d5c14', '#f2c95e')); ci(c, 0, 0, 460, '#7d5212'); ci(c, 0, 0, 454, '#11606c'); for (let i = 0; i < 90; i++) { const r = 200 + 245 * Math.sqrt(hs(i, 1)), a = hs(i, 2) * TAU; spi(c, Math.cos(a) * r, Math.sin(a) * r, 10, 1.2, i % 2 ? 1 : -1, '#c9952f', 2.2, i); }
const T = fr(t + 0.66); for (const e of CE) { const u = e.r / 450, s = ((e.a / TAU) % 1 + 1) % 1, a = 0.02 + u * 0.4 + s * 0.09, k = sm(a, a + 0.07, T) * (1 - sm(0.76 + (1 - u) * 0.12, 0.82 + (1 - u) * 0.12, T)); c.beginPath(); e.d.forEach((p, i) => (i ? c.lineTo(...p) : c.moveTo(...p))); c.closePath(); c.fillStyle = '#6b4a1c'; c.fill(); if (k > 0.01) { const mxx = Math.cos(e.a) * e.r, my = Math.sin(e.a) * e.r; c.save(); c.clip(); const R = 74 * k; ci(c, mxx, my, R, rg(c, mxx - 12, my - 16, 62, sh(e.f, 0.35), e.f, sh(e.f, -0.3))); el(c, mxx - 9, my - 13, 13 * k, 5 * k, -0.6, 'rgba(255,255,255,.5)'); if (k < 1) ci(c, mxx, my, R, null, 'rgba(255,255,255,.45)', 3); c.restore(); } c.strokeStyle = '#8d5c14'; c.lineWidth = 6.5; c.stroke(); c.strokeStyle = '#ffdf86'; c.lineWidth = 3.2; c.stroke(); }
ci(c, 0, 0, 12, '#ffe9a0', '#8d5c14', 2); c.restore(); const g0 = TAU * t; c.save(); c.beginPath(); c.arc(X, Y, 478, 0, TAU); c.clip(); const gx = X + 260 * Math.cos(g0), gy = Y - 150 + 150 * Math.sin(g0); ci(c, gx, gy, 380, rg(c, gx, gy, 380, 'rgba(255,255,255,.26)', 'rgba(255,255,255,0)')); c.restore();
};

/** Sel dawai emas terisi enamel warna demi warna membentuk medalion. */
export const X0884CloisonneWires: React.FC = () => {
  const t = useT(), ref = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => {
    const c = ref.current!.getContext('2d', {willReadFrequently: true})!;
    c.setTransform(2, 0, 0, 2, 0, 0); c.globalAlpha = 1; c.lineCap = 'round'; c.lineJoin = 'round';
    draw(c, t);
  }, [t]);
  return <canvas ref={ref} width={W * 2} height={H * 2} style={{width: W, height: H, display: 'block'}} />;
};
