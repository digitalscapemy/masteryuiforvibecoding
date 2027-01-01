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
const CB = '#1f4fa8', LM = '#f7cf3f', WT = '#fbfaf3', TE = '#3f8f7f';
const BG = (c) => { c.fillStyle = LG(c, 0, 0, 0, 560, '#8fd0ea', '#d9f0f2', '#fdf3d4'); c.fillRect(0, 0, W, H); C(c, 1560, 220, 100, '#fff6d0'); C(c, 1560, 220, 76, LM); P(c, [[0, 520], [220, 330], [430, 450], [700, 250], [980, 470], [1240, 340], [1500, 480], [1740, 360], [W, 460], [W, 640], [0, 640]], CB); P(c, [[700, 250], [780, 330], [720, 380], [840, 470], [980, 470]], '#3f6fc4'); P(c, [[220, 330], [290, 390], [240, 430], [330, 480], [430, 450]], '#3f6fc4'); P(c, [[1240, 340], [1310, 400], [1270, 440], [1370, 490], [1500, 480]], '#3f6fc4'); P(c, [[670, 278], [700, 250], [736, 286], [712, 300], [694, 288]], WT); P(c, [[0, 600], [480, 550], [1000, 600], [1500, 552], [W, 596], [W, H], [0, H]], '#9fcf7a'); for (let j = 0; j < 6; j++) { const y = 620 + j * j * 14; P(c, [[0, y], [W, y - 14], [W, y + 12 + j * 5], [0, y + 24 + j * 5]], j % 2 ? '#b9dc86' : '#86bd6a'); } [[330, 596, 0.5], [440, 590, 0.4], [1380, 580, 0.5], [1480, 586, 0.42]].forEach(([x, y, s]) => { R(c, x, y - 70 * s, 130 * s, 80 * s, WT); P(c, [[x - 10 * s, y - 68 * s], [x + 65 * s, y - 112 * s], [x + 140 * s, y - 68 * s]], '#e2703f'); R(c, x + 50 * s, y - 36 * s, 28 * s, 46 * s, CB); }); };
const FG = (c) => grain(c, 0.2);
const tree = (c, x, y, s, t, p) => { R(c, x - 6 * s, y - 50 * s, 12 * s, 52 * s, '#8a5a34'); E(c, x + 10 * s, y + 3, 60 * s, 9 * s, al('#2f5f3a', 0.3)); const w = 4 * s * wave(t, 2, p); [[0, -96, 56], [-38, -74, 38], [40, -74, 40]].forEach(([a, b, r], i) => C(c, x + a * s + w, y + b * s, r * s, i ? '#3f8f5a' : TE)); C(c, x - 16 * s + w, y - 112 * s, 24 * s, '#6fb87a'); N(7, (i) => E(c, x + w + cos(i * 2.4) * (16 + i * 5) * s, y - 86 * s + sin(i * 2.4) * (12 + i * 4) * s, 8 * s, 10 * s, LM)); };
const mill = (c, x, y, s, t, p, n) => { const hy = y - 400 * s; [-1, 1].forEach((q) => { L(c, x + q * 8 * s, hy, x + q * 86 * s, y, '#6f7a84', 11 * s); L(c, x + q * 4 * s, hy, x + q * 40 * s, y, '#9aa6ae', 7 * s); }); N(4, (i) => { const u = 0.28 + i * 0.2; L(c, x - 78 * u * s, hy + 400 * u * s, x + 78 * u * s, hy + 400 * u * s, '#6f7a84', 6 * s); L(c, x - 78 * u * s, hy + 400 * u * s, x + 78 * min(1, u + 0.2) * s, hy + 400 * min(1, u + 0.2) * s, '#9aa6ae', 4 * s); }); R(c, x - 52 * s, y - 70 * s, 104 * s, 74 * s, WT, 6 * s); R(c, x - 62 * s, y - 80 * s, 124 * s, 16 * s, CB, 5 * s); R(c, x + 50 * s, y - 40 * s, 54 * s, 12 * s, '#6f7a84', 4 * s); N(4, (i) => { const k = fr(3 * t + i / 4 + p); E(c, x + 104 * s + 10 * k * s, y - 32 * s + k * k * 52 * s, 5 * s, 9 * s, '#5fb4e0'); }); E(c, x + 116 * s, y + 26 * s, 74 * s, 13 * s, '#5fb4e0'); E(c, x + 116 * s, y + 26 * s, 74 * s * fr(3 * t + p), 13 * s * fr(3 * t + p), null, al('#fff', 1 - fr(3 * t + p)), 3 * s);
  P(c, [[x + 20 * s, hy - 8 * s], [x + 150 * s, hy - 40 * s], [x + 150 * s, hy + 36 * s], [x + 20 * s, hy + 8 * s]], CB); R(c, x + 110 * s, hy - 32 * s, 12 * s, 62 * s, LM); at(c, x, hy, TAU * n * t + p * 9, s, () => { N(8, (i) => at(c, 0, 0, i * 0.7854, 1, () => { P(c, [[28, -3], [212, -5], [214, 6], [150, 74], [60, 54]], WT); P(c, [[28, 0], [214, 4], [150, 74]], '#dfe6e6'); L(c, 0, 0, 226, 0, '#6a4a34', 7); })); c.beginPath(); N(9, (i) => c[i ? 'lineTo' : 'moveTo'](cos(i * 0.7854) * 224, sin(i * 0.7854) * 224)); pt(c, null, '#6a4a34', 3); N(8, (i) => L(c, cos(i * 0.7854) * 224, sin(i * 0.7854) * 224, 0, 0, '#6a4a34', 2)); C(c, 0, 0, 22, '#e2703f'); C(c, 0, 0, 9, WT); }); };
const DRAW = (c, t) => {
  N(3, (i) => { const X = fr(i / 3 + t) * 2400 - 300, y = 120 + i * 60; R(c, X - 110, y, 240, 34, WT, 17); R(c, X - 50, y - 26, 130, 40, WT, 20); });
  [[610, 640, 0.34, 0.1, 2], [820, 632, 0.3, 0.5, -2], [1030, 640, 0.36, 0.8, 2], [1250, 634, 0.3, 0.3, -2], [1660, 650, 0.4, 0.6, 2]].forEach(([x, y, s, p, n]) => mill(c, x, y, s, t, p, n)); N(11, (i) => tree(c, 60 + i * 180, 720, 0.55, t, i * 0.13)); mill(c, 1330, 850, 0.82, t, 0.2, 1); N(7, (i) => tree(c, 130 + i * 290, 880, 0.95, t, i * 0.17 + 0.3)); mill(c, 430, 1010, 1.42, t, 0, 1); N(5, (i) => tree(c, 760 + i * 300, 1100, 1.5, t, i * 0.21));
};
export const G0520CretanSailWindmills = () => <Scene bg={BG} d={DRAW} fg={FG} />;
