// @ts-nocheck
import React, {useLayoutEffect, useRef} from 'react';
import {H, mulberry32, TAU, useT, W} from '../lib';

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
const cu = (c, p, f, s, w, closed) => { c.beginPath(); const n = p.length; if (closed) { c.moveTo((p[n - 1][0] + p[0][0]) / 2, (p[n - 1][1] + p[0][1]) / 2); for (let i = 0; i < n; i++) { const q = p[(i + 1) % n]; c.quadraticCurveTo(p[i][0], p[i][1], (p[i][0] + q[0]) / 2, (p[i][1] + q[1]) / 2); } } else { c.moveTo(p[0][0], p[0][1]); for (let i = 1; i < n - 1; i++) c.quadraticCurveTo(p[i][0], p[i][1], (p[i][0] + p[i + 1][0]) / 2, (p[i][1] + p[i + 1][1]) / 2); c.lineTo(p[n - 1][0], p[n - 1][1]); } fs(c, f, s, w); };
const rr = (c, x, y, w, h, r, f, s, lw) => { c.beginPath(); c.roundRect(x, y, w, h, r); fs(c, f, s, lw); };
const re = (c, x, y, w, h, f) => { c.fillStyle = f; c.fillRect(x, y, w, h); };
const ln = (c, x0, y0, x1, y1, s, w) => { c.strokeStyle = s; c.lineWidth = w; c.beginPath(); c.moveTo(x0, y0); c.lineTo(x1, y1); c.stroke(); };
const memo = {};
/** Lapisan pegun: dilukis sekali, diguna semula setiap frame. */
const st = (c, key, fn) => { if (!memo[key]) { const o = document.createElement('canvas'); o.width = W * 2; o.height = H * 2; const g = o.getContext('2d', {willReadFrequently: true}); g.scale(2, 2); g.lineJoin = 'round'; g.lineCap = 'round'; fn(g); memo[key] = o; } c.drawImage(memo[key], 0, 0, W, H); };
const hs = (x, y) => { const s = Math.sin(x * 127.1 + y * 311.7) * 43758.5453; return s - Math.floor(s); };
/** Titik contoh pada lengkung Bezier. */
const bz = (a, b, d, e, n = 24) => Array.from({length: n + 1}, (_, i) => { const u = i / n, v = 1 - u; return [0, 1].map((q) => v * v * v * a[q] + 3 * v * v * u * b[q] + 3 * v * u * u * d[q] + u * u * u * e[q]); });
const shad = (c, x, y, a, b, f = '60,30,20', o = 0.45) => { c.save(); c.translate(x, y); c.scale(1, b / a); ci(c, 0, 0, a, rg(c, 0, 0, a, `rgba(${f},${o})`, [0.5, `rgba(${f},${o * 0.5})`], `rgba(${f},0)`)); c.restore(); };

const IN = {b: (x, y) => ((x - 720) / 172) ** 2 + ((y - 580) / 160) ** 2 < 1, w: (x, y) => ((x - 752) / 84) ** 2 + ((y - 592) / 104) ** 2 < 1};
const ST = (() => { const r = mulberry32(4), o = [], add = (x, y, a, l, f) => o.push([x - Math.cos(a) * l, y - Math.sin(a) * l, x + Math.cos(a) * l, y + Math.sin(a) * l, f]); const leaf = (x, y, a, L, w, c1, c2) => { for (let i = 0; i < 46; i++) { const k = i / 45, px = x + Math.cos(a) * L * k, py = y + Math.sin(a) * L * k, s = w * Math.sin(Math.PI * k ** 0.8); for (const m of [-1, 1]) o.push([px, py, px + Math.cos(a + m * 1.05) * s, py + Math.sin(a + m * 1.05) * s, m > 0 ? c1 : c2]); } };
  const br = bz([520, 330], [620, 350], [720, 340], [735, 430]); for (let i = 0; i < 24; i++) for (let q = -1; q < 2; q++) add(br[i][0], br[i][1] + q * 6, Math.atan2(br[i + 1][1] - br[i][1], br[i + 1][0] - br[i][0]), 13, q ? '#7a4a2c' : '#a5714a'); leaf(600, 345, -1.9, 120, 42, '#3f8f5a', '#6fb872'); leaf(650, 345, 0.5, 150, 44, '#2f7a50', '#58a566'); leaf(560, 338, 1.9, 150, 46, '#3f8f5a', '#7cc07a'); leaf(700, 360, -0.9, 140, 42, '#2f7a50', '#6fb872');
  for (let y = 430; y < 744; y += 8) for (let x = 544; x < 896; x += 9) { if (!IN.b(x, y) || IN.w(x, y)) continue; const u = (x - 720) / 172, v = (y - 580) / 160, l = cl(0.62 - u * 0.4 - v * 0.34 + (r() - 0.5) * 0.24), a = Math.PI / 2 + u * 0.95; add(x + r() * 4, y + r() * 4, a, 11, l > 0.78 ? '#ff9a86' : l > 0.5 ? '#e5433c' : l > 0.25 ? '#c4232c' : '#8f1524'); } for (const s of [-1, -0.33, 0.33, 1]) for (let i = 0; i < 12; i++) add(720 + s * 34 + s * i * 1.7 + (r() - 0.5) * 9, 744 + i * 3.4, Math.PI / 2 - s * 0.45, 13, i % 2 ? '#c4232c' : '#f2a33c');
  for (let i = 0; i < 90; i++) { const a = (i / 90) * TAU; add(752 + Math.cos(a) * 86, 592 + Math.sin(a) * 106, a, 10, i % 2 ? '#f8dca0' : '#efb96a'); } for (let y = 500; y < 690; y += 25) for (let x = 682; x < 830; x += 25) { const X = x + ((y / 25) % 2) * 12; if (!IN.w(X * 1.0 + (752 - X) * -0.14, y + (592 - y) * -0.14)) continue; for (let q = -3; q <= 3; q++) o.push([X + q * 3.2, y - Math.sqrt(1 - (q / 4) ** 2) * 11, X + q * 3.2, y + Math.sqrt(1 - (q / 4) ** 2) * 11, q < -1 ? '#ff7b8a' : q > 1 ? '#a8142c' : '#dc2c46']); } return o; })();

const draw = (c, t) => {
st(c, 'bg', (g) => { re(g, 0, 0, W, H, '#c9a27e'); for (let i = 0; i < 9; i++) { re(g, 0, i * 124, W, 122, ['#c69a72', '#cfa57d', '#bd9069'][i % 3]); for (let q = 0; q < 8; q++) cu(g, [[0, i * 124 + 14 + q * 14], [600, i * 124 + 8 + q * 14 + 6 * hs(i, q)], [1200, i * 124 + 18 + q * 13], [W, i * 124 + 12 + q * 14]], null, 'rgba(90,50,25,.16)', 2); } g.save(); g.shadowColor = 'rgba(60,25,10,.55)'; g.shadowBlur = 60; g.shadowOffsetX = 24; g.shadowOffsetY = 34; ci(g, 720, 540, 462, '#b97f4c'); g.restore(); ci(g, 720, 540, 462, lg(g, 300, 120, 1140, 960, '#edc08a', '#b97f4c', '#8a5630')); ci(g, 720, 540, 436, '#8f5c36'); ci(g, 720, 540, 430, '#f6eee0'); g.save(); g.beginPath(); g.arc(720, 540, 430, 0, TAU); g.clip(); for (let i = -72; i < 73; i++) { ln(g, 720 + i * 6, 100, 720 + i * 6, 980, 'rgba(150,125,90,.16)', 2); ln(g, 280, 540 + i * 6, 1160, 540 + i * 6, 'rgba(150,125,90,.16)', 2); } ci(g, 720, 540, 440, rg(g, 720, 540, 440, 'rgba(0,0,0,0)', [0.86, 'rgba(0,0,0,0)'], 'rgba(90,50,20,.34)')); g.restore(); rr(g, 690, 58, 60, 40, 8, lg(g, 690, 0, 750, 0, '#f3d68a', '#b58a34')); rr(g, 706, 30, 28, 32, 6, lg(g, 706, 0, 734, 0, '#f9e6ac', '#a87b28')); for (const [x, y, f] of [[1420, 820, '#d22b3a'], [1600, 880, '#3f8f5a'], [1770, 800, '#f0b04a']]) { shad(g, x + 14, y + 70, 110, 34); rr(g, x - 58, y - 72, 116, 22, 8, '#e0b27e'); rr(g, x - 44, y - 54, 88, 108, 8, lg(g, x - 44, 0, x + 44, 0, sh(f, 0.3), f, sh(f, -0.45))); for (let q = 0; q < 14; q++) ln(g, x - 43, y - 48 + q * 7.4, x + 43, y - 52 + q * 7.4, 'rgba(0,0,0,.16)', 2); rr(g, x - 58, y + 50, 116, 22, 8, '#c98f5a'); } });
t = fr(t + 0.62); const n = ST.length, k = sm(0, 1, t / 0.6) * n, e = sm(0.72, 0.97, t) * n; c.lineCap = 'round'; for (let i = Math.floor(e); i < Math.min(n, k); i++) { const s = ST[i]; ln(c, s[0] + 1.5, s[1] + 2.5, s[2] + 1.5, s[3] + 2.5, 'rgba(70,20,10,.28)', 4); ln(c, s[0], s[1], s[2], s[3], s[4], 4); ln(c, mx(s[0], s[2], 0.25) - 0.8, mx(s[1], s[3], 0.25) - 1, mx(s[0], s[2], 0.7) - 0.8, mx(s[1], s[3], 0.7) - 1, 'rgba(255,255,255,.35)', 1.3); }
const wk = sm(0, 0.02, t) * (1 - sm(0.6, 0.66, t)), I = Math.min(n - 1, Math.max(0, Math.floor(k))), P = ST[I], bo = Math.abs(Math.sin(TAU * 12 * t)) * 70, nx = mx(1250, mx(720, P[2], 0.9), wk), ny = mx(420, P[3], wk) - bo * wk; cu(c, [[mx(P[0], 1200, 1 - wk), mx(P[1], 560, 1 - wk)], [nx + 50, ny + 90], [nx + 190, ny - 20], [nx + 104, ny - 150]], null, P[4], 3.4); ln(c, nx + 12, ny + 14, nx + 116, ny - 150, 'rgba(60,20,10,.25)', 7); ln(c, nx, ny, nx + 104, ny - 158, '#8f979f', 7); ln(c, nx - 1, ny, nx + 102, ny - 158, '#f4f7fa', 2.6); el(c, nx + 99, ny - 150, 2.4, 9, 0.58, '#4a4f58');
};

/** Jarum menyulam delima satin dalam bingkai bulat jahitan demi jahitan. */
export const X0863PomegranateHoop: React.FC = () => {
  const t = useT(), ref = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => {
    const c = ref.current!.getContext('2d', {willReadFrequently: true})!;
    c.setTransform(2, 0, 0, 2, 0, 0); c.globalAlpha = 1; c.lineCap = 'round'; c.lineJoin = 'round';
    draw(c, t);
  }, [t]);
  return <canvas ref={ref} width={W * 2} height={H * 2} style={{width: W, height: H, display: 'block'}} />;
};
