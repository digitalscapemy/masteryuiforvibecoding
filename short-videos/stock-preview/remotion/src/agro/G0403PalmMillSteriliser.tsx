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
const I = iso(800, 470, 80);
const ring = (x, y, z, r, n = 40) => N(n, (i) => I(x, y + cos((i / n) * TAU) * r, z + sin((i / n) * TAU) * r));
const BG = (c) => {
  c.fillStyle = LG(c, 0, 0, W, H, '#f5ead2', '#ecd9b6'); c.fillRect(0, 0, W, H);
  P(c, [I(-4.5, -1.5), I(8.6, -1.5), I(8.6, 4.4), I(-4.5, 4.4)], '#d9c6a3'); P(c, [I(-4.5, 4.4), I(8.6, 4.4), I(8.6, 4.4, -0.35), I(-4.5, 4.4, -0.35)], '#b39c76'); P(c, [I(8.6, -1.5), I(8.6, 4.4), I(8.6, 4.4, -0.35), I(8.6, -1.5, -0.35)], '#94805f');
  for (let i = -4; i < 9; i++) L(c, ...I(i, -1.5), ...I(i, 4.4), al('#a58d66', 0.35), 2);
  N(44, (i) => box(c, I, -4.3 + i * 0.29, 0.75, 0, 0.13, 1.5, 0.05, '#7a5a42'));
  [0.95, 1.95].forEach((y) => box(c, I, -4.4, y, 0.05, 13, 0.08, 0.07, '#78828a'));
  [[-3.4, 0], [-1, 0], [1.4, 0]].forEach(([x]) => box(c, I, x, 0.5, 0, 0.4, 2, 0.75, '#8e9aa2'));
  // paip belakang
  [-2.6, -0.4, 1.6].forEach((x) => { box(c, I, x, -1.1, 0, 0.3, 0.3, 4.1, '#c8563a'); });
  box(c, I, -3.6, -1.1, 4.1, 6.4, 0.3, 0.3, '#d9674a');
};
const cage = (c, x, t) => {
  const x0 = max(x, 2.6), w = x + 1.7 - x0; if (w <= 0.02) return;
  box(c, I, x0, 0.72, 0.42, w, 1.5, 0.14, '#4c5a66');
  [0.3, 1.25].forEach((u) => { if (x + u > 2.75) { const q = I(x + u, 2.28, 0.33); at(c, q[0], q[1], 0, 1, () => { E(c, 0, 0, 19, 24, '#2f3942'); E(c, 0, 0, 9, 12, '#aab6bf'); const a = (x + u) * 3.1; L(c, 0, 0, cos(a) * 15, sin(a) * 20, '#e4ecf0', 4); }); } });
  const r = mulberry32(7); N(34, () => { const a = x + 0.12 + r() * 1.46, b = 0.85 + r() * 1.2, z = 1.55 + r() * 0.3; if (a > x0 + 0.05) { const q = I(a, b, z); ball(c, q[0], q[1], 17 + r() * 8, ['#d9441f', '#f0731f', '#8c2415', '#b8321b'][floor(r() * 4)]); } else { r(); r(); } });
  box2(c, x0, w);
};
const box2 = (c, x0, w) => { const k = '#3e8e8a'; P(c, [I(x0, 2.22, 0.56), I(x0 + w, 2.22, 0.56), I(x0 + w, 2.22, 1.6), I(x0, 2.22, 1.6)], k); P(c, [I(x0 + w, 0.72, 0.56), I(x0 + w, 2.22, 0.56), I(x0 + w, 2.22, 1.6), I(x0 + w, 0.72, 1.6)], sh(k, -0.28)); N(6, (i) => { const u = i / 5; if (w > 1.6) L(c, ...I(x0 + 0.06 + u * (w - 0.12), 2.22, 0.6), ...I(x0 + 0.06 + u * (w - 0.12), 2.22, 1.56), al('#123f40', 0.5), 5); L(c, ...I(x0 + w, 0.8 + u * 1.34, 0.6), ...I(x0 + w, 0.8 + u * 1.34, 1.56), al('#0a2b2c', 0.5), 5); }); L(c, ...I(x0, 2.22, 1.6), ...I(x0 + w, 2.22, 1.6), '#8fd0c8', 6); L(c, ...I(x0 + w, 0.72, 1.6), ...I(x0 + w, 2.22, 1.6), '#6fb5ae', 6); };
const DRAW = (c, t) => {
  const yc = 1.47, zc = 1.95, r = 1.5, m = ring(2.6, yc, zc, r), m0 = ring(-4, yc, zc, r);
  P(c, m, '#241d1c'); const g = I(2.3, yc, zc); glow(c, g[0], g[1], 150, '#ff9a4a', 0.55 + 0.1 * wave(t, 2));
  // badan silinder
  const hull = (x0, x1, rr, f) => { const A = ring(x0, yc, zc, rr, 72), B = ring(x1, yc, zc, rr, 72); let a = 0, b = 0, ma = -1e9, mi = 1e9; const nx = 0.5, ny = -0.866; A.forEach((p, i) => { const d = p[0] * nx - p[1] * ny * -1 * -1; const e = p[0] * 0.5 + p[1] * -0.866; if (e > ma) { ma = e; a = i; } if (e < mi) { mi = e; b = i; } }); const arc = []; for (let i = a; ; i = (i + 1) % 72) { arc.push(i); if (i === b) break; } const arc2 = []; for (let i = a; ; i = (i + 71) % 72) { arc2.push(i); if (i === b) break; } return [[...arc.map((i) => B[i]), ...arc.slice().reverse().map((i) => A[i])], [...arc2.map((i) => B[i]), ...arc2.slice().reverse().map((i) => A[i])]]; };
  const body = (x0, x1, rr, col) => { const top = I(x0, yc, zc), n = 20; for (let j = 0; j < 36; j++) { const a0 = (j / 36) * TAU, a1 = ((j + 1.12) / 36) * TAU, am = (a0 + a1) / 2; if (cos(am) + sin(am) * 0.9 < -0.55) continue; const q = (x, a) => I(x, yc + cos(a) * rr, zc + sin(a) * rr), lit = sin(am) * 0.55 + cos(am) * 0.12; P(c, [q(x0, a0), q(x1, a0), q(x1, a1), q(x0, a1)], sh(col, lit > 0 ? lit * 0.62 : lit * 0.75)); } };
  body(-4, 2.6, r, '#b9c6cc'); [-3.9, -2.3, -0.6, 1.1, 2.25].forEach((x) => body(x, x + 0.3, r + 0.07, '#e0573a'));
  P(c, m, null, '#7c8a92', 9); P(c, m, null, '#f1f5f6', 3);
  // pintu bulat terbuka
  const dq = (a, k = 1) => I(2.6 + 1.55 * (0.25 + 0.0) * 0 + (1 - cos(a)) * 0 + 0.1, 0, 0);
  N(7, (i) => i).map((i) => -2.4 + i * 2.25 + 2.25 * t).filter((x) => x > 0.8 && x < 7).forEach((x) => cage(c, x, t));
  // wap
  N(26, (i) => { const k = fr(t + i / 26 + 0), b = i % 3, q = I([-2.6, -0.4, 1.6][b] + 0.15, -0.95, 4.5), s = sin(PI * k); C(c, q[0] + k * 130 + sin(k * 7 + i * 2) * 26, q[1] - k * 260, 20 + k * 72, al('#ffffff', 0.5 * s)); });
  N(16, (i) => { const k = fr(2 * t + i / 16), q = I(2.9, yc, zc + 1.2), s = sin(PI * k); C(c, q[0] + 30 + k * 150 + sin(i * 9) * 40, q[1] - 30 - k * 170 + cos(i * 5) * 30, 18 + k * 60, al('#fff6ea', 0.4 * s)); });
};
export const G0403PalmMillSteriliser = () => <Scene bg={BG} d={DRAW} />;
