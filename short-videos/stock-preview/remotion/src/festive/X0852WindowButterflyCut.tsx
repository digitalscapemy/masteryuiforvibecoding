// @ts-nocheck
import React, {useLayoutEffect, useRef} from 'react';
import {H, TAU, useT, W, wave} from '../lib';

const cl = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const mx = (a, b, k) => a + (b - a) * k;
const sm = (a, b, x) => { const k = cl((x - a) / (b - a)); return k * k * (3 - 2 * k); };
const fr = (x) => ((x % 1) + 1) % 1;
const lg = (c, x0, y0, x1, y1, ...s) => { const g = c.createLinearGradient(x0, y0, x1, y1); s.forEach((v, i) => (Array.isArray(v) ? g.addColorStop(v[0], v[1]) : g.addColorStop(i / (s.length - 1), v))); return g; };
const rg = (c, x, y, r, ...s) => { const g = c.createRadialGradient(x, y, 0, x, y, r); s.forEach((v, i) => (Array.isArray(v) ? g.addColorStop(v[0], v[1]) : g.addColorStop(i / (s.length - 1), v))); return g; };
const fs = (c, f, s, w) => { if (f) { c.fillStyle = f; c.fill(); } if (s) { c.strokeStyle = s; c.lineWidth = w ?? 2; c.stroke(); } };
const ci = (c, x, y, r, f, s, w) => { c.beginPath(); c.arc(x, y, Math.max(0, r), 0, TAU); fs(c, f, s, w); };
const el = (c, x, y, a, b, rot, f, s, w) => { c.beginPath(); c.ellipse(x, y, Math.abs(a), Math.abs(b), rot, 0, TAU); fs(c, f, s, w); };
const pl = (c, p, f, s, w, open) => { c.beginPath(); p.forEach((q, i) => (i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1]))); if (!open) c.closePath(); fs(c, f, s, w); };
const cu = (c, p, f, s, w, closed) => { c.beginPath(); const n = p.length; if (closed) { c.moveTo((p[n - 1][0] + p[0][0]) / 2, (p[n - 1][1] + p[0][1]) / 2); for (let i = 0; i < n; i++) { const q = p[(i + 1) % n]; c.quadraticCurveTo(p[i][0], p[i][1], (p[i][0] + q[0]) / 2, (p[i][1] + q[1]) / 2); } } else { c.moveTo(p[0][0], p[0][1]); for (let i = 1; i < n - 1; i++) c.quadraticCurveTo(p[i][0], p[i][1], (p[i][0] + p[i + 1][0]) / 2, (p[i][1] + p[i + 1][1]) / 2); c.lineTo(p[n - 1][0], p[n - 1][1]); } fs(c, f, s, w); };
const pa = (c, d, f, s, w) => { const p = new Path2D(d); if (f) { c.fillStyle = f; c.fill(p); } if (s) { c.strokeStyle = s; c.lineWidth = w ?? 2; c.stroke(p); } };
const re = (c, x, y, w, h, f) => { c.fillStyle = f; c.fillRect(x, y, w, h); };
const ln = (c, x0, y0, x1, y1, s, w) => { c.strokeStyle = s; c.lineWidth = w; c.beginPath(); c.moveTo(x0, y0); c.lineTo(x1, y1); c.stroke(); };
const tr = (c, x, y, rot, sx, sy, fn) => { c.save(); c.translate(x, y); if (rot) c.rotate(rot); c.scale(sx, sy); fn(); c.restore(); };
const memo = {};
/** Lapisan pegun: dilukis sekali, diguna semula setiap frame. */
const st = (c, key, fn) => { if (!memo[key]) { const o = document.createElement('canvas'); o.width = W * 2; o.height = H * 2; const g = o.getContext('2d', {willReadFrequently: true}); g.scale(2, 2); g.lineJoin = 'round'; g.lineCap = 'round'; fn(g); memo[key] = o; } c.drawImage(memo[key], 0, 0, W, H); };
const hs = (x, y) => { const s = Math.sin(x * 127.1 + y * 311.7) * 43758.5453; return s - Math.floor(s); };
const vn = (x, y) => { const i = Math.floor(x), j = Math.floor(y), u = sm(0, 1, x - i), v = sm(0, 1, y - j); return mx(mx(hs(i, j), hs(i + 1, j), u), mx(hs(i, j + 1), hs(i + 1, j + 1), u), v); };
const fb = (x, y) => 0.53 * vn(x, y) + 0.27 * vn(x * 2.1 + 7, y * 2.1) + 0.2 * vn(x * 4.3, y * 4.3 + 9);
const blos = (c, x, y, r, rot, f, mid = '#ffd35a', n = 5) => tr(c, x, y, rot, r, r, () => { for (let i = 0; i < n; i++) { const a = (i / n) * TAU; el(c, Math.cos(a) * 0.55, Math.sin(a) * 0.55, 0.5, 0.42, a, f); } ci(c, 0, 0, 0.2, mid); });
/** Kanvas luar sekali lukis, saiz w x h (2x). */
const oc = (key, w, h, fn) => { if (!memo[key]) { const o = document.createElement('canvas'); o.width = w * 2; o.height = h * 2; const g = o.getContext('2d', {willReadFrequently: true}); g.scale(2, 2); g.lineCap = 'round'; g.lineJoin = 'round'; fn(g); memo[key] = o; } return memo[key]; };

const wing = () => oc('wing', 420, 460, (g) => { g.translate(10, 230); const F = '#d2232a'; pa(g, 'M0 0 C40 -130 190 -230 330 -205 C400 -190 380 -60 300 -18 C220 12 90 10 0 0 Z', F); pa(g, 'M0 4 C90 20 230 24 262 92 C286 160 220 214 150 190 C80 166 30 90 0 4 Z', F); pa(g, 'M150 180 C160 210 190 216 196 224 C160 226 120 210 110 168 Z', F); g.globalCompositeOperation = 'destination-out'; pa(g, 'M40 -28 C80 -110 150 -160 196 -168 C180 -120 120 -50 52 -18 Z M110 -20 C170 -60 240 -140 262 -172 C310 -178 340 -160 338 -130 C300 -80 220 -30 130 -12 Z', '#000'); for (const [x, y, r] of [[300, -54, 20], [254, -28, 13], [334, -92, 12], [210, 90, 27], [160, 136, 20], [110, 84, 17], [222, 142, 12], [64, 44, 10]]) ci(g, x, y, r, '#000'); g.globalCompositeOperation = 'source-over'; for (let i = 0; i < 5; i++) cu(g, [[60 + i * 7, -34 - i * 13], [120 + i * 12, -62 - i * 16], [170 + i * 8, -96 - i * 16]], null, F, 6); blos(g, 268, -110, 40, 0.3, F, F); for (const [x, y, r] of [[300, -54, 9], [210, 90, 13], [160, 136, 9]]) ci(g, x, y, r, F); for (let i = 0; i < 3; i++) ln(g, 280 + i * 20, -120 - i * 12, 332, -150 + i * 20, F, 6); });

const draw = (c, t) => {
st(c, 'out', (g) => { re(g, 0, 0, W, H, lg(g, 0, 0, 0, H, '#7fa6cf', '#bcd5ea', '#eaf3fa')); for (let j = 0; j < 3; j++) { const p = []; for (let x = 0; x <= W; x += 16) p.push([x, 720 + j * 90 - 110 * fb(x * 0.004, j * 3)]); pl(g, [...p, [W, H], [0, H]], ['#a9c6e0', '#cfe0ef', '#f4f9fd'][j]); } for (let i = 0; i < 26; i++) { const x = hs(i, 1) * W, y = 760 + 120 * hs(i, 2), s = 0.6 + hs(i, 3); for (let q = 0; q < 3; q++) pl(g, [[x, y - (90 - q * 24) * s], [x - (26 + q * 9) * s, y - (36 - q * 26) * s], [x + (26 + q * 9) * s, y - (36 - q * 26) * s]], q % 2 ? '#e8f1f8' : '#8fb0c9'); } });
for (let i = 0; i < 150; i++) { const q = fr(hs(i, 1) + t * (1 + (i % 2))), x = fr(hs(i, 2) + 0.02 * wave(t, 1, hs(i, 3))) * W; ci(c, x, q * 1120 - 20, 2 + 5 * hs(i, 4), 'rgba(255,255,255,.85)'); }
st(c, 'glass', (g) => { pl(g, [[260, 0], [620, 0], [120, 1080], [-240, 1080]], 'rgba(255,255,255,.13)'); pl(g, [[760, 0], [860, 0], [360, 1080], [260, 1080]], 'rgba(255,255,255,.1)'); for (const [x, y] of [[40, 40], [W - 40, 40], [40, H - 60], [W - 40, H - 60]]) ci(g, x, y, 400, rg(g, x, y, 400, 'rgba(255,255,255,.75)', 'rgba(255,255,255,0)')); });
for (const [x, y, s, a, p] of [[560, 470, 1.18, -0.24, 0], [1010, 300, 0.56, 0.42, 0.37], [905, 800, 0.66, -0.55, 0.68]]) { const f = 0.3 + 0.7 * (0.5 + 0.5 * Math.cos(TAU * (2 * t + p))), by = 12 * wave(t, 2, p), w = wing(); for (const sd of [0, 1]) tr(c, x + (sd ? 0 : 18), y + by + (sd ? 0 : 26), a, s, s, () => { c.globalAlpha = sd ? 0.96 : 0.16; for (const m of [-1, 1]) { c.save(); c.scale(m * f, 1); c.drawImage(w, -10, -230, 420, 460); c.restore(); } if (sd) { el(c, 0, 0, 13, 76, 0, '#a5141d'); ci(c, 0, -84, 16, '#a5141d'); for (const m of [-1, 1]) cu(c, [[m * 4, -94], [m * 26, -140], [m * 62, -160], [m * 72, -138]], null, '#a5141d', 5); for (let q = -2; q < 4; q++) el(c, 0, q * 17, 7, 3.4, 0, '#f2b9a8'); } }); }
st(c, 'fr', (g) => { const B = (x, y, w, h, v) => { re(g, x, y, w, h, v ? lg(g, x, 0, x + w, 0, '#8d5a3a', '#6b3f27', '#472717') : lg(g, 0, y, 0, y + h, '#8d5a3a', '#6b3f27', '#472717')); for (let i = 0; i < 9; i++) v ? ln(g, x + w * hs(i, x), y, x + w * hs(i, x) + 3, y + h, 'rgba(30,12,5,.2)', 2) : ln(g, x, y + h * hs(i, y), x + w, y + h * hs(i, y) + 2, 'rgba(30,12,5,.2)', 2); }; B(1290, 0, 34, H, 1); B(0, 528, W, 24, 0); B(0, 0, W, 40, 0); B(0, 1012, W, 68, 0); B(0, 0, 44, H, 1); B(W - 44, 0, 44, H, 1); });
};

/** Rama-rama guntingan kertas merah mengepak di kaca tingkap bersalji. */
export const X0852WindowButterflyCut: React.FC = () => {
  const t = useT(), ref = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => {
    const c = ref.current!.getContext('2d', {willReadFrequently: true})!;
    c.setTransform(2, 0, 0, 2, 0, 0); c.globalAlpha = 1; c.lineCap = 'round'; c.lineJoin = 'round';
    draw(c, t);
  }, [t]);
  return <canvas ref={ref} width={W * 2} height={H * 2} style={{width: W, height: H, display: 'block'}} />;
};
