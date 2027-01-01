// @ts-nocheck
import React, {useLayoutEffect, useRef} from 'react';
import {H, TAU, useT, W, wave} from '../lib';

const cl = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const mx = (a, b, k) => a + (b - a) * k;
const sm = (a, b, x) => { const k = cl((x - a) / (b - a)); return k * k * (3 - 2 * k); };
const fr = (x) => ((x % 1) + 1) % 1;
const hx = (s) => s[0] === 'r' ? s.match(/[\d.]+/g).slice(0, 3).map(Number) : [1, 3, 5].map((i) => parseInt(s.slice(i, i + 2), 16));
const mc = (a, b, k, o = 1) => { const p = hx(a), q = hx(b); return `rgba(${p.map((v, i) => Math.round(mx(v, q[i], cl(k)))).join()},${o})`; };
const sh = (h, k, o = 1) => (k < 0 ? mc(h, '#000000', -k, o) : mc(h, '#ffffff', k, o));
const lg = (c, x0, y0, x1, y1, ...s) => { const g = c.createLinearGradient(x0, y0, x1, y1); s.forEach((v, i) => (Array.isArray(v) ? g.addColorStop(v[0], v[1]) : g.addColorStop(i / (s.length - 1), v))); return g; };
const fs = (c, f, s, w) => { if (f) { c.fillStyle = f; c.fill(); } if (s) { c.strokeStyle = s; c.lineWidth = w ?? 2; c.stroke(); } };
const ci = (c, x, y, r, f, s, w) => { c.beginPath(); c.arc(x, y, Math.max(0, r), 0, TAU); fs(c, f, s, w); };
const el = (c, x, y, a, b, rot, f, s, w) => { c.beginPath(); c.ellipse(x, y, Math.abs(a), Math.abs(b), rot, 0, TAU); fs(c, f, s, w); };
const pl = (c, p, f, s, w, open) => { c.beginPath(); p.forEach((q, i) => (i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1]))); if (!open) c.closePath(); fs(c, f, s, w); };
const cu = (c, p, f, s, w, closed) => { c.beginPath(); const n = p.length; if (closed) { c.moveTo((p[n - 1][0] + p[0][0]) / 2, (p[n - 1][1] + p[0][1]) / 2); for (let i = 0; i < n; i++) { const q = p[(i + 1) % n]; c.quadraticCurveTo(p[i][0], p[i][1], (p[i][0] + q[0]) / 2, (p[i][1] + q[1]) / 2); } } else { c.moveTo(p[0][0], p[0][1]); for (let i = 1; i < n - 1; i++) c.quadraticCurveTo(p[i][0], p[i][1], (p[i][0] + p[i + 1][0]) / 2, (p[i][1] + p[i + 1][1]) / 2); c.lineTo(p[n - 1][0], p[n - 1][1]); } fs(c, f, s, w); };
const pa = (c, d, f, s, w) => { const p = new Path2D(d); if (f) { c.fillStyle = f; c.fill(p); } if (s) { c.strokeStyle = s; c.lineWidth = w ?? 2; c.stroke(p); } };
const rr = (c, x, y, w, h, r, f, s, lw) => { c.beginPath(); c.roundRect(x, y, w, h, r); fs(c, f, s, lw); };
const re = (c, x, y, w, h, f) => { c.fillStyle = f; c.fillRect(x, y, w, h); };
const ln = (c, x0, y0, x1, y1, s, w) => { c.strokeStyle = s; c.lineWidth = w; c.beginPath(); c.moveTo(x0, y0); c.lineTo(x1, y1); c.stroke(); };
const tr = (c, x, y, rot, sx, sy, fn) => { c.save(); c.translate(x, y); if (rot) c.rotate(rot); c.scale(sx, sy); fn(); c.restore(); };
const op = (c, a, fn) => { if (a <= 0.003) return; c.save(); c.globalAlpha *= Math.min(1, a); fn(); c.restore(); };
const memo = {};
/** Lapisan pegun: dilukis sekali, diguna semula setiap frame. */
const st = (c, key, fn) => { if (!memo[key]) { const o = document.createElement('canvas'); o.width = W * 2; o.height = H * 2; const g = o.getContext('2d', {willReadFrequently: true}); g.scale(2, 2); g.lineJoin = 'round'; g.lineCap = 'round'; fn(g); memo[key] = o; } c.drawImage(memo[key], 0, 0, W, H); };
const hs = (x, y) => { const s = Math.sin(x * 127.1 + y * 311.7) * 43758.5453; return s - Math.floor(s); };
const spi = (c, x, y, r, turns, dir, s, w, a0 = 0) => { c.beginPath(); const n = Math.ceil(turns * 22); for (let i = 0; i <= n; i++) { const k = i / n, a = a0 + dir * k * turns * TAU, q = r * (1 - k * 0.92); c.lineTo(x + Math.cos(a) * q, y + Math.sin(a) * q); } c.strokeStyle = s; c.lineWidth = w; c.stroke(); };
const blos = (c, x, y, r, rot, f, mid = '#ffd35a', n = 5) => tr(c, x, y, rot, r, r, () => { for (let i = 0; i < n; i++) { const a = (i / n) * TAU; el(c, Math.cos(a) * 0.55, Math.sin(a) * 0.55, 0.5, 0.42, a, f); } ci(c, 0, 0, 0.2, mid); });
/** Kanvas luar sekali lukis, saiz w x h (2x). */
const oc = (key, w, h, fn) => { if (!memo[key]) { const o = document.createElement('canvas'); o.width = w * 2; o.height = h * 2; const g = o.getContext('2d', {willReadFrequently: true}); g.scale(2, 2); g.lineCap = 'round'; g.lineJoin = 'round'; fn(g); memo[key] = o; } return memo[key]; };



const draw = (c, t) => {
const wool = (g, x, y, r, f, n, sd) => { ci(g, x, y, r, f); for (let i = 0; i < n; i++) { const a = hs(i, sd) * TAU, q = r * Math.sqrt(hs(sd, i)) * 1.04, b = hs(i, sd + 3) * 7; g.beginPath(); g.arc(x + Math.cos(a) * q, y + Math.sin(a) * q, 4 + r * 0.1 * hs(i, 5), b, b + 3.4); g.strokeStyle = hs(i, sd + 7) > 0.5 ? sh(hx0(f), 0.3, 0.6) : sh(hx0(f), -0.16, 0.5); g.lineWidth = 2; g.stroke(); } }, hx0 = (f) => f;
st(c, 'bg', (g) => { re(g, 0, 0, W, H, lg(g, 0, 0, 0, 640, '#4f9fd6', '#9fd0ea', '#e3f2ee')); const FZ = (pts, f) => { pl(g, [...pts.map(([x, y]) => [x + 4, y + 12]), [W, H + 20], [0, H + 20]], 'rgba(20,60,40,.16)'); pl(g, [...pts, [W, H], [0, H]], f); for (let i = 0; i < 1500; i++) { const x = hs(i, pts[3][1]) * W, k = Math.min(pts.length - 1, Math.round(x / 20)), y = pts[k][1] + 300 * hs(pts[5][1], i) - 3, a = hs(i, 8) * 6; g.beginPath(); g.arc(x, y, 5 + 9 * hs(i, 9), a, a + 2); g.strokeStyle = hs(i, 10) > 0.5 ? sh(f, 0.22, 0.6) : sh(f, -0.2, 0.5); g.lineWidth = 2; g.stroke(); } }; for (let j = 0; j < 4; j++) { const p = []; for (let x = 0; x <= W; x += 20) p.push([x, 540 + j * 100 - (76 - j * 10) * Math.sin(x * (0.0026 + j * 0.0006) + j * 2) - 14 * Math.sin(x * 0.009 + j)]); FZ(p, ['#8fc5b0', '#86bd72', '#6fac54', '#5b9a48'][j]); } });
for (let i = 0; i < 5; i++) { const o = oc('cl' + i, 460, 220, (g) => { for (let e = 0; e < 7; e++) wool(g, 90 + e * 46, 130 - 38 * Math.sin((e / 6) * Math.PI) - 12 * hs(i, e), 46 + 20 * hs(e, i), '#fbfaf4', 60, i * 7 + e + 1); }), q = fr(i / 5 + t); c.drawImage(o, -480 + q * 2880, 40 + 150 * hs(i, 3), 460 * (0.7 + 0.4 * hs(i, 4)), 220 * (0.7 + 0.4 * hs(i, 4))); }
const yurt = (x, y, s, f, p) => { const o = oc('yu' + f, 460, 330, (g) => { g.translate(230, 290); el(g, 10, 6, 200, 20, 0, 'rgba(30,70,30,.35)'); pl(g, [[-172, 0], [-176, -104], [176, -104], [172, 0]], lg(g, -176, 0, 176, 0, '#fffdf4', '#f4eddc', '#cfc4ab')); pa(g, 'M-190 -98 C-150 -170 -80 -206 0 -214 C80 -206 150 -170 190 -98 C120 -84 -120 -84 -190 -98 Z', lg(g, -190, 0, 190, 0, '#ffffff', '#f2ead6', '#c9bda2')); for (let i = 0; i < 260; i++) { const a = -178 + 356 * hs(i, 1), b = -4 - 190 * hs(i, 2), c0 = hs(i, 3) * 6; if (b < -214 * Math.sqrt(Math.max(0, 1 - (a / 196) ** 2)) + 12) continue; g.beginPath(); g.arc(a, b, 6, c0, c0 + 2.4); g.strokeStyle = hs(i, 4) > 0.5 ? 'rgba(255,255,255,.8)' : 'rgba(150,130,96,.28)'; g.lineWidth = 1.8; g.stroke(); } for (const yy of [-98, -30]) cu(g, [[-184, yy], [0, yy + 14], [184, yy]], null, f, 13); for (let i = -5; i < 6; i++) pl(g, [[i * 32 - 11, -92 + 12 - Math.abs(i)], [i * 32, -104 + 12 - Math.abs(i)], [i * 32 + 11, -92 + 12 - Math.abs(i)], [i * 32, -78 + 12 - Math.abs(i)]], '#fff6e0'); for (let i = -2; i < 3; i++) spi(g, i * 62, -138 + Math.abs(i) * 12, 17, 1.5, i % 2 ? 1 : -1, f, 6); el(g, 0, -214, 30, 9, 0, '#8d5a3a'); rr(g, -34, -100, 68, 102, 5, '#8d4a2a'); rr(g, -28, -94, 27, 94, 3, f); rr(g, 1, -94, 27, 94, 3, f); blos(g, -14, -52, 10, 0.4, '#fff6e0', '#e9b64a', 4); blos(g, 15, -52, 10, 0.4, '#fff6e0', '#e9b64a', 4); }); for (let i = 0; i < 9; i++) { const q = fr(i / 9 + t * 2 + p), sx = x + 10 * s + 74 * s * q + 12 * Math.sin(q * 8), sy = y - 218 * s - 230 * s * q; op(c, 0.65 * Math.sin(q * Math.PI), () => { ci(c, sx, sy, (9 + 32 * q) * s, '#f6f3ea'); c.beginPath(); c.arc(sx, sy, (6 + 20 * q) * s, 0, 4); c.strokeStyle = 'rgba(170,170,160,.5)'; c.lineWidth = 2; c.stroke(); }); } c.drawImage(o, x - 230 * s, y - 290 * s, 460 * s, 330 * s); }; yurt(1380, 660, 0.6, '#3f7fb5', 0.3); yurt(520, 800, 0.95, '#c9402f', 0); yurt(1000, 740, 0.74, '#d98e2c', 0.6);
const SHP = [[1240, 880, 0.9, 1], [1420, 930, 1.05, -1], [1600, 850, 0.82, 1], [1710, 980, 1.15, -1], [1090, 980, 1, 1], [1330, 1030, 1.1, -1], [820, 950, 0.9, 1], [1540, 1030, 0.9, 1], [200, 940, 0.9, -1], [300, 1030, 1.1, 1]]; SHP.forEach(([x, y, s, d], i) => { const o = oc('sp' + (i % 3), 130, 100, (g) => { for (let e = 0; e < 9; e++) { const a = (e / 9) * TAU; wool(g, 62 + Math.cos(a) * 24, 50 + Math.sin(a) * 15, 18, '#fbf8ee', 15, i * 5 + e + 2); } wool(g, 62, 50, 25, '#fbf8ee', 26, i + 60); }), q = fr(t + hs(i, 41)), gz = sm(0.1, 0.25, q) * (1 - sm(0.7, 0.85, q)), nib = gz * 4 * Math.sin(TAU * 8 * t + i), wx = 16 * wave(t, 1, hs(i, 42)) * d; tr(c, x + wx, y, 0, s * d, s, () => { el(c, 4, 30, 46, 8, 0, 'rgba(20,60,20,.35)'); for (const e of [-22, -10, 12, 24]) ln(c, e, 6, e + 4 * wave(t, 4, e * 0.02) * (1 - gz), 30, '#3a3230', 7); c.drawImage(o, -62, -56, 130, 100); tr(c, 40, mx(-22, 2, gz) + nib, mx(0.1, 0.9, gz), 1, 1, () => { el(c, 10, 0, 19, 12, 0.2, '#3a3230'); el(c, -6, -9, 11, 5, -0.5, '#3a3230'); ci(c, 12, -4, 2.3, '#fff'); ci(c, -2, -9, 9, '#fbf8ee'); }); }); });
};

/** Khemah felt di padang rumput, asap naik dan biri-biri meragut. */
export const X0945GrasslandYurts: React.FC = () => {
  const t = useT(), ref = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => {
    const c = ref.current!.getContext('2d', {willReadFrequently: true})!;
    c.setTransform(2, 0, 0, 2, 0, 0); c.globalAlpha = 1; c.lineCap = 'round'; c.lineJoin = 'round';
    draw(c, t);
  }, [t]);
  return <canvas ref={ref} width={W * 2} height={H * 2} style={{width: W, height: H, display: 'block'}} />;
};
