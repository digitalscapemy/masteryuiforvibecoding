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
const BG = (c) => { c.fillStyle = LG(c, 0, 0, W, H, '#dcebb0', '#9cc46e', '#4f8a4c'); c.fillRect(0, 0, W, H); const r = mulberry32(9); N(90, () => { const x = r() * W, y = r() * H, s = 40 + r() * 150, k = ['#f4ffc9', '#7fb35a', '#3f7a44', '#c9e68a', '#ffffff'][floor(r() * 5)]; C(c, x, y, s, RG(c, x, y, s, al(k, 0.2), al(k, 0.18), [0.9, al(k, 0.14)], al(k, 0))); }); };
const flower = (c, x, y, s, a, jit, f) => at(c, x, y, a, s, () => { N(5, (i) => { const q = (i / 5) * TAU + 0.3; leaf(c, 0, 0, q, 150, 17, '#6a9a3e', '#a9cf6a'); }); N(6, (i) => { const q = (i / 6) * TAU + jit * 0.02 * sin(i * 3), k = i % 2 ? '#ffd92e' : '#ffe65c'; at(c, 0, 0, q, 1, () => { M(c, [[0, -20], [60, -40], [130, -26], [188, 4 + jit * 3], [132, 32], [62, 40], [0, 20]], LG(c, 0, 0, 190, 0, '#f2a90f', k, sh(k, 0.35))); N(4, (m) => L(c, 20, -10 + m * 6, 150, -14 + m * 10, al('#c98a0a', 0.35), 2.5)); }); }); P(c, [[-34, -18], [40, -40], [120 + jit * 2, -12], [124 + jit * 2, 14], [40, 44], [-34, 22]], null); N(6, (i) => { const u = (i - 2.5) / 2.5; M(c, [[-10, u * 22], [44, u * 40], [110, u * 15 + jit * 2], [132, u * 5 + jit * 3], [40, u * 24]], i % 2 ? '#f0a51c' : '#ffc23a', '#c97e0a', 2.5); }); L(c, 120, jit * 2, 152, jit * 3, '#9ac04a', 8); C(c, 154, jit * 3, 8, '#b9dc6a'); C(c, 0, 0, 16, '#e79a12'); });
const PN = (() => { const r = mulberry32(6); return N(260, () => [r(), r(), r(), r()]); })();
const DRAW = (c, t) => {
  t = fr(t + 0.3); const on = win(t, 0.16, 0.24, 0.66, 0.76), jit = on * sin(TAU * 60 * t) * 3, X = 1240, Y = 420;
  // tangkai
  const st = [[1960, 40], [1700, 130], [1500, 250], [X, Y - 110 + jit]]; M(c, st, null, '#4f7f38', 26, true); M(c, st.map(([x, y]) => [x - 4, y - 6]), null, '#9fcf6a', 8, true); const r = mulberry32(3); N(70, () => { const u = r() * 2.99, i = floor(u), f = u - i, x = lp(st[i][0], st[i + 1][0], f), y = lp(st[i][1], st[i + 1][1], f); L(c, x, y + 10, x + (r() - 0.5) * 20, y + 24 + r() * 12, al('#dff0b0', 0.7), 1.6); });
  leaf(c, 1700, 130, 2.3, 430, 90, '#3f8040', '#8fc46a', -40); leaf(c, 1800, 90, 0.9, 380, 80, '#4f9648', '#a5d67a', 30);
  M(c, [[1500, 250], [1560, 380], [1600, 480]], null, '#5f9340', 15, true); ga(c, 1, () => flower(c, 1606, 500 + jit * 0.4, 0.62, 1.2, jit * 0.5)); M(c, [[1420, 300], [1400, 200], [1330, 150]], null, '#5f9340', 13, true); M(c, [[1330, 150], [1290, 170], [1280, 220], [1310, 236], [1350, 190]], '#7fae4a', '#4f7f38', 3);
  flower(c, X + jit, Y + jit * 0.7, 1.12, 1.95, jit);
  // debunga
  PN.forEach(([p0, p1, p2, p3], i) => { const k = fr(t * 2 + p0), o = win(fr(t - k * 0.35 + 0.02), 0.16, 0.24, 0.66, 0.76), a = 1.95 + (p1 - 0.5) * 1.7, d = k * (120 + 380 * p2), x = X + cos(1.95) * 160 + cos(a) * d + 24 * sin(k * 8 + i), y = Y + sin(1.95) * 165 + sin(a) * d * 0.6 + 260 * k * k, s = 2.5 + 4 * p3; C(c, x, y, s, al('#ffe98a', o * (1 - k))); if (i % 8 === 0) glow(c, x, y, 26, '#fff0a8', 0.5 * o * (1 - k)); });
  // tongkat robot
  const px = lp(420, 0, on), TX = X - 62 - lp(150, 0, ss(0.1, 0.22, t) * (1 - ss(0.72, 0.84, t))) + jit * 1.2, TY = Y + 128; at(c, TX, TY, -0.2, 1, () => { N(3, (i) => { [-1, 1].forEach((s) => { c.beginPath(); c.arc(-24, 0, 62 + i * 26 + 8 * fr(t * 20), s > 0 ? -0.5 : PI - 0.5, s > 0 ? 0.5 : PI + 0.5); if (s > 0) pt(c, null, al('#ffffff', on * (0.75 - i * 0.2)), 5); }); }); R(c, -330, -11, 330, 22, LG(c, 0, -11, 0, 11, '#ffffff', '#c3ced4', '#7d8d96'), 11); R(c, -26, -17, 36, 34, '#ff8a5a', 15); R(c, -22, -12, 26, 8, al('#fff', 0.6), 4); R(c, -640, -44, 330, 88, LG(c, 0, -44, 0, 44, '#ffffff', '#dfe7ea', '#8b9aa3'), 30); R(c, -560, -24, 150, 20, '#2f444d', 10); N(5, (i) => R(c, -548 + i * 27, -19, 18, 10, al('#7ff0c0', 0.25 + 0.75 * on * (fr(t * 10) * 5 > i ? 1 : 0.2)), 4)); C(c, -350, 0, 17, '#2f444d'); C(c, -350, 0, 7, on > 0.5 ? '#7ff0c0' : '#ffb07a'); R(c, -900, -62, 290, 124, LG(c, 0, -62, 0, 62, '#8b9aa3', '#5f707a', '#39464e'), 34); });
};
export const G0464VibroPollinator = () => <Scene bg={BG} d={DRAW} />;
