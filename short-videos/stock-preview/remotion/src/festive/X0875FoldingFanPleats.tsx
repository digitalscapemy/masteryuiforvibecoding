// @ts-nocheck
import React, {useLayoutEffect, useRef} from 'react';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

const cl = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const mx = (a, b, k) => a + (b - a) * k;
const sm = (a, b, x) => { const k = cl((x - a) / (b - a)); return k * k * (3 - 2 * k); };
const fr = (x) => ((x % 1) + 1) % 1;
const hd = (t, a, b, d, e) => sm(a, b, t) * (1 - sm(d, e, t));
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
const ln = (c, x0, y0, x1, y1, s, w) => { c.strokeStyle = s; c.lineWidth = w; c.beginPath(); c.moveTo(x0, y0); c.lineTo(x1, y1); c.stroke(); };
const tr = (c, x, y, rot, sx, sy, fn) => { c.save(); c.translate(x, y); if (rot) c.rotate(rot); c.scale(sx, sy); fn(); c.restore(); };
const memo = {};
/** Lapisan pegun: dilukis sekali, diguna semula setiap frame. */
const st = (c, key, fn) => { if (!memo[key]) { const o = document.createElement('canvas'); o.width = W * 2; o.height = H * 2; const g = o.getContext('2d', {willReadFrequently: true}); g.scale(2, 2); g.lineJoin = 'round'; g.lineCap = 'round'; fn(g); memo[key] = o; } c.drawImage(memo[key], 0, 0, W, H); };
const spk = (c, n, seed, col, a = 0.06, r = 1.6) => { const q = mulberry32(seed); c.save(); c.fillStyle = col; for (let i = 0; i < n; i++) { c.globalAlpha = a * q(); const s = r * (0.4 + q()); c.fillRect(q() * W, q() * H, s, s); } c.restore(); };
const spi = (c, x, y, r, turns, dir, s, w, a0 = 0) => { c.beginPath(); const n = Math.ceil(turns * 22); for (let i = 0; i <= n; i++) { const k = i / n, a = a0 + dir * k * turns * TAU, q = r * (1 - k * 0.92); c.lineTo(x + Math.cos(a) * q, y + Math.sin(a) * q); } c.strokeStyle = s; c.lineWidth = w; c.stroke(); };
/** Awan keberuntungan: tiga cuping berlingkar atas ekor mendatar. */
const ruyi = (c, x, y, s, f, line, w = 3, flip = 1) => tr(c, x, y, 0, s * flip, s, () => { c.beginPath(); c.arc(-62, -12, 34, 0, TAU); c.arc(0, -36, 48, 0, TAU); c.arc(66, -14, 38, 0, TAU); c.roundRect(-150, 0, 330, 24, 12); fs(c, f); if (line) { c.lineCap = 'round'; spi(c, -62, -12, 24, 1.5, 1, line, w / s, 2.6); spi(c, 0, -36, 36, 1.8, -1, line, w / s, 0.9); spi(c, 66, -14, 27, 1.6, -1, line, w / s, 0.6); } });
const shad = (c, x, y, a, b, f = '60,30,20', o = 0.45) => { c.save(); c.translate(x, y); c.scale(1, b / a); ci(c, 0, 0, a, rg(c, 0, 0, a, `rgba(${f},${o})`, [0.5, `rgba(${f},${o * 0.5})`], `rgba(${f},0)`)); c.restore(); };



const draw = (c, t) => {
st(c, 'bg', (g) => { re(g, 0, 0, W, H, lg(g, 0, 0, W, H, '#fbe9d4', '#f6d6b8', '#eebd98')); for (let i = 0; i < 7; i++) { g.beginPath(); g.arc(960, 985, 420 + i * 120, Math.PI, 0); g.strokeStyle = 'rgba(255,255,255,.3)'; g.lineWidth = 4; g.stroke(); } spk(g, 7000, 3, '#9a5a30', 0.1, 2); });
const N = 30, k = 0.05 + 0.95 * hd(fr(t + 0.5), 0.04, 0.36, 0.62, 0.94), span = Math.PI * 0.92 * k, CX = 960, CY = 925, r0 = 285, r1 = 760, dt = span / N, a0 = -Math.PI / 2 - span / 2, pleat = mx(0.62, 0.16, k), FULL = Math.PI * 0.92;
const hm = (u, j) => 0.3 + j * 0.16 + 0.15 * Math.sin(u * 9 + j * 2.2) + 0.06 * Math.sin(u * 23 + j * 5), pt = (a, r) => [CX + Math.cos(a) * r, CY + Math.sin(a) * r];
shad(c, 960, 960, 180 + 620 * k, 34, '120,50,20', 0.35); c.save(); c.globalAlpha = 0.2; c.beginPath(); c.arc(CX + 20, CY + 32, r1, a0, a0 + span); c.arc(CX + 20, CY + 32, r0, a0 + span, a0, true); c.closePath(); c.fillStyle = '#6b2410'; c.fill(); c.restore();
for (let i = 0; i <= N; i++) { const a = a0 + i * dt; c.save(); c.translate(CX, CY); c.rotate(a); pl(c, [[-70, -11], [r0 + 60, -9], [r0 + 60, 9], [-70, 11]], lg(c, 0, -11, 0, 11, '#f0cf96', '#b98a4c'), 'rgba(90,50,15,.5)', 1.5); ci(c, 150, 0, 4, '#8a5a26'); c.restore(); }
for (let i = 0; i < N; i++) for (const h of [0, 1]) { const aa = a0 + (i + h * 0.5) * dt, ab = aa + dt * 0.5 + 0.0012, u = (i + h * 0.5) / N, sd = h ? -pleat : pleat * 0.55, strip = (q0, q1, f) => pl(c, [pt(aa, mx(r0, r1, q0)), pt(ab, mx(r0, r1, q0)), pt(ab, mx(r0, r1, q1)), pt(aa, mx(r0, r1, q1))], sh(f, sd)); strip(0, 1, '#cf2a2c'); const u2 = u + 0.5 / N; for (let j = 3; j >= 0; j--) { const f = ['#8f1620', '#e9a93a', '#b81f28', '#f6cf74'][j], a1 = hm(u, j) * 0.86, b1 = hm(u2, j) * 0.86; pl(c, [pt(aa, r0), pt(ab, r0), pt(ab, mx(r0, r1, b1)), pt(aa, mx(r0, r1, a1))], sh(f, sd)); } strip(0.955, 1, '#f6cf74'); strip(0, 0.03, '#f6cf74'); }
const su = 0.68, sa = a0 + su * span, sq = k ** 0.8; if (k > 0.15) { const p = pt(sa, mx(r0, r1, 0.8)); c.save(); c.translate(...p); c.rotate(sa + Math.PI / 2); c.scale(sq, 1); ci(c, 0, 0, 42, '#fff1c8'); c.restore(); for (const [q, r, s] of [[0.2, 0.84, 0.5], [0.42, 0.72, 0.62], [0.88, 0.7, 0.46]]) { const e = a0 + q * span, d = pt(e, mx(r0, r1, r)); c.save(); c.translate(...d); c.rotate(e + Math.PI / 2); c.scale(sq, 1); ruyi(c, 0, 0, s, '#fff1c8', '#c9822a', 4); c.restore(); } for (let i = 0; i < N; i++) { const a = a0 + (i + 0.5) * dt; c.beginPath(); c.moveTo(...pt(a, r0)); c.lineTo(...pt(a, r1)); c.strokeStyle = `rgba(70,5,10,${0.22 + 0.3 * (1 - k)})`; c.lineWidth = 2.5; c.stroke(); } }
for (const a of [a0, a0 + span]) { c.save(); c.translate(CX, CY); c.rotate(a); rr(c, -84, -17, r1 + 84, 34, 15, lg(c, 0, -17, 0, 17, '#a8503a', '#6b1f1a', '#3d0c0c')); rr(c, -70, -10, r1 + 50, 6, 3, 'rgba(255,210,170,.35)'); for (let i = 0; i < 5; i++) ci(c, 330 + i * 86, 0, 7, '#e9b64a'); c.restore(); }
ci(c, CX, CY, 24, '#8a5a14'); ci(c, CX, CY, 19, rg(c, CX - 6, CY - 7, 28, '#fff2c0', '#e0a63c', '#8a5a14')); const sw = 0.16 * wave(t, 2); tr(c, CX, CY + 20, sw, 1, 1, () => { ln(c, 0, 0, 0, 46, '#c22a2c', 5); ci(c, 0, 52, 11, '#3aa58a'); for (let i = -6; i < 7; i++) ln(c, i * 1.6, 60, i * 3 + 4 * wave(t, 2, 0.1), 130, i % 2 ? '#d8363a' : '#a81f28', 3.4); });
};

/** Kipas lipat besar membuka bilah demi bilah dan menutup semula. */
export const X0875FoldingFanPleats: React.FC = () => {
  const t = useT(), ref = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => {
    const c = ref.current!.getContext('2d', {willReadFrequently: true})!;
    c.setTransform(2, 0, 0, 2, 0, 0); c.globalAlpha = 1; c.lineCap = 'round'; c.lineJoin = 'round';
    draw(c, t);
  }, [t]);
  return <canvas ref={ref} width={W * 2} height={H * 2} style={{width: W, height: H, display: 'block'}} />;
};
