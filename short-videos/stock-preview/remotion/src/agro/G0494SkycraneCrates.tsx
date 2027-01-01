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
const IK = '#22252b';
const BG = (c) => { c.fillStyle = '#f5efe0'; c.fillRect(0, 0, W, H); C(c, 420, 250, 96, '#e2573c'); [[['#cfe0d4'], 420, 190, 0.006, 1], [['#a9cbb9'], 540, 150, 0.0075, 3], [['#86b59e'], 660, 90, 0.01, 5]].forEach(([[k], y, a, f, p], j) => { const g = N(97, (i) => { const x = i * 20; return [x, y - a * pow(abs(sin(x * f * 0.5 + p)), 1.5) + 12 * sin(x * f * 5 + p)]; }); P(c, [[-10, H], ...g, [W + 10, H]], k); P(c, g, null, al(IK, 0.5), 3, true); N(60, (i) => { const q = g[floor(i * 1.6)]; L(c, q[0], q[1] + 8, q[0] - 16, q[1] + 30 + (i * 13) % 50, al(IK, 0.16), 2.5); }); });
  // cerun bertingkat di kanan
  for (let j = 0; j < 9; j++) { const y = 330 + j * 86, x0 = 1540 - j * 128; P(c, [[x0, y], [W + 10, y - 26], [W + 10, H], [x0 - 60, H], [x0 - 34, y + 60]], j % 2 ? '#5f9a7c' : '#6fae8c', IK, 4); P(c, [[x0, y], [W + 10, y - 26], [W + 10, y + 2], [x0 - 12, y + 26]], '#d9c58f', IK, 3); N(floor((W - x0) / 58), (i) => { const x = x0 + 34 + i * 58, yy = y - 26 * ((x - x0) / (W - x0)) - 2; C(c, x, yy - 9, 19, '#9fd08a', IK, 3); c.beginPath(); c.arc(x - 3, yy - 8, 11, 0.5, 3.6); pt(c, null, IK, 2.5); c.beginPath(); c.arc(x + 4, yy - 12, 6, 2, 5); pt(c, null, IK, 2); }); N(20, (i) => L(c, x0 - 14 + i * ((W - x0) / 20), y + 34, x0 - 20 + i * ((W - x0) / 20), y + 48 + (i * 7) % 16, al(IK, 0.35), 2.5)); } };
const FG = (c) => grain(c, 0.25);
const DRAW = (c, t) => {
  // laluan: ambil di teres (1480,~) -> turun kiri bawah (360) -> balik kosong
  const k = t < 0.42 ? ss(0.06, 0.38, t) : 1 - ss(0.56, 0.92, t), X = lp(1330, 330, k), Y = lp(190, 380, k) - 110 * sin(PI * k) + 7 * wave(t, 6), v = (t < 0.42 ? 1 : -1) * sin(PI * k), load = t < 0.47 || t > 0.985, sw = 0.24 * v + 0.07 * sin(TAU * 4 * t) * (0.3 + abs(v)), LN2 = lp(250, 330, ss(0.8, 1, k)) ; const cx = X + sin(sw) * LN2, cy = Y + 40 + cos(sw) * LN2;
  // tapak: lori kecil di bawah kiri
  P(c, [[0, 930], [700, 960], [820, H], [0, H]], '#d9c58f', IK, 4); R(c, 130, 830, 330, 90, '#3f8f7a', 8, IK, 6); N(3, (i) => L(c, 150 + i * 104, 834, 150 + i * 104, 916, IK, 4)); P(c, [[460, 920], [460, 780], [560, 780], [600, 850], [600, 920]], '#e2573c', IK, 6); P(c, [[486, 800], [548, 800], [576, 850], [486, 850]], '#f5efe0', IK, 4); [210, 390, 540].forEach((x) => { C(c, x, 926, 36, IK); C(c, x, 926, 14, '#f5efe0'); });
  const crate = (x, y, a, s = 1) => at(c, x, y, a, s, () => { [[-52, -34], [0, -44], [50, -34], [-26, -60], [26, -58]].forEach(([p, q]) => { C(c, p, q, 29, '#9fd08a', IK, 4); c.beginPath(); c.arc(p - 3, q, 16, 0.4, 3.4); pt(c, null, IK, 3); c.beginPath(); c.arc(p + 5, q - 5, 9, 2, 5); pt(c, null, IK, 2.5); }); R(c, -84, -26, 168, 76, '#d99a4a', 4, IK, 6); [0, 1, 2].forEach((i) => L(c, -80, -4 + i * 20, 80, -4 + i * 20, IK, 3.5)); L(c, -50, -24, -50, 48, IK, 4); L(c, 50, -24, 50, 48, IK, 4); });
  ga(c, 1 - ss(0.95, 0.99, t), () => { if (!load) crate(330 - 30, 780 + 22, 0); }); if (t < 0.03 || t > 0.93) { }
  L(c, X - 30, Y + 30, cx - (load ? 60 : 0), cy - (load ? 30 : 0), IK, 3.5); L(c, X + 30, Y + 30, cx + (load ? 60 : 0), cy - (load ? 30 : 0), IK, 3.5); if (load) ga(c, t > 0.9 ? ss(0.985, 1, t) : 1, () => crate(cx, cy + 20, -sw * 0.6)); else { c.beginPath(); c.arc(cx, cy + 12, 11, -0.6, 3.6); pt(c, null, '#e2573c', 7); }
  // dron
  at(c, X, Y, -0.13 * v, 1, () => { [[-170, -18], [170, -18], [-96, -40], [96, -40]].forEach(([x, y], i) => { L(c, 0, 0, x, y + 8, IK, 13); L(c, 0, 0, x, y + 8, '#f5efe0', 5); R(c, x - 10, y - 16, 20, 30, '#e2573c', 4, IK, 4); const w = 84 * abs(cos(TAU * (t * 40 + i * 0.13))); E(c, x, y - 22, 88, 12, al('#3f8f7a', 0.25), al(IK, 0.6), 2.5); L(c, x - w, y - 22, x + w, y - 22, IK, 5); }); M(c, [[-74, 0], [-54, -38], [54, -38], [74, 0], [46, 32], [-46, 32]], '#f5efe0', IK, 6); M(c, [[-62, 4], [62, 4], [42, 27], [-42, 27]], '#e2573c', IK, 3); C(c, 0, -10, 13, '#3f8f7a', IK, 4); [-60, 60].forEach((x) => { L(c, x * 0.7, 26, x, 66, IK, 6); L(c, x - 20, 66, x + 20, 66, IK, 7); }); }); N(12, (i) => { const q = fr(4 * t + i / 12); L(c, X + (i % 4 - 1.5) * 112, Y + 50 + q * 110, X + (i % 4 - 1.5) * 112, Y + 74 + q * 120, al(IK, 0.28 * (1 - q)), 3); });
};
export const G0494SkycraneCrates = () => <Scene bg={BG} d={DRAW} fg={FG} />;
