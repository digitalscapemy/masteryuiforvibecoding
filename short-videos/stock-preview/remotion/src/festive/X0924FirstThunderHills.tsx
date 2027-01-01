// @ts-nocheck
import React, {useLayoutEffect, useRef} from 'react';
import {H, mulberry32, pulse, TAU, useT, W, wave} from '../lib';

const cl = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const mx = (a, b, k) => a + (b - a) * k;
const sm = (a, b, x) => { const k = cl((x - a) / (b - a)); return k * k * (3 - 2 * k); };
const fr = (x) => ((x % 1) + 1) % 1;
const hx = (s) => s[0] === 'r' ? s.match(/[\d.]+/g).slice(0, 3).map(Number) : [1, 3, 5].map((i) => parseInt(s.slice(i, i + 2), 16));
const mc = (a, b, k, o = 1) => { const p = hx(a), q = hx(b); return `rgba(${p.map((v, i) => Math.round(mx(v, q[i], cl(k)))).join()},${o})`; };
const lg = (c, x0, y0, x1, y1, ...s) => { const g = c.createLinearGradient(x0, y0, x1, y1); s.forEach((v, i) => (Array.isArray(v) ? g.addColorStop(v[0], v[1]) : g.addColorStop(i / (s.length - 1), v))); return g; };
const rg = (c, x, y, r, ...s) => { const g = c.createRadialGradient(x, y, 0, x, y, r); s.forEach((v, i) => (Array.isArray(v) ? g.addColorStop(v[0], v[1]) : g.addColorStop(i / (s.length - 1), v))); return g; };
const fs = (c, f, s, w) => { if (f) { c.fillStyle = f; c.fill(); } if (s) { c.strokeStyle = s; c.lineWidth = w ?? 2; c.stroke(); } };
const ci = (c, x, y, r, f, s, w) => { c.beginPath(); c.arc(x, y, Math.max(0, r), 0, TAU); fs(c, f, s, w); };
const el = (c, x, y, a, b, rot, f, s, w) => { c.beginPath(); c.ellipse(x, y, Math.abs(a), Math.abs(b), rot, 0, TAU); fs(c, f, s, w); };
const pl = (c, p, f, s, w, open) => { c.beginPath(); p.forEach((q, i) => (i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1]))); if (!open) c.closePath(); fs(c, f, s, w); };
const cu = (c, p, f, s, w, closed) => { c.beginPath(); const n = p.length; if (closed) { c.moveTo((p[n - 1][0] + p[0][0]) / 2, (p[n - 1][1] + p[0][1]) / 2); for (let i = 0; i < n; i++) { const q = p[(i + 1) % n]; c.quadraticCurveTo(p[i][0], p[i][1], (p[i][0] + q[0]) / 2, (p[i][1] + q[1]) / 2); } } else { c.moveTo(p[0][0], p[0][1]); for (let i = 1; i < n - 1; i++) c.quadraticCurveTo(p[i][0], p[i][1], (p[i][0] + p[i + 1][0]) / 2, (p[i][1] + p[i + 1][1]) / 2); c.lineTo(p[n - 1][0], p[n - 1][1]); } fs(c, f, s, w); };
const rr = (c, x, y, w, h, r, f, s, lw) => { c.beginPath(); c.roundRect(x, y, w, h, r); fs(c, f, s, lw); };
const re = (c, x, y, w, h, f) => { c.fillStyle = f; c.fillRect(x, y, w, h); };
const ln = (c, x0, y0, x1, y1, s, w) => { c.strokeStyle = s; c.lineWidth = w; c.beginPath(); c.moveTo(x0, y0); c.lineTo(x1, y1); c.stroke(); };
const op = (c, a, fn) => { if (a <= 0.003) return; c.save(); c.globalAlpha *= Math.min(1, a); fn(); c.restore(); };
const memo = {};
/** Lapisan pegun: dilukis sekali, diguna semula setiap frame. */
const st = (c, key, fn) => { if (!memo[key]) { const o = document.createElement('canvas'); o.width = W * 2; o.height = H * 2; const g = o.getContext('2d', {willReadFrequently: true}); g.scale(2, 2); g.lineJoin = 'round'; g.lineCap = 'round'; fn(g); memo[key] = o; } c.drawImage(memo[key], 0, 0, W, H); };
const hs = (x, y) => { const s = Math.sin(x * 127.1 + y * 311.7) * 43758.5453; return s - Math.floor(s); };



const draw = (c, t) => {
const gl = 0.5 - 0.5 * Math.cos(TAU * t), f = Math.max(pulse(t, 0.3, 0.012), 0.7 * pulse(t, 0.335, 0.009), 0.9 * pulse(t, 0.68, 0.012)); re(c, 0, 0, W, H, mc('#ece4f2', '#fffbe2', f)); st(c, 'ht', (g) => { for (let y = 0; y < 58; y++) for (let x = 0; x < 140; x++) { const r = 6.2 * (1 - y / 54); if (r > 0.6) ci(g, x * 14 + (y % 2) * 7, y * 12, r, 'rgba(98,74,160,.5)'); } });
if (f > 0.04) for (const [x0, s, c0] of [[1290, 5, 0.32], [720, 9, 0.68]]) { const a = pulse(t, c0, 0.03); if (a < 0.1) continue; let x = x0, y = 210; const p = [[x, y]]; for (let i = 0; i < 9; i++) { x += (hs(i, s) - 0.5) * 110; y += 46; p.push([x, y]); if (i % 3 === 1) { const e = [[x, y]]; let ex = x, ey = y; for (let q = 0; q < 4; q++) { ex += (hs(q, i + s) - 0.2) * 70; ey += 34; e.push([ex, ey]); } pl(c, e, null, '#ffe14a', 6 * a, true); } } pl(c, p, null, '#ffe14a', 15 * a, true); pl(c, p, null, '#fffdf0', 5 * a, true); ci(c, x0, 260, 420, rg(c, x0, 260, 420, `rgba(255,232,110,${0.5 * a})`, 'rgba(255,232,110,0)')); }
const cl2 = (y, n, r, col, d, k) => { for (let i = 0; i < n; i++) { const q = fr(i / n + 0.05 * hs(i, k) + d * t), x = -r * 2 + q * (W + 4 * r); for (let e = 0; e < 6; e++) ci(c, x + (e - 2.5) * r * 0.55, y - r * 0.35 * hs(e, i + k) , r * (0.45 + 0.35 * hs(i, e + k)), col); rr(c, x - r * 1.9, y, r * 3.8, r * 0.55, r * 0.27, col); } }; cl2(130, 5, 130, '#a892cf', 1, 1); cl2(210, 4, 150, '#6f55ad', -1, 4);
const C0 = [['#b9a6d6', '#a9cf8a'], ['#9a86c4', '#7fbf6a'], ['#7c6ab0', '#4fa85a'], ['#5f5096', '#2f8a4e']]; for (let j = 0; j < 4; j++) { const p = [], Y = (x) => 610 + j * 115 - (120 - j * 12) * Math.sin(x * (0.0032 + j * 0.0006) + j * 2.1) - 26 * Math.sin(x * 0.009 + j); for (let x = 0; x <= W; x += 14) p.push([x, Y(x)]); const gg = (x) => sm(0, 1, cl(gl * 1.9 - 0.45 * (x / W) - j * 0.08)), G = []; for (let i = 0; i <= 8; i++) G.push([i / 8, mc(C0[j][0], C0[j][1], gg((i / 8) * W))]); pl(c, [...p.map(([x, y]) => [x + 7, y - 6]), [W, H], [0, H]], 'rgba(255,225,74,.55)'); pl(c, [...p, [W, H], [0, H]], lg(c, 0, 0, W, 0, ...G)); for (let q = 1; q < 5; q++) cu(c, p.map(([x, y]) => [x, y + q * 30 + 7 * Math.sin(x * 0.012 + q)]), null, `rgba(60,40,110,${0.2 - q * 0.025})`, 5); for (let i = 0; i < 74; i++) { const x = hs(i, j + 5) * W, y = Y(x) + 6, h = (8 + 24 * hs(j, i)) * gg(x) * (0.7 + 0.14 * j); if (h > 2) for (const s of [-1, 0, 1]) cu(c, [[x, y], [x + s * h * 0.2, y - h * 0.7], [x + s * h * 0.5 + h * 0.25 * wave(t, 3, hs(i, 2)), y - h]], null, mc(C0[j][1], '#1f5f46', 0.35), 4); } }
for (let i = 0; i < 260; i++) { const k = 5 + (i % 3), q = fr(hs(i, 31) + t * k), x = hs(i, 32) * (W + 400) - q * 330, y = -60 + q * 1200; ln(c, x, y, x - 15, y + 52, i % 3 ? 'rgba(98,74,160,.5)' : 'rgba(255,255,255,.75)', 3); } for (let i = 0; i < 34; i++) { const q = fr(hs(i, 33) + t * 4), x = hs(i, 34) * W, y = 800 + 250 * hs(i, 35); op(c, 1 - q, () => el(c, x, y, 8 + 34 * q, 2 + 8 * q, 0, null, '#fffbe2', 3)); }
st(c, 'gr', (g) => { const r = mulberry32(3); for (let i = 0; i < 16000; i++) { g.fillStyle = r() > 0.5 ? `rgba(255,255,255,${0.26 * r()})` : `rgba(60,40,110,${0.16 * r()})`; g.fillRect(r() * W, r() * H, 2.4, 2.4); } });
};

/** Guruh pertama musim bunga: kilat, hujan dan bukit menghijau. */
export const X0924FirstThunderHills: React.FC = () => {
  const t = useT(), ref = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => {
    const c = ref.current!.getContext('2d', {willReadFrequently: true})!;
    c.setTransform(2, 0, 0, 2, 0, 0); c.globalAlpha = 1; c.lineCap = 'round'; c.lineJoin = 'round';
    draw(c, t);
  }, [t]);
  return <canvas ref={ref} width={W * 2} height={H * 2} style={{width: W, height: H, display: 'block'}} />;
};
