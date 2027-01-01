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
const el = (c, x, y, a, b, rot, f, s, w) => { c.beginPath(); c.ellipse(x, y, Math.abs(a), Math.abs(b), rot, 0, TAU); fs(c, f, s, w); };
const re = (c, x, y, w, h, f) => { c.fillStyle = f; c.fillRect(x, y, w, h); };
const ln = (c, x0, y0, x1, y1, s, w) => { c.strokeStyle = s; c.lineWidth = w; c.beginPath(); c.moveTo(x0, y0); c.lineTo(x1, y1); c.stroke(); };
const tr = (c, x, y, rot, sx, sy, fn) => { c.save(); c.translate(x, y); if (rot) c.rotate(rot); c.scale(sx, sy); fn(); c.restore(); };
const memo = {};
/** Lapisan pegun: dilukis sekali, diguna semula setiap frame. */
const st = (c, key, fn) => { if (!memo[key]) { const o = document.createElement('canvas'); o.width = W * 2; o.height = H * 2; const g = o.getContext('2d', {willReadFrequently: true}); g.scale(2, 2); g.lineJoin = 'round'; g.lineCap = 'round'; fn(g); memo[key] = o; } c.drawImage(memo[key], 0, 0, W, H); };
const spi = (c, x, y, r, turns, dir, s, w, a0 = 0) => { c.beginPath(); const n = Math.ceil(turns * 22); for (let i = 0; i <= n; i++) { const k = i / n, a = a0 + dir * k * turns * TAU, q = r * (1 - k * 0.92); c.lineTo(x + Math.cos(a) * q, y + Math.sin(a) * q); } c.strokeStyle = s; c.lineWidth = w; c.stroke(); };
/** Awan keberuntungan: tiga cuping berlingkar atas ekor mendatar. */
const ruyi = (c, x, y, s, f, line, w = 3, flip = 1) => tr(c, x, y, 0, s * flip, s, () => { c.beginPath(); c.arc(-62, -12, 34, 0, TAU); c.arc(0, -36, 48, 0, TAU); c.arc(66, -14, 38, 0, TAU); c.roundRect(-150, 0, 330, 24, 12); fs(c, f); if (line) { c.lineCap = 'round'; spi(c, -62, -12, 24, 1.5, 1, line, w / s, 2.6); spi(c, 0, -36, 36, 1.8, -1, line, w / s, 0.9); spi(c, 66, -14, 27, 1.6, -1, line, w / s, 0.6); } });
const blos = (c, x, y, r, rot, f, mid = '#ffd35a', n = 5) => tr(c, x, y, rot, r, r, () => { for (let i = 0; i < n; i++) { const a = (i / n) * TAU; el(c, Math.cos(a) * 0.55, Math.sin(a) * 0.55, 0.5, 0.42, a, f); } ci(c, 0, 0, 0.2, mid); });



const draw = (c, t) => {
st(c, 'bg', (g) => { re(g, 0, 0, W, H, lg(g, 0, 0, 0, 800, '#eec66a', '#f6da93', '#e9a94e')); });
const sy = 430 + 70 * wave(t, 1); ci(c, 1240, sy + 14, 172, 'rgba(120,50,10,.35)'); ci(c, 1240, sy, 168, rg(c, 1190, sy - 60, 260, '#ff8a58', '#d93a25', '#8f1a18')); ci(c, 1240, sy, 168, null, '#f9e2a0', 9); el(c, 1185, sy - 75, 62, 28, -0.6, 'rgba(255,255,255,.55)');
const glz = (x, y, s, f, fl, d) => { ruyi(c, x + 7, y + 13, s, 'rgba(90,45,10,.3)', null, 0, fl); ruyi(c, x, y, s, f, sh(f, -0.45), 7, fl); tr(c, x, y, 0, s * fl, s, () => { el(c, -12, -66, 22, 7, -0.3, 'rgba(255,255,255,.75)'); el(c, 56, -36, 15, 5, -0.2, 'rgba(255,255,255,.6)'); el(c, -74, -34, 12, 4, -0.3, 'rgba(255,255,255,.6)'); }); };
for (let i = 0; i < 6; i++) { const q = fr(i / 6 + t); glz(-340 + q * 2600, [250, 360, 210, 330, 270, 400][i], [1.1, 0.8, 0.9, 1.2, 0.75, 1][i], ['#3f9c96', '#f4f0e0', '#4a78b8', '#57ab7c', '#f4f0e0', '#3f9c96'][i], i % 2 ? 1 : -1); }
for (let j = 0; j < 6; j++) { const y = 640 + j * 74, R = 86 + j * 9, dir = j % 2 ? 1 : -1, off = fr(dir * t * 2 + j * 0.37) * R * 1.55, bob = 13 * wave(t, 2, j * 0.16), f = ['#8fd0c4', '#58b3ae', '#2f8fa0', '#2b6fa3', '#25528f', '#1b3a73'][j]; for (let i = -2; i < 24; i++) { const x = i * R * 1.55 + off - R, yy = y + bob; if (x < -R * 2 || x > W + R * 2) continue; ci(c, x, yy + 10, R, 'rgba(10,30,60,.28)'); ci(c, x, yy, R, rg(c, x - R * 0.3, yy - R * 0.5, R * 1.5, sh(f, 0.5), f, sh(f, -0.35))); for (let q = 1; q < 4; q++) ci(c, x, yy, R * (1 - q * 0.24), null, q % 2 ? '#f8f2dd' : sh(f, -0.4), 7); ci(c, x, yy, R * 0.1, '#f8f2dd'); el(c, x - R * 0.34, yy - R * 0.72, R * 0.24, R * 0.07, -0.5, 'rgba(255,255,255,.8)'); } }
st(c, 'fr', (g) => { for (let i = 1; i < 6; i++) ln(g, i * 320, 90, i * 320, 1010, 'rgba(60,30,10,.28)', 4); for (const y of [320, 550, 780]) ln(g, 0, y, W, y, 'rgba(60,30,10,.28)', 4); for (const y of [0, 1000]) { re(g, 0, y, W, 80, lg(g, 0, y, 0, y + 80, '#3f9c7c', '#1f6a58', '#124437')); for (let i = 0; i < 25; i++) { ci(g, 38 + i * 78, y + 40, 26, '#e9b64a', '#7a4a12', 4); blos(g, 38 + i * 78, y + 40, 20, i, '#c9432f', '#f8e6b0'); } re(g, 0, y ? y - 14 : 80, W, 14, '#e9b64a'); re(g, 0, y ? y - 3 : 92, W, 4, '#7a4a12'); } });
};

/** Dinding pengadang jubin timbul ombak dan awan, matahari seramik naik turun. */
export const X0831WaveScreenWall: React.FC = () => {
  const t = useT(), ref = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => {
    const c = ref.current!.getContext('2d', {willReadFrequently: true})!;
    c.setTransform(2, 0, 0, 2, 0, 0); c.globalAlpha = 1; c.lineCap = 'round'; c.lineJoin = 'round';
    draw(c, t);
  }, [t]);
  return <canvas ref={ref} width={W * 2} height={H * 2} style={{width: W, height: H, display: 'block'}} />;
};
