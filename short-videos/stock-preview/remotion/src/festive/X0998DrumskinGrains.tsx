// @ts-nocheck
import React, {useLayoutEffect, useRef} from 'react';
import {H, mulberry32, TAU, useT, W} from '../lib';

const cl = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const mx = (a, b, k) => a + (b - a) * k;
const sm = (a, b, x) => { const k = cl((x - a) / (b - a)); return k * k * (3 - 2 * k); };
const fr = (x) => ((x % 1) + 1) % 1;
const lg = (c, x0, y0, x1, y1, ...s) => { const g = c.createLinearGradient(x0, y0, x1, y1); s.forEach((v, i) => (Array.isArray(v) ? g.addColorStop(v[0], v[1]) : g.addColorStop(i / (s.length - 1), v))); return g; };
const rg = (c, x, y, r, ...s) => { const g = c.createRadialGradient(x, y, 0, x, y, r); s.forEach((v, i) => (Array.isArray(v) ? g.addColorStop(v[0], v[1]) : g.addColorStop(i / (s.length - 1), v))); return g; };
const fs = (c, f, s, w) => { if (f) { c.fillStyle = f; c.fill(); } if (s) { c.strokeStyle = s; c.lineWidth = w ?? 2; c.stroke(); } };
const ci = (c, x, y, r, f, s, w) => { c.beginPath(); c.arc(x, y, Math.max(0, r), 0, TAU); fs(c, f, s, w); };
const re = (c, x, y, w, h, f) => { c.fillStyle = f; c.fillRect(x, y, w, h); };
const memo = {};
/** Lapisan pegun: dilukis sekali, diguna semula setiap frame. */
const st = (c, key, fn) => { if (!memo[key]) { const o = document.createElement('canvas'); o.width = W * 2; o.height = H * 2; const g = o.getContext('2d', {willReadFrequently: true}); g.scale(2, 2); g.lineJoin = 'round'; g.lineCap = 'round'; fn(g); memo[key] = o; } c.drawImage(memo[key], 0, 0, W, H); };
const hs = (x, y) => { const s = Math.sin(x * 127.1 + y * 311.7) * 43758.5453; return s - Math.floor(s); };
const shad = (c, x, y, a, b, f = '60,30,20', o = 0.45) => { c.save(); c.translate(x, y); c.scale(1, b / a); ci(c, 0, 0, a, rg(c, 0, 0, a, `rgba(${f},${o})`, [0.5, `rgba(${f},${o * 0.5})`], `rgba(${f},0)`)); c.restore(); };

const GR = (() => { const r = mulberry32(98), md = [(x, y) => { const q = Math.hypot(x, y), a = Math.atan2(y, x); return Math.cos(q * 9.2) + 0.9 * Math.cos(6 * a) * Math.sin(q * 5.2); }, (x, y) => { const q = Math.hypot(x, y), a = Math.atan2(y, x); return Math.cos(q * 13) * 0.9 + Math.cos(8 * a) * Math.sin(q * 7.4); }, (x, y) => Math.cos(x * 7) * Math.cos(y * 7) + 0.8 * Math.cos(Math.hypot(x, y) * 10)], o = []; for (let i = 0; i < 5200; i++) { const P = []; let x = 0, y = 0; do { x = r() * 2 - 1; y = r() * 2 - 1; } while (x * x + y * y > 0.9); for (const f of md) { let a = x, b = y; for (let k = 0; k < 26; k++) { const e = 0.004, v = f(a, b), gx = (f(a + e, b) - v) / e, gy = (f(a, b + e) - v) / e, g2 = gx * gx + gy * gy + 2; a -= 0.4 * v * gx / g2; b -= 0.4 * v * gy / g2; } const l = Math.hypot(a, b); if (l > 0.95) { a *= 0.95 / l; b *= 0.95 / l; } P.push([a + 0.018 * (r() - 0.5), b + 0.018 * (r() - 0.5)]); } o.push([P, r(), r(), r()]); } return o; })();

const draw = (c, t) => {
st(c, 'bg', (g) => { re(g, 0, 0, W, H, lg(g, 0, 0, W, H, '#4a2416', '#331509', '#1f0c06')); for (let i = 0; i < 60; i++) { const y = i * 19; g.beginPath(); for (let x = 0; x <= W; x += 60) g.lineTo(x, y + 7 * Math.sin(x / 300 + i)); g.strokeStyle = `rgba(${i % 3 ? '20,6,0' : '140,80,40'},.22)`; g.lineWidth = 2 + 4 * hs(i, 1); g.stroke(); } shad(g, 985, 575, 590, 575, '0,0,0', 0.75); ci(g, 960, 540, 518, lg(g, 500, 0, 1420, H, '#e5383c', '#a5141f', '#5b0710')); ci(g, 960, 540, 476, rg(g, 900, 460, 640, '#d93036', '#b81c26', '#7d0d19')); for (let i = 0; i < 44; i++) { const a = (i / 44) * TAU, x = 960 + 497 * Math.cos(a), y = 540 + 497 * Math.sin(a); ci(g, x + 2, y + 4, 11, 'rgba(50,0,6,.5)'); ci(g, x, y, 10.5, rg(g, x - 3, y - 4, 15, '#fff6cc', '#d9a038', '#7a4a10')); } ci(g, 960, 540, 478, null, 'rgba(60,0,8,.5)', 6); });
const u = fr(t) * 3, k = Math.floor(u), v = sm(0.5, 0.95, fr(u)), ji = Math.sin(v * Math.PI); for (let i = 0; i < 4; i++) { const q = fr(t * 6 + i / 4); ci(c, 960, 540, 470 * q, null, `rgba(255,190,150,${0.14 * (1 - q) * (0.3 + ji)})`, 5); } const L = [[], [], []]; GR.forEach(([P, a, b, s], i) => { const A = P[k], B = P[(k + 1) % 3], w = sm(0, 1, cl(v * 1.5 - a * 0.5)), m = Math.sin(w * Math.PI), jx = m * 0.05 * Math.sin(TAU * (b * 7 + t * 30)), jy = m * 0.05 * Math.cos(TAU * (a * 9 + t * 27)); L[i % 3].push([960 + 470 * (mx(A[0], B[0], w) + jx), 540 + 470 * (mx(A[1], B[1], w) + jy) - 16 * m * b, 1.7 + 2 * s]); }); c.fillStyle = 'rgba(50,0,6,.4)'; c.beginPath(); for (const l of L) for (const [x, y, r] of l) { c.moveTo(x + 2 + r, y + 4); c.arc(x + 2, y + 4, r, 0, TAU); } c.fill(); L.forEach((l, q) => { c.fillStyle = ['#c98a24', '#f2c65a', '#ffebae'][q]; c.beginPath(); for (const [x, y, r] of l) { c.moveTo(x + r, y); c.arc(x, y, r, 0, TAU); } c.fill(); });
};

/** Butir emas menyusun corak getaran berubah di permukaan gegendang merah. */
export const X0998DrumskinGrains: React.FC = () => {
  const t = useT(), ref = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => {
    const c = ref.current!.getContext('2d', {willReadFrequently: true})!;
    c.setTransform(2, 0, 0, 2, 0, 0); c.globalAlpha = 1; c.lineCap = 'round'; c.lineJoin = 'round';
    draw(c, t);
  }, [t]);
  return <canvas ref={ref} width={W * 2} height={H * 2} style={{width: W, height: H, display: 'block'}} />;
};
