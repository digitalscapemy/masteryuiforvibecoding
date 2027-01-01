// @ts-nocheck
import React, {useLayoutEffect, useRef} from 'react';
import {H, mulberry32, TAU, useT, W} from '../lib';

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
const pl = (c, p, f, s, w, open) => { c.beginPath(); p.forEach((q, i) => (i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1]))); if (!open) c.closePath(); fs(c, f, s, w); };
const rr = (c, x, y, w, h, r, f, s, lw) => { c.beginPath(); c.roundRect(x, y, w, h, r); fs(c, f, s, lw); };
const re = (c, x, y, w, h, f) => { c.fillStyle = f; c.fillRect(x, y, w, h); };
const ln = (c, x0, y0, x1, y1, s, w) => { c.strokeStyle = s; c.lineWidth = w; c.beginPath(); c.moveTo(x0, y0); c.lineTo(x1, y1); c.stroke(); };
const tr = (c, x, y, rot, sx, sy, fn) => { c.save(); c.translate(x, y); if (rot) c.rotate(rot); c.scale(sx, sy); fn(); c.restore(); };
const op = (c, a, fn) => { if (a <= 0.003) return; c.save(); c.globalAlpha *= Math.min(1, a); fn(); c.restore(); };
const memo = {};
/** Lapisan pegun: dilukis sekali, diguna semula setiap frame. */
const st = (c, key, fn) => { if (!memo[key]) { const o = document.createElement('canvas'); o.width = W * 2; o.height = H * 2; const g = o.getContext('2d', {willReadFrequently: true}); g.scale(2, 2); g.lineJoin = 'round'; g.lineCap = 'round'; fn(g); memo[key] = o; } c.drawImage(memo[key], 0, 0, W, H); };
const spk = (c, n, seed, col, a = 0.06, r = 1.6) => { const q = mulberry32(seed); c.save(); c.fillStyle = col; for (let i = 0; i < n; i++) { c.globalAlpha = a * q(); const s = r * (0.4 + q()); c.fillRect(q() * W, q() * H, s, s); } c.restore(); };
const spi = (c, x, y, r, turns, dir, s, w, a0 = 0) => { c.beginPath(); const n = Math.ceil(turns * 22); for (let i = 0; i <= n; i++) { const k = i / n, a = a0 + dir * k * turns * TAU, q = r * (1 - k * 0.92); c.lineTo(x + Math.cos(a) * q, y + Math.sin(a) * q); } c.strokeStyle = s; c.lineWidth = w; c.stroke(); };



const draw = (c, t) => {
st(c, 'bg', (g) => { re(g, 0, 0, W, H, rg(g, 960, 520, 1250, '#3f5a58', '#1f3236', '#0c171b')); re(g, 0, 930, W, 150, lg(g, 0, 930, 0, 1080, '#182628', '#0a1214')); spk(g, 5000, 3, '#9fc4b8', 0.06, 2); });
const BL = []; for (let i = 0; i < 9; i++) BL.push({x: 300 + i * 165, y: 300, s: 0.62 + i * 0.055, k: i}); for (let i = 0; i < 6; i++) BL.push({x: 380 + i * 235, y: 610, s: 1.0 + i * 0.06, k: i + 9}); const SEQ = [9, 4, 12, 6, 2, 11, 7, 0, 14, 5, 10, 8], HT = {}; SEQ.forEach((b, i) => { HT[b] = (i + 0.3) / 12; }); const since = (k) => HT[k] === undefined ? 9 : fr(t - HT[k]);
for (const b of BL) { const q = since(b.k); if (q < 0.34) for (let r = 0; r < 3; r++) { const u = (q - r * 0.035) / 0.3; if (u > 0 && u < 1) op(c, (1 - u) * 0.75, () => ci(c, b.x, b.y + 95 * b.s, 40 + 190 * u, null, '#f2cf7a', 6 * (1 - u) + 1)); } }
const beam = (y) => { rr(c, 170, y, 1580, 44, 8, lg(c, 0, y, 0, y + 44, '#d8452f', '#a32418', '#5a0f0c')); for (let i = 0; i < 13; i++) { const x = 230 + i * 121; pl(c, [[x - 30, y + 22], [x, y + 8], [x + 30, y + 22], [x, y + 36]], null, '#e9b64a', 3); } for (const x of [150, 1710]) rr(c, x, y - 6, 60, 56, 8, lg(c, x, 0, x + 60, 0, '#a8b88a', '#5f7a62', '#2f4238'), '#22302a', 3); };
for (const x of [196, 1676]) { re(c, x, 190, 50, 770, lg(c, x, 0, x + 50, 0, '#7d1a14', '#c93a28', '#5a0f0c')); rr(c, x - 50, 930, 150, 54, 12, lg(c, 0, 930, 0, 984, '#a8b88a', '#4f6a56')); } beam(190); beam(500);
for (const b of BL) { const q = since(b.k), sw = q < 0.6 ? 0.1 * Math.exp(-q * 9) * Math.sin(q * 60) : 0, gl = Math.exp(-q * 12); ln(c, b.x, b.y - 72, b.x, b.y - 30 * b.s, '#c9952f', 7); tr(c, b.x, b.y - 30 * b.s, sw, b.s, b.s, () => { rr(c, -13, -14, 26, 44, 8, '#8fa583', '#22302a', 3); const bd = () => { c.beginPath(); c.moveTo(-52, 26); c.lineTo(52, 26); c.lineTo(80, 190); c.quadraticCurveTo(0, 138, -80, 190); c.closePath(); }; bd(); fs(c, lg(c, -80, 0, 80, 0, mc('#3a5648', '#e9c878', gl * 0.5), mc('#8fb096', '#fff0b8', gl * 0.7), mc('#5f8a72', '#f2d488', gl * 0.6), '#22382f'), '#1c2a24', 4); c.save(); bd(); c.clip(); for (let r = 0; r < 3; r++) for (const s of [-1, 1]) for (let e = 0; e < 3; e++) { const x = s * (20 + e * 16 + r * 1.5), y = 46 + r * 21; ci(c, x, y + 2, 6.5, 'rgba(10,25,20,.5)'); ci(c, x, y, 6, '#b9cf9e'); } re(c, -6, 26, 12, 90, 'rgba(20,40,32,.55)'); for (let e = 0; e < 3; e++) ln(c, -80, 36 + e * 21 + 20, 80, 36 + e * 21 + 20, 'rgba(20,40,32,.4)', 2); for (const s of [-1, 1]) spi(c, s * 28, 138, 19, 1.6, s, 'rgba(220,235,190,.7)', 4); c.restore(); }); }
for (const b of BL) { if (HT[b.k] === undefined) continue; const q = fr(t - HT[b.k] + 0.05), u = q < 0.05 ? q / 0.05 : 1 - Math.min(1, (q - 0.05) / 0.08), on = q < 0.13; if (!on) continue; const e = Math.sin((Math.min(1, u) * Math.PI) / 2); op(c, sm(0, 0.35, e), () => tr(c, b.x + 175 * b.s, b.y + 250 * b.s, -0.15 - 0.6 * e, 1, 1, () => { rr(c, -9, -210 * b.s, 18, 230 * b.s, 9, lg(c, -9, 0, 9, 0, '#d9a66a', '#8a5a34')); rr(c, -42, -236 * b.s, 84, 46, 20, lg(c, 0, -236 * b.s, 0, -190 * b.s, '#c93a28', '#7d1a14')); })); }
};

/** Pemukul mengetuk set loceng gangsa purba, cincin bunyi mengembang. */
export const X0886BronzeBellRack: React.FC = () => {
  const t = useT(), ref = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => {
    const c = ref.current!.getContext('2d', {willReadFrequently: true})!;
    c.setTransform(2, 0, 0, 2, 0, 0); c.globalAlpha = 1; c.lineCap = 'round'; c.lineJoin = 'round';
    draw(c, t);
  }, [t]);
  return <canvas ref={ref} width={W * 2} height={H * 2} style={{width: W, height: H, display: 'block'}} />;
};
