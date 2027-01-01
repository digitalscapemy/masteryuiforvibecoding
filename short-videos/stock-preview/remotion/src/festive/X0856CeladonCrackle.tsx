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
const pl = (c, p, f, s, w, open) => { c.beginPath(); p.forEach((q, i) => (i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1]))); if (!open) c.closePath(); fs(c, f, s, w); };
const re = (c, x, y, w, h, f) => { c.fillStyle = f; c.fillRect(x, y, w, h); };
const op = (c, a, fn) => { if (a <= 0.003) return; c.save(); c.globalAlpha *= Math.min(1, a); fn(); c.restore(); };
const memo = {};
/** Lapisan pegun: dilukis sekali, diguna semula setiap frame. */
const st = (c, key, fn) => { if (!memo[key]) { const o = document.createElement('canvas'); o.width = W * 2; o.height = H * 2; const g = o.getContext('2d', {willReadFrequently: true}); g.scale(2, 2); g.lineJoin = 'round'; g.lineCap = 'round'; fn(g); memo[key] = o; } c.drawImage(memo[key], 0, 0, W, H); };
const spk = (c, n, seed, col, a = 0.06, r = 1.6) => { const q = mulberry32(seed); c.save(); c.fillStyle = col; for (let i = 0; i < n; i++) { c.globalAlpha = a * q(); const s = r * (0.4 + q()); c.fillRect(q() * W, q() * H, s, s); } c.restore(); };
const hs = (x, y) => { const s = Math.sin(x * 127.1 + y * 311.7) * 43758.5453; return s - Math.floor(s); };
const vn = (x, y) => { const i = Math.floor(x), j = Math.floor(y), u = sm(0, 1, x - i), v = sm(0, 1, y - j); return mx(mx(hs(i, j), hs(i + 1, j), u), mx(hs(i, j + 1), hs(i + 1, j + 1), u), v); };
const fb = (x, y) => 0.53 * vn(x, y) + 0.27 * vn(x * 2.1 + 7, y * 2.1) + 0.2 * vn(x * 4.3, y * 4.3 + 9);
/** Medan warna resolusi rendah, dibesarkan licin. */
const fd = (c, w, h, fn, x = 0, y = 0, ww = W, hh = H, smooth = true) => { const k = `f${w}x${h}`; if (!memo[k]) { const o = document.createElement('canvas'); o.width = w; o.height = h; memo[k] = o; } const o = memo[k], g = o.getContext('2d', {willReadFrequently: true}), im = g.createImageData(w, h), d = im.data; for (let j = 0, i = 0; j < h; j++) for (let q = 0; q < w; q++, i += 4) { const v = fn(q / (w - 1), j / (h - 1)); d[i] = v[0]; d[i + 1] = v[1]; d[i + 2] = v[2]; d[i + 3] = v[3] === undefined ? 255 : v[3]; } g.putImageData(im, 0, 0); c.save(); c.imageSmoothingEnabled = smooth; c.imageSmoothingQuality = 'high'; c.drawImage(o, x, y, ww, hh); c.restore(); };
/** Garis yang melukis dirinya: potong polyline pada pecahan k. */
const dr = (c, p, k, s, w) => { if (k <= 0.002) return; let L = 0; const d = p.map((q, i) => (i ? (L += Math.hypot(q[0] - p[i - 1][0], q[1] - p[i - 1][1])) : 0)), m = L * Math.min(1, k); c.beginPath(); c.moveTo(p[0][0], p[0][1]); for (let i = 1; i < p.length; i++) { if (d[i] <= m) c.lineTo(p[i][0], p[i][1]); else { const u = (m - d[i - 1]) / (d[i] - d[i - 1] || 1); c.lineTo(mx(p[i - 1][0], p[i][0], u), mx(p[i - 1][1], p[i][1], u)); break; } } c.strokeStyle = s; c.lineWidth = w; c.stroke(); };

const SEG = (() => { const r = mulberry32(21), o = [], cut = (P, g) => { const A = Math.abs(P.reduce((s, p, i) => { const q = P[(i + 1) % P.length]; return s + p[0] * q[1] - q[0] * p[1]; }, 0)) / 2; if (A < 5200 + 9000 * r() || g > 11) return; let L = 0, n = P.length, e = P.map((p, i) => Math.hypot(P[(i + 1) % n][0] - p[0], P[(i + 1) % n][1] - p[1])), i = e.indexOf(Math.max(...e)), j = (i + 1 + Math.floor(r() * (n - 1))) % n; if (n === 4 && r() < 0.7) j = (i + 2) % 4; if (j === i) j = (i + 1) % n; const u = 0.3 + 0.4 * r(), v = 0.3 + 0.4 * r(), a = [mx(P[i][0], P[(i + 1) % n][0], u), mx(P[i][1], P[(i + 1) % n][1], u)], b = [mx(P[j][0], P[(j + 1) % n][0], v), mx(P[j][1], P[(j + 1) % n][1], v)], m = [(a[0] + b[0]) / 2 + (r() - 0.5) * 22, (a[1] + b[1]) / 2 + (r() - 0.5) * 22], p = []; for (let q = 0; q <= 12; q++) { const k = q / 12, w = 1 - k; p.push([w * w * a[0] + 2 * w * k * m[0] + k * k * b[0] + (q % 12 ? (r() - 0.5) * 3 : 0), w * w * a[1] + 2 * w * k * m[1] + k * k * b[1] + (q % 12 ? (r() - 0.5) * 3 : 0)]); } o.push({p, g, r: r(), x: m[0] / W}); const X = [], Y = []; for (let q = (i + 1) % n; ; q = (q + 1) % n) { X.push(P[q]); if (q === j) break; } for (let q = (j + 1) % n; ; q = (q + 1) % n) { Y.push(P[q]); if (q === i) break; } cut([a, ...X, b], g + 1); cut([b, ...Y, a], g + 1); }; cut([[-60, -60], [W + 60, -90], [W + 90, H + 60], [-80, H + 80]], 0); return o; })();

const draw = (c, t) => {
fd(c, 240, 135, (u, v) => { const n = fb(u * 5, v * 3) * 0.5 + 0.5 * fb(u * 11 + 4, v * 6), w = 0.5 + 0.5 * Math.sin(TAU * (u * 0.8 + v * 0.4 - t)), k = cl(0.25 + 0.5 * n + 0.18 * w + 0.12 * (1 - v)); return [mx(112, 205, k), mx(158, 226, k), mx(136, 203, k)]; });
for (const s of SEG) { const a = 0.03 + s.g * 0.035 + 0.05 * s.r, e = 0.66 + 0.16 * s.r + 0.1 * s.x, k = sm(a, a + 0.12, fr(t + 0.5)), f = 1 - sm(e, e + 0.08, fr(t + 0.5)), w = Math.max(1, 5.2 - s.g * 0.42); if (k < 0.01 || f < 0.01) continue; op(c, f, () => { c.save(); c.translate(1.5, 2.5); dr(c, s.p, k, 'rgba(245,255,248,.5)', w * 0.9); c.restore(); dr(c, s.p, k, s.g < 5 ? 'rgba(72,92,70,.85)' : 'rgba(120,118,76,.75)', w); }); }
for (let i = 0; i < 3; i++) { const q = fr(i / 3 + t), x = -700 + q * 3300; op(c, 0.5 * Math.sin(q * Math.PI), () => pl(c, [[x, -20], [x + 240, -20], [x - 260, 1100], [x - 560, 1100]], lg(c, x - 300, 0, x + 100, 0, 'rgba(255,255,255,0)', 'rgba(255,255,255,.28)', 'rgba(255,255,255,0)'))); }
st(c, 'v', (g) => { re(g, 0, 0, W, H, rg(g, 820, 420, 1300, 'rgba(255,255,255,.1)', 'rgba(0,0,0,0)', 'rgba(20,60,50,.42)')); spk(g, 6000, 9, '#2f5a48', 0.1, 1.8); });
};

/** Garis retak halus menjalar di permukaan sepuh seladon hijau jed. */
export const X0856CeladonCrackle: React.FC = () => {
  const t = useT(), ref = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => {
    const c = ref.current!.getContext('2d', {willReadFrequently: true})!;
    c.setTransform(2, 0, 0, 2, 0, 0); c.globalAlpha = 1; c.lineCap = 'round'; c.lineJoin = 'round';
    draw(c, t);
  }, [t]);
  return <canvas ref={ref} width={W * 2} height={H * 2} style={{width: W, height: H, display: 'block'}} />;
};
