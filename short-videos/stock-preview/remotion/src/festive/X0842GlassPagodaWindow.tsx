// @ts-nocheck
import React, {useLayoutEffect, useRef} from 'react';
import {H, TAU, useT, W, wave} from '../lib';

const cl = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const mx = (a, b, k) => a + (b - a) * k;
const fr = (x) => ((x % 1) + 1) % 1;
const hx = (s) => s[0] === 'r' ? s.match(/[\d.]+/g).slice(0, 3).map(Number) : [1, 3, 5].map((i) => parseInt(s.slice(i, i + 2), 16));
const mc = (a, b, k, o = 1) => { const p = hx(a), q = hx(b); return `rgba(${p.map((v, i) => Math.round(mx(v, q[i], cl(k)))).join()},${o})`; };
const sh = (h, k, o = 1) => (k < 0 ? mc(h, '#000000', -k, o) : mc(h, '#ffffff', k, o));
const lg = (c, x0, y0, x1, y1, ...s) => { const g = c.createLinearGradient(x0, y0, x1, y1); s.forEach((v, i) => (Array.isArray(v) ? g.addColorStop(v[0], v[1]) : g.addColorStop(i / (s.length - 1), v))); return g; };
const rg = (c, x, y, r, ...s) => { const g = c.createRadialGradient(x, y, 0, x, y, r); s.forEach((v, i) => (Array.isArray(v) ? g.addColorStop(v[0], v[1]) : g.addColorStop(i / (s.length - 1), v))); return g; };
const fs = (c, f, s, w) => { if (f) { c.fillStyle = f; c.fill(); } if (s) { c.strokeStyle = s; c.lineWidth = w ?? 2; c.stroke(); } };
const ci = (c, x, y, r, f, s, w) => { c.beginPath(); c.arc(x, y, Math.max(0, r), 0, TAU); fs(c, f, s, w); };
const pl = (c, p, f, s, w, open) => { c.beginPath(); p.forEach((q, i) => (i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1]))); if (!open) c.closePath(); fs(c, f, s, w); };
const rr = (c, x, y, w, h, r, f, s, lw) => { c.beginPath(); c.roundRect(x, y, w, h, r); fs(c, f, s, lw); };
const re = (c, x, y, w, h, f) => { c.fillStyle = f; c.fillRect(x, y, w, h); };
const op = (c, a, fn) => { if (a <= 0.003) return; c.save(); c.globalAlpha *= Math.min(1, a); fn(); c.restore(); };
const memo = {};
/** Lapisan pegun: dilukis sekali, diguna semula setiap frame. */
const st = (c, key, fn) => { if (!memo[key]) { const o = document.createElement('canvas'); o.width = W * 2; o.height = H * 2; const g = o.getContext('2d', {willReadFrequently: true}); g.scale(2, 2); g.lineJoin = 'round'; g.lineCap = 'round'; fn(g); memo[key] = o; } c.drawImage(memo[key], 0, 0, W, H); };
const hs = (x, y) => { const s = Math.sin(x * 127.1 + y * 311.7) * 43758.5453; return s - Math.floor(s); };
/** Titik contoh pada lengkung Bezier. */
const bz = (a, b, d, e, n = 24) => Array.from({length: n + 1}, (_, i) => { const u = i / n, v = 1 - u; return [0, 1].map((q) => v * v * v * a[q] + 3 * v * v * u * b[q] + 3 * v * u * u * d[q] + u * u * u * e[q]); });

const CX = 960, CYY = 540, WIN = (g) => { g.beginPath(); g.moveTo(560, 1010); g.lineTo(560, 400); g.arc(960, 400, 400, Math.PI, 0); g.lineTo(1360, 1010); g.closePath(); };
const CE = (() => { const o = [], sx = 1090, sy = 330; for (let r = 0; r < 8; r++) { const n = [1, 8, 12, 16, 20, 22, 24, 26][r], a = [0, 88, 150, 230, 325, 440, 590, 780][r], b = [88, 150, 230, 325, 440, 590, 780, 1000][r]; for (let i = 0; i < n; i++) { const p = [], t0 = ((i + (r % 2) * 0.5) / n) * TAU, t1 = ((i + 1 + (r % 2) * 0.5) / n) * TAU; for (let q = 0; q <= 8; q++) p.push([sx + Math.cos(mx(t0, t1, q / 8)) * b, sy + Math.sin(mx(t0, t1, q / 8)) * b]); if (r) for (let q = 8; q >= 0; q--) p.push([sx + Math.cos(mx(t0, t1, q / 8)) * a, sy + Math.sin(mx(t0, t1, q / 8)) * a]); o.push({p, f: r === 0 ? '#ffdd66' : r < 3 ? ['#ff9a3c', '#ffb84a', '#f2782e'][(i + r) % 3] : ['#2f6fc4', '#3f8fd6', '#5aa9e0', '#2b55a4', '#6cc0d8'][(i * 2 + r) % 5]}); } } const X = 850; for (let i = 0; i < 5; i++) { const y = 905 - i * 122, w = 196 - i * 27, h = 62; for (let q = -2; q < 2; q++) o.push({p: [[X + (q * w) / 3.1, y - h], [X + ((q + 1) * w) / 3.1, y - h], [X + ((q + 1) * w) / 3.1, y], [X + (q * w) / 3.1, y]], f: (q + i) % 2 ? '#ffcf5c' : '#ffe9a8'}); for (const s of [-1, 1]) { const E = bz([X + s * w, y - h - 16], [X + s * w * 0.8, y - h - 2], [X + s * w * 0.7, y - h - 30], [X + s * w * 0.5, y - h - 60], 8); o.push({p: [...E, [X, y - h - 60], [X, y - h + 6], [X + s * w * 0.6, y - h + 4]], f: s > 0 ? '#c2232e' : '#e23a3a'}); } } o.push({p: [[X - 12, 295], [X + 12, 295], [X, 215]], f: '#ffdd66'}); for (let i = 0; i < 9; i++) { const x = 540 + i * 95, k = i % 2; o.push({p: [[x - 20, 1020], [x - 10, 930 - k * 24 - 20 * hs(i, 2)], [x + 50, 905 - 40 * hs(i, 3)], [x + 105, 940], [x + 115, 1020]], f: ['#2f8a55', '#57b06a', '#1f6f58'][i % 3]}); } return o.map((e) => { const m = e.p.reduce((s, q) => [s[0] + q[0] / e.p.length, s[1] + q[1] / e.p.length], [0, 0]); return {...e, m}; }); })();

const draw = (c, t) => {
st(c, 'bg', (g) => { re(g, 0, 0, W, H, rg(g, 960, 500, 1200, '#2b2230', '#15101a', '#08060b')); for (let j = 0; j < 15; j++) for (let i = 0; i < 18; i++) rr(g, i * 118 - (j % 2) * 59, j * 74, 113, 69, 5, `rgba(255,220,200,${0.015 + 0.035 * hs(i, j)})`); });
const lx = 960 + 330 * Math.cos(TAU * t), ly = 520 + 280 * Math.sin(TAU * t);
c.save(); WIN(c); c.clip(); CE.forEach((e, i) => { const d = Math.hypot(e.m[0] - lx, e.m[1] - ly), l = Math.exp(-((d / 330) ** 2)), v = hs(i, 4) * 0.2 - 0.1; pl(c, e.p, lg(c, e.m[0] - 60, e.m[1] - 60, e.m[0] + 60, e.m[1] + 60, sh(e.f, -0.12 + 0.7 * l + v), sh(e.f, -0.28 + 0.5 * l + v)), '#120c10', 9); pl(c, e.p, null, 'rgba(150,140,150,.3)', 1.6); }); c.restore();
WIN(c); c.strokeStyle = '#0c080b'; c.lineWidth = 30; c.stroke(); WIN(c); c.strokeStyle = '#5b4a44'; c.lineWidth = 9; c.stroke();
op(c, 0.55, () => { for (let i = 0; i < 9; i++) { const q = i / 8, x = 560 + q * 800, l = Math.exp(-(((x - lx) / 380) ** 2)); pl(c, [[x - 40, 1014], [x + 50, 1014], [x + (x - lx) * 0.55 + 110, 1090], [x + (x - lx) * 0.55 - 90, 1090]], ['rgba(70,150,230,', 'rgba(255,190,80,', 'rgba(230,60,70,'][i % 3] + (0.2 + 0.55 * l) + ')'); } });
ci(c, lx, ly, 560, rg(c, lx, ly, 560, 'rgba(255,240,200,.13)', 'rgba(255,220,160,0)'));
for (let i = 0; i < 46; i++) { const q = fr(hs(i, 1) + t), x = 400 + 1120 * hs(i, 2) + 30 * wave(t, 1, hs(i, 3)); op(c, 0.5 * Math.sin(q * Math.PI), () => ci(c, x, 1060 - q * 900, 1.5 + 2 * hs(i, 4), '#fff1cc')); }
};

/** Pagoda dalam tingkap kaca warna, cahaya bergerak melalui kepingan. */
export const X0842GlassPagodaWindow: React.FC = () => {
  const t = useT(), ref = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => {
    const c = ref.current!.getContext('2d', {willReadFrequently: true})!;
    c.setTransform(2, 0, 0, 2, 0, 0); c.globalAlpha = 1; c.lineCap = 'round'; c.lineJoin = 'round';
    draw(c, t);
  }, [t]);
  return <canvas ref={ref} width={W * 2} height={H * 2} style={{width: W, height: H, display: 'block'}} />;
};
