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
const BG = (c) => { c.fillStyle = '#f0d9a0'; c.fillRect(0, 0, W, H); c.fillStyle = LG(c, 0, 0, 0, 330, '#cfe6f2', '#eef5f0'); c.fillRect(0, 0, W, 330); P(c, [[0, 330], [0, 296], [380, 270], [820, 300], [1300, 262], [W, 296], [W, 330]], '#b9c98a'); N(16, (i) => { const x = 60 + i * 125; E(c, x, 296 - (i % 3) * 4, 40, 26 + (i % 3) * 8, i % 2 ? '#8fa862' : '#9fb870'); }); };
const DRAW = (c, t) => {
  // unjuran oblique: paksi x dunia ke kanan-atas, tanah menatal
  const ux = 0.94, uy = -0.34, vx = -0.42, vy = 0.62, O = [960, 720], p3 = (x, y, z = 0) => [O[0] + x * ux + y * vx, O[1] + x * uy + y * vy - z];
  clip(c, (q) => q.rect(0, 330, W, H), () => { const s = fr(t) * 4 * 110; for (let j = -14; j < 15; j++) { const a = p3(-1700, j * 110), b = p3(1900, j * 110), a2 = p3(-1700, j * 110 + 52), b2 = p3(1900, j * 110 + 52); P(c, [a, b, b2, a2], '#e9cd8c'); } for (let j = -14; j < 15; j++) for (let i = 0; i < 34; i++) { const x = -1700 + i * 110 - fr(t) * 440 + (j % 2) * 55; const q = p3(x, j * 110 + 26); if (q[0] < -40 || q[0] > W + 40 || q[1] < 330) continue; L(c, q[0], q[1], q[0] + 30, q[1] - 11, '#d9b566', 6); L(c, q[0] + 16, q[1] + 15, q[0] + 32, q[1] + 9, '#c99f4f', 5); } });
  const tube = (x0, x1, y0, r, k) => { const n = 18; for (let i = 0; i < n; i++) { const a0 = PI * (i / n), a1 = PI * ((i + 1.05) / n), q = (x, a) => p3(x, y0 + cos(a) * r, sin(a) * r * 0.86), lit = sin((a0 + a1) / 2 + 0.5); P(c, [q(x0, a0), q(x1, a0), q(x1, a1), q(x0, a1)], mix('#a9b4bd', k, 0.1 + 0.9 * cl(lit))); } };
  // dua bag siap jauh di belakang
  [[-430], [-760]].forEach(([y], i) => { P(c, [p3(-1600, y + 150), p3(1700, y + 150), p3(1700, y + 60), p3(-1600, y + 60)], al('#a8823c', 0.3)); tube(-1600, 1700, y, 110, '#ffffff'); N(20, (q) => { const x = 1700 - fr(q / 20 + t * 440 / 3300 * 7.5 / 1 * 0 + 0) * 3300; }); });
  // bag aktif
  const R0 = 135, XE = 250; P(c, [p3(-1600, 190), p3(XE, 190), p3(XE, 60), p3(-1600, 60)], al('#a8823c', 0.35)); tube(-1600, XE, 0, R0, '#ffffff'); N(18, (i) => { const x = XE - ((i + fr(t * 4)) * 110); const pth = N(15, (m) => p3(x + 6 * sin(m), cos(PI * m / 14) * R0, sin(PI * m / 14) * R0 * 0.87)); P(c, pth, null, al('#8fa0ac', 0.4), 3.5, true); const q = p3(x - 50, R0 * 0.55, R0 * 0.76); P(c, [p3(x - 84, R0 * 0.66, R0 * 0.66), p3(x - 26, R0 * 0.66, R0 * 0.66), p3(x - 26, R0 * 0.5, R0 * 0.76), p3(x - 84, R0 * 0.5, R0 * 0.76)], (i - floor(t * 4 + 1e-9) + 8) % 2 ? '#3f8fc4' : '#7fb8dc'); });
  // lipatan bag pada terowong
  N(5, (i) => { const x = XE - 20 + i * 17, r = R0 + 12 + 4 * sin(i * 2 + TAU * 4 * t); P(c, N(17, (m) => p3(x, cos(PI * m / 16) * r, sin(PI * m / 16) * r * 0.9)), null, i % 2 ? '#dfe6ea' : '#ffffff', 15, true); });
  const bxx = (x, y, z, w, d, h, k) => { const q = (a, b, e) => p3(x + a * w, y + b * d, z + e * h); P(c, [q(0, 1, 0), q(1, 1, 0), q(1, 1, 1), q(0, 1, 1)], k); P(c, [q(0, 0, 0), q(0, 1, 0), q(0, 1, 1), q(0, 0, 1)], sh(k, -0.25)); P(c, [q(0, 0, 1), q(1, 0, 1), q(1, 1, 1), q(0, 1, 1)], sh(k, 0.28)); };
  const whl = (x, y, r) => { const q = p3(x, y, r); E(c, q[0], q[1], r * 0.92, r * 0.98, '#33373b'); E(c, q[0], q[1], r * 0.5, r * 0.54, '#f2c04a'); N(5, (i) => { const a = TAU * 2 * t + i * 1.257; C(c, q[0] + cos(a) * r * 0.3, q[1] + sin(a) * r * 0.32, r * 0.07, '#33373b'); }); };
  P(c, [p3(310, 230), p3(1000, 230), p3(1000, 40), p3(310, 40)], al('#a8823c', 0.35)); bxx(330, -125, 40, 120, 250, 150, '#d9532f'); bxx(345, -100, 190, 120, 200, 100, '#e8683f'); P(c, [p3(345, -100, 290), p3(465, -100, 290), p3(465, 100, 290), p3(345, 100, 290)], '#f6d06a'); whl(390, 140, 46);
  // gandar bijirin jatuh dari auger
  const au0 = p3(405, 0, 560), au1 = p3(700, -420, 360); L(c, ...au1, ...au0, '#a83c1f', 34); L(c, au1[0], au1[1] - 6, au0[0], au0[1] - 6, '#f08a5f', 15); N(26, (i) => { const k = fr(4 * t + i / 26), q = p3(405 + ((i * 37) % 30) - 15, ((i * 23) % 30) - 15, lp(545, 300, k * k)); E(c, q[0], q[1], 6, 10, i % 2 ? '#f2c04a' : '#e0a52f'); });
  bxx(450, -30, 50, 110, 60, 20, '#33373b'); bxx(740, -75, 60, 250, 150, 110, '#4f9a5a'); bxx(560, -95, 60, 190, 190, 100, '#3f7f4a'); bxx(575, -80, 160, 150, 160, 130, '#cfe9f5'); bxx(565, -90, 290, 172, 180, 14, '#f4f7f4'); whl(620, 120, 88); whl(930, 105, 54); N(3, (i) => { const k = fr(2 * t + i / 3), q = p3(860, -40, 200 + k * 130); C(c, q[0], q[1], 9 + 20 * k, al('#8f8a7a', 0.3 * (1 - k))); });
};
export const G0491GrainBagFiller = () => <Scene bg={BG} d={DRAW} />;
