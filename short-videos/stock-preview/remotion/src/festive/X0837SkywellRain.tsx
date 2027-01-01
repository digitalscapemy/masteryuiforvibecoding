// @ts-nocheck
import React, {useLayoutEffect, useRef} from 'react';
import {H, TAU, useT, W} from '../lib';

const cl = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const mx = (a, b, k) => a + (b - a) * k;
const sm = (a, b, x) => { const k = cl((x - a) / (b - a)); return k * k * (3 - 2 * k); };
const fr = (x) => ((x % 1) + 1) % 1;
const lg = (c, x0, y0, x1, y1, ...s) => { const g = c.createLinearGradient(x0, y0, x1, y1); s.forEach((v, i) => (Array.isArray(v) ? g.addColorStop(v[0], v[1]) : g.addColorStop(i / (s.length - 1), v))); return g; };
const rg = (c, x, y, r, ...s) => { const g = c.createRadialGradient(x, y, 0, x, y, r); s.forEach((v, i) => (Array.isArray(v) ? g.addColorStop(v[0], v[1]) : g.addColorStop(i / (s.length - 1), v))); return g; };
const fs = (c, f, s, w) => { if (f) { c.fillStyle = f; c.fill(); } if (s) { c.strokeStyle = s; c.lineWidth = w ?? 2; c.stroke(); } };
const ci = (c, x, y, r, f, s, w) => { c.beginPath(); c.arc(x, y, Math.max(0, r), 0, TAU); fs(c, f, s, w); };
const pl = (c, p, f, s, w, open) => { c.beginPath(); p.forEach((q, i) => (i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1]))); if (!open) c.closePath(); fs(c, f, s, w); };
const re = (c, x, y, w, h, f) => { c.fillStyle = f; c.fillRect(x, y, w, h); };
const ln = (c, x0, y0, x1, y1, s, w) => { c.strokeStyle = s; c.lineWidth = w; c.beginPath(); c.moveTo(x0, y0); c.lineTo(x1, y1); c.stroke(); };
const tr = (c, x, y, rot, sx, sy, fn) => { c.save(); c.translate(x, y); if (rot) c.rotate(rot); c.scale(sx, sy); fn(); c.restore(); };
const op = (c, a, fn) => { if (a <= 0.003) return; c.save(); c.globalAlpha *= Math.min(1, a); fn(); c.restore(); };
const cp = (c, shape, fn) => { c.save(); c.beginPath(); shape(); c.clip(); fn(); c.restore(); };
const memo = {};
/** Lapisan pegun: dilukis sekali, diguna semula setiap frame. */
const st = (c, key, fn) => { if (!memo[key]) { const o = document.createElement('canvas'); o.width = W * 2; o.height = H * 2; const g = o.getContext('2d', {willReadFrequently: true}); g.scale(2, 2); g.lineJoin = 'round'; g.lineCap = 'round'; fn(g); memo[key] = o; } c.drawImage(memo[key], 0, 0, W, H); };
const hs = (x, y) => { const s = Math.sin(x * 127.1 + y * 311.7) * 43758.5453; return s - Math.floor(s); };



const draw = (c, t) => {
st(c, 'bg', (g) => { re(g, 0, 0, W, H, '#1d2529'); const sx = 400, sy = 210; re(g, 960 - sx, 540 - sy, sx * 2, sy * 2, lg(g, 560, 330, 1360, 750, '#d6e6ee', '#b7d2e0', '#eef4f2')); tr(g, 1050, 500, 0, 1.6, 0.6, () => ci(g, 0, 0, 220, rg(g, 0, 0, 220, 'rgba(255,255,255,.9)', 'rgba(255,255,255,0)')));
  const side = (a, b, d, e, n, f) => { pl(g, [a, b, e, d], f); const L = (p, q, u) => [mx(p[0], q[0], u), mx(p[1], q[1], u)]; for (let i = 0; i <= n; i++) { const p = L(a, b, i / n), q = L(d, e, i / n); ln(g, ...p, ...q, 'rgba(0,0,0,.38)', 9); ln(g, p[0] + 3, p[1] + 3, q[0] + 5, q[1] + 5, 'rgba(190,210,215,.16)', 4); } for (let r = 1; r < 9; r++) { const u = 1 - (1 - r / 9) ** 1.0; ln(g, ...L(a, d, u), ...L(b, e, u), 'rgba(0,0,0,.2)', 4); } for (let i = 0; i < n; i++) { const p = L(a, b, (i + 0.5) / n); ci(g, p[0], p[1], 9, '#55646a'); ci(g, p[0], p[1], 4.5, '#1d2529'); } };
  const A = [560, 330], B = [1360, 330], C = [1360, 750], D = [560, 750], E = [0, 0], F = [W, 0], G = [W, H], I = [0, H]; side(A, B, E, F, 26, lg(g, 0, 0, 0, 330, '#39464c', '#5b6b72')); side(C, D, G, I, 26, lg(g, 0, 750, 0, 1080, '#7b8b90', '#4b595f')); side(D, A, I, E, 15, lg(g, 0, 0, 560, 0, '#2f3a40', '#4c5a61')); side(B, C, F, G, 15, lg(g, 1360, 0, 1920, 0, '#66767c', '#3a474d')); g.lineWidth = 15; g.strokeStyle = '#8a5a3c'; g.strokeRect(560, 330, 800, 420); g.lineWidth = 4; g.strokeStyle = '#c98d5e'; g.strokeRect(553, 323, 814, 434); });
const drop = (x0, y0, q, a) => { const k = q ** 2.6, k2 = Math.max(0, q - 0.035) ** 2.6, P = (u) => [960 + (x0 - 960) * (1 + u * 4.4), 540 + (y0 - 540) * (1 + u * 4.4)], p = P(k), r = P(k2); op(c, a * sm(0, 0.12, q), () => { ln(c, ...r, ...p, '#eefaff', 1.3 + 7 * k); ci(c, ...p, 1.2 + 6 * k, '#ffffff'); }); };
for (let i = 0; i < 200; i++) drop(560 + 800 * hs(i, 1), 330 + 420 * hs(i, 2), fr(hs(i, 3) + t * (4 + (i % 3))), 0.62);
for (let i = 0; i < 84; i++) { const s = i % 4, u = (Math.floor(i / 4) + 0.5) / 21, p = s === 0 ? [560 + 800 * u, 330] : s === 1 ? [560 + 800 * u, 750] : s === 2 ? [560, 330 + 420 * u] : [1360, 330 + 420 * u]; drop(p[0], p[1], fr(hs(i, 7) + t * 3), 0.95); }
for (let i = 0; i < 3; i++) { const q = fr(i / 3 + t); cp(c, () => c.rect(566, 336, 788, 408), () => tr(c, 300 + q * 1300, 430 + 90 * i, 0, 1.9, 0.5, () => ci(c, 0, 0, 200, rg(c, 0, 0, 200, `rgba(255,255,255,${0.55 * Math.sin(q * Math.PI)})`, 'rgba(255,255,255,0)')))); }
};

/** Hujan cahaya jatuh melalui telaga langit antara empat bumbung. */
export const X0837SkywellRain: React.FC = () => {
  const t = useT(), ref = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => {
    const c = ref.current!.getContext('2d', {willReadFrequently: true})!;
    c.setTransform(2, 0, 0, 2, 0, 0); c.globalAlpha = 1; c.lineCap = 'round'; c.lineJoin = 'round';
    draw(c, t);
  }, [t]);
  return <canvas ref={ref} width={W * 2} height={H * 2} style={{width: W, height: H, display: 'block'}} />;
};
