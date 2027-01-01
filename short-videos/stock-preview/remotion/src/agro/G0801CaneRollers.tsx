// @ts-nocheck
import React, {useLayoutEffect, useMemo, useRef} from 'react';
import {H, mulberry32, pulse, TAU, useT, W, wave} from '../lib';

/* ---- alat lukis canvas untuk agro-17..20 (unit 1920x1080, kanvas 3840x2160) ---- */
export const Q = 2;
export const mk = (w = W, h = H, q = Q) => { const e = document.createElement('canvas'); e.width = w * q; e.height = h * q; const c = e.getContext('2d', {willReadFrequently: true}); c.scale(q, q); c.lineJoin = c.lineCap = 'round'; return c; };
export const {PI, sin, cos, abs, min, max, floor, hypot, atan2, sqrt, pow, round} = Math;
export const fr = (x) => ((x % 1) + 1) % 1;
export const cl = (x, a = 0, b = 1) => (x < a ? a : x > b ? b : x);
export const lp = (a, b, k) => a + (b - a) * k;
export const ss = (a, b, x) => { const k = cl((x - a) / (b - a)); return k * k * (3 - 2 * k); };
/** naik pada a..b, turun pada c..d (fasa 0..1) */
export const win = (t, a, b, c, d) => ss(a, b, t) * (1 - ss(c, d, t));
export const rgb = (h) => (h[0] === '#' ? (h.length < 6 ? [1, 2, 3].map((i) => parseInt(h[i] + h[i], 16)) : [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16))) : h.match(/[\d.]+/g).slice(0, 3).map(Number));
export const mix = (a, b, k) => { const p = rgb(a), q = rgb(b); return `rgb(${p.map((v, i) => Math.round(lp(v, q[i], cl(k)))).join(',')})`; };
export const sh = (c, k) => (k < 0 ? mix(c, '#000000', -k) : mix(c, '#ffffff', k));
export const al = (c, a) => `rgba(${rgb(c).join(',')},${a})`;
export const pal = (cs, k) => { const x = cl(k) * (cs.length - 1), i = min(floor(x), cs.length - 2); return mix(cs[i], cs[i + 1], x - i); };
export const LG = (c, x0, y0, x1, y1, ...s) => { const g = c.createLinearGradient(x0, y0, x1, y1); s.forEach((v, i) => (Array.isArray(v) ? g.addColorStop(v[0], v[1]) : g.addColorStop(i / (s.length - 1), v))); return g; };
export const RG = (c, x, y, r, ...s) => { const g = c.createRadialGradient(x, y, 0, x, y, r); s.forEach((v, i) => (Array.isArray(v) ? g.addColorStop(v[0], v[1]) : g.addColorStop(i / (s.length - 1), v))); return g; };
export const pt = (c, f, s, w) => { if (f) { c.fillStyle = f; c.fill(); } if (s) { c.strokeStyle = s; c.lineWidth = w ?? 2; c.stroke(); } };
export const P = (c, p, f, s, w, open) => { c.beginPath(); p.forEach((q, i) => (i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1]))); if (!open) c.closePath(); pt(c, f, s, w); };
/** lengkung licin melalui titik */
export const M = (c, p, f, s, w, open) => { c.beginPath(); const n = p.length, g = (i) => (open ? p[cl(i, 0, n - 1)] : p[(i + n) % n]); c.moveTo(p[0][0], p[0][1]); for (let i = 0; i < (open ? n - 1 : n); i++) { const a = g(i - 1), b = g(i), d = g(i + 1), e = g(i + 2); c.bezierCurveTo(b[0] + (d[0] - a[0]) / 6, b[1] + (d[1] - a[1]) / 6, d[0] - (e[0] - b[0]) / 6, d[1] - (e[1] - b[1]) / 6, d[0], d[1]); } if (!open) c.closePath(); pt(c, f, s, w); };
export const S = (c, d, f, s, w) => { const p = new Path2D(d); if (f) { c.fillStyle = f; c.fill(p); } if (s) { c.strokeStyle = s; c.lineWidth = w ?? 2; c.stroke(p); } };
export const C = (c, x, y, r, f, s, w) => { c.beginPath(); c.arc(x, y, max(r, 0), 0, TAU); pt(c, f, s, w); };
export const E = (c, x, y, rx, ry, f, s, w, a = 0) => { c.beginPath(); c.ellipse(x, y, max(rx, 0), max(ry, 0), a, 0, TAU); pt(c, f, s, w); };
export const R = (c, x, y, w, h, f, r = 0, s, lw) => { c.beginPath(); c.roundRect(x, y, w, h, r); pt(c, f, s, lw); };
export const L = (c, x0, y0, x1, y1, s, w) => { c.beginPath(); c.moveTo(x0, y0); c.lineTo(x1, y1); pt(c, null, s, w); };
export const at = (c, x, y, a, s, f) => { c.save(); c.translate(x, y); if (a) c.rotate(a); if (s !== 1) Array.isArray(s) ? c.scale(s[0], s[1]) : c.scale(s, s); f(c); c.restore(); };
export const clip = (c, path, f) => { c.save(); c.beginPath(); path(c); c.clip(); f(c); c.restore(); };
export const ga = (c, a, f) => { const o = c.globalAlpha; c.globalAlpha = o * cl(a); f(c); c.globalAlpha = o; };
/** daun runcing dari (0,0) ke (l,0) */
export const leaf = (c, x, y, a, l, w, f, rib, b = 0) => at(c, x, y, a, 1, () => { c.beginPath(); c.moveTo(0, 0); c.quadraticCurveTo(l * 0.4, -w + b, l, b); c.quadraticCurveTo(l * 0.4, w + b, 0, 0); pt(c, f); if (rib) { c.beginPath(); c.moveTo(0, 0); c.quadraticCurveTo(l * 0.45, b * 0.5, l * 0.94, b); pt(c, null, rib, max(1, w * 0.07)); } });
export const ball = (c, x, y, r, k, hi = 0.55) => C(c, x, y, r, (() => { const g = c.createRadialGradient(x - r * 0.35, y - r * 0.4, r * 0.05, x, y, r * 1.05); g.addColorStop(0, sh(k, hi)); g.addColorStop(0.45, k); g.addColorStop(1, sh(k, -0.5)); return g; })());
export const glow = (c, x, y, r, k, a = 1) => C(c, x, y, r, RG(c, x, y, r, al(k, a), al(k, a * 0.35), al(k, 0)));
/** isometrik: x kanan-bawah, y kiri-bawah, z atas */
export const iso = (ox, oy, s) => (x, y, z = 0) => [ox + (x - y) * s * 0.866, oy + (x + y) * s * 0.5 - z * s];
export const box = (c, I, x, y, z, w, d, h, k, o) => { const p = (a, b, e) => I(x + a * w, y + b * d, z + e * h); P(c, [p(0, 1, 0), p(1, 1, 0), p(1, 1, 1), p(0, 1, 1)], sh(k, -0.14), o, 1.5); P(c, [p(1, 0, 0), p(1, 1, 0), p(1, 1, 1), p(1, 0, 1)], sh(k, -0.34), o, 1.5); P(c, [p(0, 0, 1), p(1, 0, 1), p(1, 1, 1), p(0, 1, 1)], sh(k, 0.12), o, 1.5); };
/** mesh 3D: v titik, f muka {i:[...],k:warna}; putar ry lalu rx, perspektif, lorek rata */
export const mesh = (c, v, f, {x = W / 2, y = H / 2, s = 1, rx = 0, ry = 0, d = 6, o, lw = 1, amb = 0.45, li = [-0.5, -0.75, -0.55], cull = true} = {}) => {
  const cy = cos(ry), sy = sin(ry), cx = cos(rx), sx = sin(rx), ll = hypot(...li);
  const q = v.map(([a, b, e]) => { const X = a * cy + e * sy, Z = -a * sy + e * cy, Y = b * cx - Z * sx, z = b * sx + Z * cx, p = d / (d + z); return [x + X * s * p, y + Y * s * p, z, X, Y]; });
  f.map((g) => { const [a, b, e] = g.i.map((i) => q[i]), u = [b[3] - a[3], b[4] - a[4], b[2] - a[2]], w = [e[3] - a[3], e[4] - a[4], e[2] - a[2]], n = [u[1] * w[2] - u[2] * w[1], u[2] * w[0] - u[0] * w[2], u[0] * w[1] - u[1] * w[0]], m = hypot(...n) || 1; return {g, z: g.i.reduce((z, i) => z + q[i][2], 0) / g.i.length, l: -(n[0] * li[0] + n[1] * li[1] + n[2] * li[2]) / m / ll, front: (b[0] - a[0]) * (e[1] - a[1]) - (b[1] - a[1]) * (e[0] - a[0]) > 0}; })
    .filter((g) => !cull || g.front).sort((a, b) => b.z - a.z).forEach(({g, l}) => { const b = amb + (1 - amb) * max(0, cull ? l : abs(l)), k = g.k[0] === '!' ? g.k.slice(1) : sh(g.k, (b - 0.72) * 0.95); P(c, g.i.map((i) => q[i]), g.a ? al(k, g.a) : k, o ?? k, lw); });
  return q;
};
/** lukisan kecil -> sampel piksel (mozek, halftone, piksel) */
export const small = (w, h, f) => { const c = mk(w, h, 1); f(c); const d = c.getImageData(0, 0, w, h).data; return (x, y) => { const i = (cl(floor(x), 0, w - 1) + cl(floor(y), 0, h - 1) * w) * 4; return [d[i], d[i + 1], d[i + 2], d[i + 3]]; }; };
export const pix = (c, w, h, f) => { const s = mk(w, h, 1); s.imageSmoothingEnabled = false; f(s); c.imageSmoothingEnabled = false; c.drawImage(s.canvas, 0, 0, W, H); c.imageSmoothingEnabled = true; };
export const grain = (c, a, seed = 5) => { const r = mulberry32(seed), n = mk(W / 2, H / 2, 1), d = n.createImageData(W / 2, H / 2); for (let i = 0; i < d.data.length; i += 4) { const v = r() * 255; d.data[i] = d.data[i + 1] = d.data[i + 2] = v; d.data[i + 3] = abs(v - 128) * a; } n.putImageData(d, 0, 0); c.drawImage(n.canvas, 0, 0, W, H); };
export const N = (n, f) => Array.from({length: n}, (_, i) => f(i));
export const shadow = (c, k, b, x, y, f) => { c.save(); c.shadowColor = k; c.shadowBlur = b * Q; c.shadowOffsetX = x * Q; c.shadowOffsetY = y * Q; f(c); c.restore(); };
/** BG = lapisan pegun (dilukis sekali), FG = lapisan pegun atas, DRAW = setiap frame */
export const Scene = ({bg, d, fg}) => {
  const t = useT(), ref = useRef(null);
  const [b, f] = useMemo(() => [bg, fg].map((g) => { if (!g) return null; const c = mk(); g(c); return c.canvas; }), []);
  useLayoutEffect(() => {
    const c = ref.current.getContext('2d', {willReadFrequently: true});
    c.setTransform(1, 0, 0, 1, 0, 0); c.globalAlpha = 1; c.clearRect(0, 0, W * Q, H * Q); if (b) c.drawImage(b, 0, 0);
    c.scale(Q, Q); c.lineJoin = c.lineCap = 'round'; d(c, fr(t)); if (f) c.drawImage(f, 0, 0, W, H);
  }, [t]);
  return <canvas ref={ref} width={W * Q} height={H * Q} style={{width: W, height: H, display: 'block'}} />;
};
/** nilai sekali sahaja (sprite, data) */
export const once = (f) => { let v; return () => (v ??= f()); };
/** sprite: lukis sekali pada kanvas w x h dengan pusat (0,0) */
export const Sp = (w, h, f) => once(() => { const c = mk(w, h); c.translate(w / 2, h / 2); f(c); return {e: c.canvas, w, h}; });
export const put = (c, s, x, y, a = 0, k = 1, ky = k) => { const o = s(); c.save(); c.translate(x, y); if (a) c.rotate(a); if (k !== 1 || ky !== 1) c.scale(k, ky); c.drawImage(o.e, -o.w / 2, -o.h / 2, o.w, o.h); c.restore(); };
/** rawak: senarai n objek {a,b,c,d,e} 0..1 */
export const rn = (n, seed = 1) => { const r = mulberry32(seed); return Array.from({length: n}, (_, i) => ({i, a: r(), b: r(), c: r(), d: r(), e: r()})); };
const hs = (x, y, s) => { const q = Math.sin(x * 127.1 + y * 311.7 + s * 74.7) * 43758.5453; return q - Math.floor(q); };
/** noise licin 0..1 */
export const ns = (x, y, s = 0) => { const i = Math.floor(x), j = Math.floor(y), u = x - i, v = y - j, a = u * u * (3 - 2 * u), b = v * v * (3 - 2 * v); return (hs(i, j, s) * (1 - a) + hs(i + 1, j, s) * a) * (1 - b) + (hs(i, j + 1, s) * (1 - a) + hs(i + 1, j + 1, s) * a) * b; };
export const fbm = (x, y, s = 0) => ns(x, y, s) * 0.53 + ns(x * 2.03, y * 2.03, s + 3) * 0.27 + ns(x * 4.1, y * 4.1, s + 7) * 0.14 + ns(x * 8.2, y * 8.2, s + 9) * 0.06;
/** profil bukit berkala dengan kala per */
export const hill = (x, s, per = W) => { const u = (x / per) * TAU; return (Math.sin(u + s) * 0.5 + Math.sin(u * 2 + s * 2.3) * 0.28 + Math.sin(u * 3 + s * 4.1) * 0.15 + Math.sin(u * 5 + s * 1.7) * 0.07); };
/** jalur bawah lengkung f(x) */
export const band = (c, f, k, y1 = H, st = 24, x0 = 0, x1 = W) => { c.beginPath(); c.moveTo(x0, y1); for (let x = x0; x <= x1 + 1; x += st) c.lineTo(x, f(x)); c.lineTo(x1, y1); c.closePath(); pt(c, k); };
export const line = (c, f, k, w = 3, x0 = 0, x1 = W, st = 16) => { c.beginPath(); for (let x = x0; x <= x1 + 1; x += st) x === x0 ? c.moveTo(x, f(x)) : c.lineTo(x, f(x)); pt(c, null, k, w); };
export const fill = (c, k) => { c.fillStyle = k; c.fillRect(0, 0, W, H); };
/** silinder: gradien melintang (v = paksi menegak) */
export const cyl = (c, x, y, w, h, k, v = true, r = 0) => R(c, x, y, w, h, v ? LG(c, x, 0, x + w, 0, [0, sh(k, -0.5)], [0.22, sh(k, 0.28)], [0.45, k], [1, sh(k, -0.6)]) : LG(c, 0, y, 0, y + h, [0, sh(k, -0.35)], [0.25, sh(k, 0.35)], [0.5, k], [1, sh(k, -0.6)]), r);
/** kepul wap naik, n zarah; pusingan integer k */
export const steam = (c, x, y, t, n = 9, hh = 260, r = 60, k = '#ffffff', a = 0.35, sp = 1, sd = 1) => { for (let i = 0; i < n; i++) { const u = fr(i / n + t * sp + sd * 0.37), q = r * (0.35 + u), X = x + Math.sin(TAU * (u * 0.8 + i * 0.37 + sd)) * r * 0.7 * u, Y = y - u * hh; C(c, X, Y, q, RG(c, X, Y, q, al(k, a * Math.sin(PI * u)), al(k, a * 0.45 * Math.sin(PI * u)), al(k, 0))); } };
/** arsiran garis dalam laluan */
export const hatch = (c, path, ang, gap, k, w, box = [0, 0, W, H]) => clip(c, path, () => { const [x, y, a, b] = box, cx = x + a / 2, cy = y + b / 2, L2 = Math.hypot(a, b) / 2; c.translate(cx, cy); c.rotate(ang); c.beginPath(); for (let q = -L2; q < L2; q += gap) { c.moveTo(-L2, q); c.lineTo(L2, q); } pt(c, null, k, w); });
/** awan kumulus lembut */
export const puff = (c, x, y, s, k, k2 = k) => { const g = LG(c, 0, y - 70 * s, 0, y + 30 * s, k, k2); [[-90, 0, 44], [-46, -28, 56], [10, -46, 66], [66, -20, 54], [108, 4, 38]].forEach(([a, b, r]) => C(c, x + a * s, y + b * s, r * s, g)); R(c, x - 128 * s, y - 4 * s, 268 * s, 46 * s, g, 23 * s); };
export const vig = (c, a = 0.4, k = '#000000') => fill(c, (() => { const g = c.createRadialGradient(W / 2, H / 2, 400, W / 2, H / 2, 1150); g.addColorStop(0, al(k, 0)); g.addColorStop(1, al(k, a)); return g; })());
/** unjuran perspektif lantai: x dunia, z jauh -> skrin */
export const floorP = (hy, cam = 400, f = 900, cx = W / 2) => (x, z, y = 0) => [cx + (x * f) / z, hy + ((cam - y) * f) / z, f / z];
/* ---- scene: tebu melalui tiga penggelek keluli bergerigi ---- */
const A = [1060, 400, 235], B1 = [858, 742, 162], C1 = [1262, 742, 162];
const wheel = (c, [x, y, r], a, n, k) => { at(c, x, y, a, 1, () => { c.beginPath(); for (let i = 0; i < n; i++) { const q = (i / n) * TAU, s = TAU / n; c.arc(0, 0, r, q, q + s * 0.5); c.arc(0, 0, r - 11, q + s * 0.62, q + s * 0.9); } c.closePath(); pt(c, sh(k, -0.45)); }); C(c, x, y, r - 9, RG(c, x - r * 0.3, y - r * 0.4, r * 1.5, sh(k, 0.55), k, sh(k, -0.65))); [0.86, 0.72, 0.58].forEach((q) => C(c, x, y, r * q, null, al('#0c151c', 0.35), 3)); C(c, x, y, r * 0.66, RG(c, x + r * 0.2, y + r * 0.3, r, sh(k, 0.3), sh(k, -0.3), sh(k, -0.7)));
  at(c, x, y, a, 1, () => { N(6, (i) => { const q = (i / 6) * TAU, X = cos(q) * r * 0.44, Y = sin(q) * r * 0.44; C(c, X, Y, r * 0.1, '#16222b'); C(c, X, Y, r * 0.072, sh(k, 0.15)); }); R(c, -r * 0.2, -r * 0.2, r * 0.4, r * 0.4, '#e9a43a', 10); C(c, 0, 0, r * 0.14, '#7d4d12'); C(c, -3, -4, r * 0.09, '#f6cf7d'); }); };
const BG = (c) => { fill(c, LG(c, 0, 0, W, H, '#dff0d4', '#a9d3b4', '#4f9488')); N(9, (i) => R(c, 40 + i * 230, -20, 120, 1120, al('#ffffff', 0.07))); glow(c, 420, 220, 620, '#ffffff', 0.5); R(c, 0, 930, W, 160, LG(c, 0, 930, 0, H, '#37515a', '#1c2d35')); P(c, [[560, 120], [690, 120], [720, 950], [560, 950]], LG(c, 560, 0, 720, 0, '#4b6a75', '#2c424d')); P(c, [[1400, 120], [1530, 120], [1530, 950], [1400, 950]], LG(c, 1400, 0, 1530, 0, '#4b6a75', '#243740')); R(c, 540, 90, 1010, 74, LG(c, 0, 90, 0, 164, '#6b8d98', '#31474f'), 14); N(8, (i) => C(c, 590 + i * 130, 127, 11, RG(c, 587 + i * 130, 123, 14, '#dbe8ec', '#31474f'))); };
const stalk = (c, x0, y0, x1, y1, w, t, per, k) => { const L0 = hypot(x1 - x0, y1 - y0), a = atan2(y1 - y0, x1 - x0); at(c, x0, y0, a, 1, () => { R(c, 0, -w / 2, L0, w, LG(c, 0, -w / 2, 0, w / 2, sh(k, 0.5), k, sh(k, -0.5)), 6); for (let q = t * per - per; q < L0; q += per) if (q > 0) { R(c, q, -w / 2 - 2, 9, w + 4, sh(k, -0.45), 4); R(c, q + 10, -w / 2, 20, w, al('#fff9c9', 0.35)); } }); };
const DROPS = rn(70, 4);
const DRAW = (c, t) => {
  const per = (A[2] * TAU) / 7;
  N(5, (i) => stalk(c, -80, 250 + i * 46, 930 - i * 4, 578 + i * 7, 50 - i * 2, fr(t * 7 + i * 0.31), per, ['#a8c94a', '#8ab53c', '#c5cf58', '#7fa838', '#b7c64c'][i]));
  // ampas pipih keluar di kanan
  const fib = (k) => { const u = k * 2.1; return u < 1 ? [lp(930, 1060, u), lp(606, 640, sin((u * PI) / 2))] : [1060 + (u - 1) * 830, 640 - sin(min(1, (u - 1) * 1.6) * PI / 2) * 40 + (u - 1) ** 2 * 210]; };
  N(11, (i) => P(c, N(40, (k) => { const q = fib(k / 39), s = ss(0.3, 1, k / 39); return [q[0], q[1] + (i - 5) * (3 + 5 * s) + 5 * s * wave(t, 4, k * 0.12 + i * 0.3)]; }), null, ['#efe3ae', '#dccb86', '#f8f0c8', '#c9b46a'][i % 4], 9, true));
  N(26, (i) => { const u = fr(i / 26 + t * 2), q = fib(0.5 + u * 0.5); L(c, q[0], q[1] - 26 + (i % 5) * 11, q[0] + 26, q[1] - 30 + (i % 5) * 12, al('#9c8540', 0.6), 4); });
  wheel(c, B1, -t * TAU * (1 + 0), 34, '#9db4bf'); wheel(c, C1, -t * TAU, 34, '#9db4bf'); wheel(c, A, t * TAU, 48, '#b3c6cf');
  // jus
  [[940, 656, -1], [1180, 656, 1]].forEach(([x, y, d], j) => { N(7, (i) => { const X = x + (i - 3) * 12 * 1; P(c, N(18, (k) => [lp(X, 1060 + (i - 3) * 9 + d * 16, pow(k / 17, 0.7)) + 4 * wave(t, 6, k * 0.09 + i * 0.2), lp(y, 985, pow(k / 17, 1.25))]), null, al(['#e6b93a', '#f6da72', '#d59b26'][i % 3], 0.88), 11 - abs(i - 3), true); }); });
  DROPS.forEach((d) => { const u = fr(d.a + t * (3 + (d.i % 3))), s = d.b > 0.5 ? 1 : -1, X = 1060 + s * (40 + d.c * 90) * (0.3 + u), Y = 660 + u * u * 330 - sin(u * PI) * 50 * d.d; E(c, X, Y, 4 + 4 * d.e, 6 + 6 * d.e, '#f4d362'); C(c, X - 2, Y - 3, 2, '#fffbe0'); });
  // palung jus
  band(c, (x) => 966 + 5 * sin(TAU * (x / 140 - 4 * t)) + 7 * sin(TAU * (x / 210 + 3 * t)), LG(c, 0, 960, 0, 1040, '#f8dc78', '#c98a1c'), 1040, 12, 700, 1420);
  P(c, [[670, 950], [700, 950], [730, 1030], [1390, 1030], [1420, 950], [1450, 950], [1410, 1062], [710, 1062]], LG(c, 0, 950, 0, 1062, '#8ea6b0', '#2d434d'));
};
export const G0801CaneRollers = () => <Scene bg={BG} d={DRAW} />;
