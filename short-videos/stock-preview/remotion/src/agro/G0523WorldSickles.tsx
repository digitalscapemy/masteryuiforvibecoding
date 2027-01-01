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
const BG = (c) => { c.fillStyle = RG(c, 960, 540, 1150, '#6a1c22', '#45101a', '#240810'); c.fillRect(0, 0, W, H); for (let j = 0; j < 91; j++) for (let i = 0; i < 161; i++) if ((i + j) % 2) { c.fillStyle = al('#ffffff', 0.016); c.fillRect(i * 12, j * 12, 12, 12); } [490, 506].forEach((r, i) => C(c, 960, 540, r, null, '#d9a84a', i ? 2.5 : 7)); N(72, (i) => at(c, 960, 540, i * TAU / 72, 1, () => { M(c, [[522, 0], [548, -8], [580, 0], [548, 8]], i % 3 ? '#b98a34' : '#f0c870'); })); N(4, (i) => at(c, i % 2 ? 1740 : 180, i < 2 ? 160 : 920, (i % 2 ? PI : 0) + (i < 2 ? 0.6 : -0.6), 1, () => { N(3, (q) => { M(c, [[-90, 0], [0, (q - 1) * 22], [90, (q - 1) * 60]], null, '#b98a34', 4, true); N(7, (m) => { const u = m / 7; [-1, 1].forEach((s) => at(c, 20 + u * 80, (q - 1) * (22 + 44 * u), (q - 1) * 0.3 + s * 0.5, 1, () => M(c, [[0, 0], [11, -6], [26, 0], [11, 6]], '#d9a84a'))); }); }); })); };
// bilah: [lengkung, jejari, lebar, bergerigi, warna pemegang, lurus]
const SK = [[1.25, 118, 34, 0, '#8a5a34', 60], [0.75, 190, 26, 1, '#3f6f5a', 40], [1.7, 92, 30, 0, '#c9a25c', 30], [0.5, 260, 40, 0, '#7a2f26', 30], [1.1, 140, 22, 1, '#a8703c', 90], [0.95, 160, 46, 0, '#2f4f6f', 20]];
const sick = (c, [cv, r, w, tt, hk, st], gl2) => { // pangkal di (150,0) memanjang keluar
  R(c, 96, -15, 128, 30, LG(c, 0, -15, 0, 15, sh(hk, 0.4), hk, sh(hk, -0.45)), 13); R(c, 214, -17, 26, 34, LG(c, 0, -17, 0, 17, '#ffe6a8', '#c98f34', '#7a5418'), 5); [112, 124].forEach((x) => R(c, x, -16, 5, 32, al('#f0c870', 0.8), 2)); const x0 = 238 + st, out = [], inn = [], n = 26; for (let i = 0; i <= n; i++) { const u = i / n, a = -PI / 2 + u * cv * 1.9, ww = w * pow(1 - u, 0.6) * (0.75 + 0.6 * sin(PI * min(1, u * 1.3))); out.push([x0 + cos(a) * r, r - 6 + sin(a) * r]); inn.push([x0 + cos(a) * (r - ww), r - 6 + sin(a) * (r - ww)]); } const p = [[236, -9], ...out, ...inn.reverse(), [236, 9]]; P(c, p, LG(c, x0 - 40, -20, x0 + r, r, '#f4f7f8', '#a9b6bd', '#e9eff1', '#6f7f88'), '#3a1016', 2.5); P(c, out, null, al('#ffffff', 0.85), 3, true); if (tt) inn.forEach(([x, y], i) => { if (i % 1 === 0 && i > 2 && i < n - 1) L(c, x, y, x + 5, y + 2, '#3f4c54', 3); }); const g = out[floor(cl(gl2) * n)]; if (gl2 > 0 && gl2 < 1) { glow(c, g[0], g[1], 42, '#ffffff', 0.9); L(c, g[0] - 24, g[1], g[0] + 24, g[1], al('#fff', 0.8), 2.5); L(c, g[0], g[1] - 24, g[0], g[1] + 24, al('#fff', 0.8), 2.5); } };
const DRAW = (c, t) => {
  const op = 0.5 - 0.5 * cos(TAU * t), o = 0.25 + 0.75 * op * op * (3 - 2 * op), rot = TAU / 2 * t; N(12, (i) => { const a = rot * 1 + (i / 12) * TAU, k = SK[i % 6]; c.save(); c.translate(960 + 12, 540 + 16); c.rotate(a); c.scale(0.94 * (0.72 + 0.28 * o), 0.94 * (0.72 + 0.28 * o)); c.restore(); at(c, 960, 540, a, 0.7 + 0.3 * o, () => at(c, 0, 0, (1 - o) * 0.9, 1, () => { c.save(); c.translate(8, 10); ga(c, 0.28, () => { R(c, 96, -15, 140, 30, '#120408', 13); }); c.restore(); sick(c, k, fr(2 * t - i / 12) * 2.2 - 0.3); })); });
  const g = -rot * 2; C(c, 960, 540, 104, RG(c, 930, 505, 190, '#ffe9ae', '#d9a24a', '#7a5218'), '#3a1016', 4); C(c, 960, 540, 84, null, '#7a5218', 4); N(16, (i) => at(c, 960, 540, g + i * TAU / 16, 1, () => { M(c, [[30, 0], [50, -9], [76, 0], [50, 9]], i % 2 ? '#a8742a' : '#fff0c4', '#7a5218', 2); })); C(c, 960, 540, 25, '#6a1c22', '#ffe9ae', 5);
};
export const G0523WorldSickles = () => <Scene bg={BG} d={DRAW} />;
