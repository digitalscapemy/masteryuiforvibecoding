// @ts-nocheck
import React, {useLayoutEffect, useMemo, useRef} from 'react';
import {H, mulberry32, pulse, TAU, useT, W, wave} from '../lib';

/* ---- alat lukis canvas (unit 1920x1080, kanvas sebenar 3840x2160) ---- */
const Q = 2;
const mk = (w = W, h = H, q = Q) => { const e = document.createElement('canvas'); e.width = w * q; e.height = h * q; const c = e.getContext('2d', {willReadFrequently: true}); c.scale(q, q); c.lineJoin = c.lineCap = 'round'; return c; };
const PI = Math.PI, {sin, cos, abs, min, max, floor, hypot, atan2, sqrt, pow} = Math;
const fr = (x) => ((x % 1) + 1) % 1, cl = (x, a = 0, b = 1) => (x < a ? a : x > b ? b : x), lp = (a, b, k) => a + (b - a) * k;
const ss = (a, b, x) => { const k = cl((x - a) / (b - a)); return k * k * (3 - 2 * k); };
/** naik pada a..b, turun pada c..d (fasa 0..1) */
const win = (t, a, b, c, d) => ss(a, b, t) * (1 - ss(c, d, t));
const rgb = (h) => (h[0] === '#' ? (h.length < 6 ? [1, 2, 3].map((i) => parseInt(h[i] + h[i], 16)) : [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16))) : h.match(/[\d.]+/g).slice(0, 3).map(Number));
const mix = (a, b, k) => { const p = rgb(a), q = rgb(b); return `rgb(${p.map((v, i) => Math.round(lp(v, q[i], cl(k)))).join(',')})`; };
const sh = (c, k) => (k < 0 ? mix(c, '#000000', -k) : mix(c, '#ffffff', k));
const al = (c, a) => `rgba(${rgb(c).join(',')},${a})`;
const pal = (cs, k) => { const x = cl(k) * (cs.length - 1), i = min(floor(x), cs.length - 2); return mix(cs[i], cs[i + 1], x - i); };
const LG = (c, x0, y0, x1, y1, ...s) => { const g = c.createLinearGradient(x0, y0, x1, y1); s.forEach((v, i) => (Array.isArray(v) ? g.addColorStop(v[0], v[1]) : g.addColorStop(i / (s.length - 1), v))); return g; };
const RG = (c, x, y, r, ...s) => { const g = c.createRadialGradient(x, y, 0, x, y, r); s.forEach((v, i) => (Array.isArray(v) ? g.addColorStop(v[0], v[1]) : g.addColorStop(i / (s.length - 1), v))); return g; };
const pt = (c, f, s, w) => { if (f) { c.fillStyle = f; c.fill(); } if (s) { c.strokeStyle = s; c.lineWidth = w ?? 2; c.stroke(); } };
const P = (c, p, f, s, w, open) => { c.beginPath(); p.forEach((q, i) => (i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1]))); if (!open) c.closePath(); pt(c, f, s, w); };
/** lengkung licin melalui titik */
const M = (c, p, f, s, w, open) => { c.beginPath(); const n = p.length, g = (i) => (open ? p[cl(i, 0, n - 1)] : p[(i + n) % n]); c.moveTo(p[0][0], p[0][1]); for (let i = 0; i < (open ? n - 1 : n); i++) { const a = g(i - 1), b = g(i), d = g(i + 1), e = g(i + 2); c.bezierCurveTo(b[0] + (d[0] - a[0]) / 6, b[1] + (d[1] - a[1]) / 6, d[0] - (e[0] - b[0]) / 6, d[1] - (e[1] - b[1]) / 6, d[0], d[1]); } if (!open) c.closePath(); pt(c, f, s, w); };
const S = (c, d, f, s, w) => { const p = new Path2D(d); if (f) { c.fillStyle = f; c.fill(p); } if (s) { c.strokeStyle = s; c.lineWidth = w ?? 2; c.stroke(p); } };
const C = (c, x, y, r, f, s, w) => { c.beginPath(); c.arc(x, y, max(r, 0), 0, TAU); pt(c, f, s, w); };
const E = (c, x, y, rx, ry, f, s, w, a = 0) => { c.beginPath(); c.ellipse(x, y, max(rx, 0), max(ry, 0), a, 0, TAU); pt(c, f, s, w); };
const R = (c, x, y, w, h, f, r = 0, s, lw) => { c.beginPath(); c.roundRect(x, y, w, h, r); pt(c, f, s, lw); };
const L = (c, x0, y0, x1, y1, s, w) => { c.beginPath(); c.moveTo(x0, y0); c.lineTo(x1, y1); pt(c, null, s, w); };
const at = (c, x, y, a, s, f) => { c.save(); c.translate(x, y); if (a) c.rotate(a); if (s !== 1) Array.isArray(s) ? c.scale(s[0], s[1]) : c.scale(s, s); f(c); c.restore(); };
const clip = (c, path, f) => { c.save(); c.beginPath(); path(c); c.clip(); f(c); c.restore(); };
const ga = (c, a, f) => { const o = c.globalAlpha; c.globalAlpha = o * cl(a); f(c); c.globalAlpha = o; };
/** daun runcing dari (0,0) ke (l,0) */
const leaf = (c, x, y, a, l, w, f, rib, b = 0) => at(c, x, y, a, 1, () => { c.beginPath(); c.moveTo(0, 0); c.quadraticCurveTo(l * 0.4, -w + b, l, b); c.quadraticCurveTo(l * 0.4, w + b, 0, 0); pt(c, f); if (rib) { c.beginPath(); c.moveTo(0, 0); c.quadraticCurveTo(l * 0.45, b * 0.5, l * 0.94, b); pt(c, null, rib, max(1, w * 0.07)); } });
const ball = (c, x, y, r, k, hi = 0.55) => C(c, x, y, r, (() => { const g = c.createRadialGradient(x - r * 0.35, y - r * 0.4, r * 0.05, x, y, r * 1.05); g.addColorStop(0, sh(k, hi)); g.addColorStop(0.45, k); g.addColorStop(1, sh(k, -0.5)); return g; })());
const glow = (c, x, y, r, k, a = 1) => C(c, x, y, r, RG(c, x, y, r, al(k, a), al(k, a * 0.35), al(k, 0)));
/** isometrik: x kanan-bawah, y kiri-bawah, z atas */
const iso = (ox, oy, s) => (x, y, z = 0) => [ox + (x - y) * s * 0.866, oy + (x + y) * s * 0.5 - z * s];
const box = (c, I, x, y, z, w, d, h, k, o) => { const p = (a, b, e) => I(x + a * w, y + b * d, z + e * h); P(c, [p(0, 1, 0), p(1, 1, 0), p(1, 1, 1), p(0, 1, 1)], sh(k, -0.14), o, 1.5); P(c, [p(1, 0, 0), p(1, 1, 0), p(1, 1, 1), p(1, 0, 1)], sh(k, -0.34), o, 1.5); P(c, [p(0, 0, 1), p(1, 0, 1), p(1, 1, 1), p(0, 1, 1)], sh(k, 0.12), o, 1.5); };
/** mesh 3D: v titik, f muka {i:[...],k:warna}; putar ry lalu rx, perspektif, lorek rata */
const mesh = (c, v, f, {x = W / 2, y = H / 2, s = 1, rx = 0, ry = 0, d = 6, o, lw = 1, amb = 0.45, li = [-0.5, -0.75, -0.55], cull = true} = {}) => {
  const cy = cos(ry), sy = sin(ry), cx = cos(rx), sx = sin(rx), ll = hypot(...li);
  const q = v.map(([a, b, e]) => { const X = a * cy + e * sy, Z = -a * sy + e * cy, Y = b * cx - Z * sx, z = b * sx + Z * cx, p = d / (d + z); return [x + X * s * p, y + Y * s * p, z, X, Y]; });
  f.map((g) => { const [a, b, e] = g.i.map((i) => q[i]), u = [b[3] - a[3], b[4] - a[4], b[2] - a[2]], w = [e[3] - a[3], e[4] - a[4], e[2] - a[2]], n = [u[1] * w[2] - u[2] * w[1], u[2] * w[0] - u[0] * w[2], u[0] * w[1] - u[1] * w[0]], m = hypot(...n) || 1; return {g, z: g.i.reduce((z, i) => z + q[i][2], 0) / g.i.length, l: -(n[0] * li[0] + n[1] * li[1] + n[2] * li[2]) / m / ll, front: (b[0] - a[0]) * (e[1] - a[1]) - (b[1] - a[1]) * (e[0] - a[0]) > 0}; })
    .filter((g) => !cull || g.front).sort((a, b) => b.z - a.z).forEach(({g, l}) => { const b = amb + (1 - amb) * max(0, cull ? l : abs(l)), k = g.k[0] === '!' ? g.k.slice(1) : sh(g.k, (b - 0.72) * 0.95); P(c, g.i.map((i) => q[i]), g.a ? al(k, g.a) : k, o ?? k, lw); });
  return q;
};
/** lukisan kecil -> sampel piksel (mozek, halftone, piksel) */
const small = (w, h, f) => { const c = mk(w, h, 1); f(c); const d = c.getImageData(0, 0, w, h).data; return (x, y) => { const i = (cl(floor(x), 0, w - 1) + cl(floor(y), 0, h - 1) * w) * 4; return [d[i], d[i + 1], d[i + 2], d[i + 3]]; }; };
const pix = (c, w, h, f) => { const s = mk(w, h, 1); s.imageSmoothingEnabled = false; f(s); c.imageSmoothingEnabled = false; c.drawImage(s.canvas, 0, 0, W, H); c.imageSmoothingEnabled = true; };
const grain = (c, a, seed = 5) => { const r = mulberry32(seed), n = mk(W / 2, H / 2, 1), d = n.createImageData(W / 2, H / 2); for (let i = 0; i < d.data.length; i += 4) { const v = r() * 255; d.data[i] = d.data[i + 1] = d.data[i + 2] = v; d.data[i + 3] = abs(v - 128) * a; } n.putImageData(d, 0, 0); c.drawImage(n.canvas, 0, 0, W, H); };
const N = (n, f) => Array.from({length: n}, (_, i) => f(i));
const shadow = (c, k, b, x, y, f) => { c.save(); c.shadowColor = k; c.shadowBlur = b * Q; c.shadowOffsetX = x * Q; c.shadowOffsetY = y * Q; f(c); c.restore(); };
/** BG = lapisan pegun (dilukis sekali), FG = lapisan pegun atas, DRAW = setiap frame */
const Scene = ({bg, d, fg}) => {
  const t = useT(), ref = useRef(null);
  const [b, f] = useMemo(() => [bg, fg].map((g) => { if (!g) return null; const c = mk(); g(c); return c.canvas; }), []);
  useLayoutEffect(() => {
    const c = ref.current.getContext('2d', {willReadFrequently: true});
    c.setTransform(1, 0, 0, 1, 0, 0); c.globalAlpha = 1; c.clearRect(0, 0, W * Q, H * Q); if (b) c.drawImage(b, 0, 0);
    c.scale(Q, Q); c.lineJoin = c.lineCap = 'round'; d(c, fr(t)); if (f) c.drawImage(f, 0, 0, W, H);
  }, [t]);
  return <canvas ref={ref} width={W * Q} height={H * Q} style={{width: W, height: H, display: 'block'}} />;
};
/* ---- scene ---- */
const BG = (c) => { c.fillStyle = '#fdfaf3'; c.fillRect(0, 0, W, H); const r = mulberry32(6); N(16, () => { const x = 700 + r() * 1200, y = r() * 700, s = 120 + r() * 190, k = ['#f6cfcf', '#dcecc4', '#f9e3c0', '#cfe6dc'][floor(r() * 4)]; N(4, () => M(c, N(11, (i) => { const a = (i / 11) * TAU, q = s * (0.65 + r() * 0.6); return [x + cos(a) * q * 1.3, y + sin(a) * q]; }), al(k, 0.11), al(k, 0.16), 2)); }); N(90, () => C(c, 500 + r() * 1400, r() * 900, r() * 7, al(['#e58f9a', '#9fbf6a', '#e9b96a'][floor(r() * 3)], 0.16))); grain(c, 0.3); };
const wcl = (c, x, y, a, l, w, k, b, sd) => { const r = mulberry32(sd); N(4, (i) => leaf(c, x + (r() - 0.5) * 5, y + (r() - 0.5) * 5, a + (r() - 0.5) * 0.05, l * (0.95 + r() * 0.08), w * (0.8 + r() * 0.35), al(mix(k, '#f2e58a', r() * 0.4), 0.34), null, b)); leaf(c, x, y, a, l * 0.99, w * 0.5, al(sh(k, -0.3), 0.18), null, b * 1.1); at(c, x, y, a, 1, () => { c.beginPath(); c.moveTo(0, 0); c.quadraticCurveTo(l * 0.45, b * 0.5, l * 0.96, b); pt(c, null, al(sh(k, -0.4), 0.55), 3); N(6, (i) => { const u = 0.15 + i * 0.13; [-1, 1].forEach((s) => L(c, l * u, b * u * u, l * (u + 0.1), b * u * u + s * w * 0.62 * sin(PI * u), al(sh(k, -0.35), 0.28), 1.8)); }); }); };
const DRAW = (c, t) => {
  const sw = 6 * wave(t, 1), BR = (u) => [lp(1960, 640, u), 90 + 210 * u - 150 * u * u + sw * u + 30 * sin(u * 7)];
  M(c, N(12, (i) => BR(i / 11)), null, al('#8a6a52', 0.5), 24, true); M(c, N(12, (i) => { const p = BR(i / 11); return [p[0], p[1] + 3]; }), null, al('#5f4434', 0.55), 13, true); M(c, N(12, (i) => { const p = BR(i / 11); return [p[0], p[1] - 6]; }), null, al('#d9bda0', 0.6), 5, true);
  N(15, (i) => { const u = 0.06 + i * 0.066, [x, y] = BR(u), s = i % 2 ? 1 : -1, a = (s > 0 ? PI * 0.62 : -PI * 0.68) + 0.25 * sin(i * 3) + 0.05 * wave(t, 2, i * 0.11); wcl(c, x, y, a, 210 + (i * 37) % 80, 46, ['#6fa04a', '#8cb85a', '#4f8a56', '#a3c26a'][i % 4], s * -26, i + 3); });
  const [ex, ey] = BR(1); [-0.3, 0.35, 0.05].forEach((a, i) => wcl(c, ex, ey, PI + a + 0.05 * wave(t, 2, i * 0.2), 190, 40, '#a3c26a', 14, 40 + i));
  // kapsul terbuka, biji berayun pada benang
  [[0.16, 150, 0], [0.34, 210, 0.3], [0.53, 150, 0.55], [0.7, 230, 0.8], [0.87, 140, 0.15]].forEach(([u, h, ph], i) => { const [x, y] = BR(u), a = 0.05 * wave(t, 1, ph), cx = x + sin(a) * h * 0.5, cy = y + h * 0.5; M(c, [[x, y], [x + 8, y + h * 0.25], [cx, cy]], null, al('#7a8a4a', 0.8), 7, true); const g = 0.25 + 0.75 * (0.5 - 0.5 * cos(TAU * (t + ph))), op = 0.16 + 0.34 * g;
    at(c, cx, cy, a, 1.25, () => { [-1, 1].forEach((s) => at(c, 0, 0, s * op, 1, () => { const r = mulberry32(i * 2 + (s > 0 ? 1 : 0)); N(4, () => M(c, [[0, -4], [s * 44 + r() * 5, 26], [s * 50 + r() * 6, 72], [s * 20, 118 + r() * 6], [s * 3, 96], [s * 2, 40]], al(mix('#9fbf5a', '#d9c86a', r() * 0.6), 0.38))); M(c, [[s * 6, 40], [s * 22, 58], [s * 18, 100], [s * 5, 92]], al('#f3e3c0', 0.75)); N(3, (q) => L(c, s * (16 + q * 11), 24 + q * 4, s * (14 + q * 12), 74 + q * 4, al('#5f7a30', 0.3), 2)); }));
      const L1 = (70 + 62 * g); [-1, 1].forEach((s) => { const q = s * 0.16 + 0.22 * wave(t, 2, ph + s * 0.12), bx = s * 4, by = 52, x2 = bx + sin(q) * L1, y2 = by + cos(q) * L1; M(c, [[bx, by], [lp(bx, x2, 0.5) + s * 5, lp(by, y2, 0.5)], [x2, y2]], null, al('#a8788a', 0.85), 2, true); at(c, x2, y2, -q, 1, () => { M(c, [[0, -5], [14, 10], [12, 32], [0, 46], [-12, 32], [-14, 10]], al('#5a2b2a', 0.85)); M(c, [[0, 2], [9, 14], [5, 32], [-5, 30], [-9, 14]], al('#b0584e', 0.55)); C(c, -4, 13, 3, al('#ffe6dc', 0.85)); P(c, [[-5, -4], [5, -4], [2, -20], [-2, -20]], al('#e9a0a4', 0.8)); }); }); }); });
  N(7, (i) => { const k = fr(t + i / 7), x = 760 + i * 150 + 30 * sin(TAU * (k + i * 0.4)), y = 420 + k * 600; E(c, x, y, 5 + (i % 3) * 2, 7 + (i % 3) * 2, al('#e58f9a', 0.4 * sin(PI * k))); });
};
export const G0449AquilariaSeeds = () => <Scene bg={BG} d={DRAW} />;
