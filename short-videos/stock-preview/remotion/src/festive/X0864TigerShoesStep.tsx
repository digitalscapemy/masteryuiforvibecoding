// @ts-nocheck
import React, {useLayoutEffect, useRef} from 'react';
import {H, pulse, TAU, useT, W, wave} from '../lib';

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
const tr = (c, x, y, rot, sx, sy, fn) => { c.save(); c.translate(x, y); if (rot) c.rotate(rot); c.scale(sx, sy); fn(); c.restore(); };
const memo = {};
/** Lapisan pegun: dilukis sekali, diguna semula setiap frame. */
const st = (c, key, fn) => { if (!memo[key]) { const o = document.createElement('canvas'); o.width = W * 2; o.height = H * 2; const g = o.getContext('2d', {willReadFrequently: true}); g.scale(2, 2); g.lineJoin = 'round'; g.lineCap = 'round'; fn(g); memo[key] = o; } c.drawImage(memo[key], 0, 0, W, H); };
const blos = (c, x, y, r, rot, f, mid = '#ffd35a', n = 5) => tr(c, x, y, rot, r, r, () => { for (let i = 0; i < n; i++) { const a = (i / n) * TAU; el(c, Math.cos(a) * 0.55, Math.sin(a) * 0.55, 0.5, 0.42, a, f); } ci(c, 0, 0, 0.2, mid); });
const shad = (c, x, y, a, b, f = '60,30,20', o = 0.45) => { c.save(); c.translate(x, y); c.scale(1, b / a); ci(c, 0, 0, a, rg(c, 0, 0, a, `rgba(${f},${o})`, [0.5, `rgba(${f},${o * 0.5})`], `rgba(${f},0)`)); c.restore(); };



const draw = (c, t) => {
st(c, 'bg', (g) => { re(g, 0, 0, W, 800, lg(g, 0, 0, 0, 800, '#fbe3c4', '#fdf0da')); for (let i = 0; i < 22; i++) for (let j = 0; j < 9; j++) blos(g, i * 92 + (j % 2) * 46, j * 92 + 20, 12, 0.4, 'rgba(240,170,110,.28)', 'rgba(255,255,255,.5)'); });
for (let i = -1; i < 12; i++) { const x = i * 200 - fr(t * 6) * 200; re(c, x, 800, 199, 280, (((i + Math.floor(t * 6)) % 2) + 2) % 2 ? '#d59a62' : '#cc8e56'); } re(c, 0, 800, W, 280, lg(c, 0, 800, 0, 1080, 'rgba(90,40,10,.3)', 'rgba(255,220,170,.08)')); re(c, 0, 786, W, 16, '#f6e0c0');
const felt = (shape, f, x0, y0, x1, y1, s = 3) => { c.beginPath(); shape(); c.fillStyle = lg(c, x0, y0, x1, y1, sh(f, 0.22), f, sh(f, -0.24)); c.fill(); c.save(); c.setLineDash([11, 9]); c.lineWidth = s; c.strokeStyle = 'rgba(255,240,210,.85)'; c.translate((x0 + x1) / 2, (y0 + y1) / 2); c.scale(0.93, 0.91); c.translate(-(x0 + x1) / 2, -(y0 + y1) / 2); c.beginPath(); shape(); c.stroke(); c.restore(); };
const shoe = (X, Y, a, ph, R, back) => { tr(c, X, Y, a, 1.12, 1.12, () => {
  felt(() => { c.moveTo(-205, 30); c.bezierCurveTo(-215, -60, -205, -150, -160, -190); c.bezierCurveTo(-90, -205, -40, -170, -20, -130); c.bezierCurveTo(40, -160, 190, -150, 228, -50); c.bezierCurveTo(245, 0, 230, 32, 200, 34); c.closePath(); }, R, -205, -190, 230, 34); el(c, -98, -176, 88, 24, 0.12, sh(R, -0.55)); c.save(); c.lineWidth = 12; c.strokeStyle = '#f7c948'; c.beginPath(); c.ellipse(-98, -176, 90, 25, 0.12, 0, TAU); c.stroke(); c.restore(); rr(c, -212, 22, 440, 26, 13, '#fff3dc'); for (let i = 0; i < 20; i++) ln(c, -200 + i * 22, 28, -194 + i * 22, 42, '#d9b98a', 3);
  for (const [x, y] of [[-150, -60], [-96, -52]]) { blos(c, x, y, 21, 0.4, '#f7c948', '#fff3dc'); el(c, x + 4, y + 32, 15, 6, 0.3, '#57a06a'); } cu(c, [[-206, -40], [-262, -60 + 18 * wave(t, 3, ph)], [-270, -130 + 22 * wave(t, 3, ph + 0.1)]], null, '#f59a2c', 19); cu(c, [[-206, -40], [-262, -60 + 18 * wave(t, 3, ph)], [-270, -130 + 22 * wave(t, 3, ph + 0.1)]], null, 'rgba(70,30,10,.5)', 4);
  const ew = 0.22 * wave(t, 6, ph); for (const [x, s] of [[46, -1], [180, 1]]) tr(c, x, -142, s * 0.3 + ew * s, 1, 1, () => { ci(c, 0, -24, 37, '#f59a2c'); ci(c, 0, -22, 21, '#fff3dc'); ci(c, 0, -20, 12, '#e5484a'); }); felt(() => c.ellipse(114, -66, 112, 92, 0, 0, TAU), '#f9a738', 2, -158, 226, 26);
  for (let i = -1; i < 2; i++) cu(c, [[114 + i * 26, -152], [114 + i * 22, -132], [114 + i * 25, -116]], null, '#5b2a14', 9); ln(c, 92, -120, 136, -120, '#5b2a14', 8); for (const s of [-1, 1]) { const bl = 1 - 0.92 * pulse(t, 0.42, 0.012); el(c, 114 + s * 44, -80, 26, 28, 0, '#fff'); el(c, 114 + s * 44 + 5, -78, 15, 17 * bl + 1, 0, '#2a1812'); ci(c, 114 + s * 44 + 10, -84, 5 * bl, '#fff'); for (let q = 0; q < 3; q++) ln(c, 114 + s * 62, -40 + q * 12, 114 + s * 118, -52 + q * 18, '#fff3dc', 4); cu(c, [[114 + s * 88, -100], [114 + s * 74, -94], [114 + s * 70, -84]], null, '#5b2a14', 8); } el(c, 114, -36, 42, 27, 0, '#fff3dc'); el(c, 114, -50, 17, 11, 0, '#e5484a'); cu(c, [[114, -42], [102, -24], [84, -28]], null, '#5b2a14', 5); cu(c, [[114, -42], [126, -24], [144, -28]], null, '#5b2a14', 5); }); };
const G = (p) => { const q = fr(t * 3 + p), u = q < 0.5 ? q * 2 : (q - 0.5) * 2; return q < 0.5 ? {x: mx(130, -130, u), y: 0, a: 0} : {x: mx(-130, 130, sm(0, 1, u)), y: -118 * Math.sin(u * Math.PI), a: -0.3 * Math.sin(u * TAU) * 0.8}; };
const A = G(0.5), B = G(0); shad(c, 600 + A.x, 872, 270 * (1 + A.y / 400), 28, '70,25,5', 0.5 + A.y / 300); shoe(580 + A.x, 826 + A.y, A.a, 0.3, '#c42a30'); shad(c, 1280 + B.x, 975, 290 * (1 + B.y / 400), 32, '70,25,5', 0.55 + B.y / 300); shoe(1240 + B.x, 925 + B.y, B.a, 0, '#dc3338');
};

/** Sepasang kasut bayi berwajah harimau melangkah sendiri. */
export const X0864TigerShoesStep: React.FC = () => {
  const t = useT(), ref = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => {
    const c = ref.current!.getContext('2d', {willReadFrequently: true})!;
    c.setTransform(2, 0, 0, 2, 0, 0); c.globalAlpha = 1; c.lineCap = 'round'; c.lineJoin = 'round';
    draw(c, t);
  }, [t]);
  return <canvas ref={ref} width={W * 2} height={H * 2} style={{width: W, height: H, display: 'block'}} />;
};
