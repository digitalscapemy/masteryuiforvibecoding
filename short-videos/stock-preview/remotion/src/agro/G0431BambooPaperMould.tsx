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
const BG = (c) => { c.fillStyle = '#efe5cf'; c.fillRect(0, 0, W, H); const r = mulberry32(12); N(420, () => { const x = r() * W, y = r() * H, a = r() * 6, l = 20 + r() * 70; M(c, [[x, y], [x + cos(a) * l * 0.5 + 8, y + sin(a) * l * 0.5], [x + cos(a + 0.5) * l, y + sin(a + 0.5) * l]], null, al(r() > 0.4 ? '#cdb98d' : '#ffffff', 0.4), 1 + r() * 1.4, true); });
  const torn = (x0, x1, y, k, s) => { const p = []; for (let x = x0; x <= x1; x += 18) p.push([x, y + (r() - 0.5) * 16]); shadow(c, 'rgba(40,40,60,0.35)', 14, 0, -5, () => P(c, [...p.map(([x, y]) => [x, y - 7]), [x1, H + 10], [x0, H + 10]], '#fbf5e6')); P(c, [...p, [x1, H + 10], [x0, H + 10]], k); }; torn(-20, W + 20, 560, '#a9b8c4'); torn(-20, W + 20, 640, '#5f7d9c'); N(22, (i) => { const x = 40 + i * 90 + r() * 30, h = 200 + r() * 260; if (x > 420 && x < 1500) return; R(c, x, 560 - h, 24, h + 80, al('#6f8f7c', 0.5), 4); N(6, (j) => L(c, x - 2, 560 - h + j * 72, x + 26, 560 - h + j * 72, al('#3d5a4a', 0.5), 4)); }); };
const FB = (() => { const r = mulberry32(5); return N(110, () => [r(), r(), r(), r(), r()]); })();
const DRAW = (c, t) => {
  t = fr(t + 0.3); const up = win(t, 0.08, 0.36, 0.72, 0.98), y = lp(790, 380, up), tilt = 0.07 * sin(TAU * t * 2) * up, X = 960, wy = 742;
  // kolam dalam
  P(c, [[400, 720], [1520, 720], [1440, 770], [480, 770]], '#dfe9e4'); 
  const mould = () => at(c, X, y, tilt, 1, () => { const w = 430, d = 74; const top = (u, v) => [lp(-w, w, u) + (0.5 - v) * 0 + lp(50, 0, v) * (1 - 2 * u), lp(-d, d, v)]; P(c, [top(-0.03, -0.1), top(1.03, -0.1), top(1.03, 1.1), top(-0.03, 1.1)], '#8a5f38'); P(c, [[top(-0.03, 1.1)[0], top(0, 1.1)[1]], [top(1.03, 1.1)[0], top(0, 1.1)[1]], [top(1.03, 1.1)[0], top(0, 1.1)[1] + 26], [top(-0.03, 1.1)[0], top(0, 1.1)[1] + 26]], '#65411f'); P(c, [top(0, 0), top(1, 0), top(1, 1), top(0, 1)], '#d9c28c'); N(38, (i) => L(c, ...top((i + 0.5) / 38, 0), ...top((i + 0.5) / 38, 1), '#a98a52', 2.5)); N(8, (i) => L(c, ...top(0, (i + 0.5) / 8), ...top(1, (i + 0.5) / 8), al('#a98a52', 0.7), 2));
    ga(c, ss(0.05, 0.4, up), () => { const p = [...N(14, (i) => top(0.025 + 0.95 * (i / 13), 0.05 + 0.02 * sin(i * 5))), ...N(14, (i) => top(0.975 - 0.95 * (i / 13), 0.95 + 0.02 * sin(i * 4)))]; P(c, p, al('#fffaf0', 0.94)); FB.slice(0, 60).forEach(([a, b, e, s]) => { const q = top(0.05 + a * 0.9, 0.1 + b * 0.8); L(c, q[0], q[1], q[0] + cos(e * 6) * 26, q[1] + sin(e * 6) * 8, al('#c9b98f', 0.7), 1.8); }); P(c, [top(0.1, 0.1), top(0.35, 0.1), top(0.2, 0.9), top(0.05, 0.9)], al('#ffffff', 0.45 * (0.5 + 0.5 * wave(t, 2)))); });
    [[-1, 0], [1, 0]].forEach(([s]) => R(c, s * (w + 16) - 14, -52, 28, 104, '#a9764a', 8)); });
  if (up < 0.3) { mould(); } 
  // air hadapan
  const ly = (x) => wy + 7 * sin(x / 70 + TAU * 2 * t) + 4 * sin(x / 33 - TAU * 3 * t); P(c, [...N(53, (i) => [440 + i * 20, ly(440 + i * 20)]), [1470, 800], [450, 800]], al('#dfe9e4', 0.93)); N(5, (i) => { const k = fr(t * 2 + i / 5); E(c, X, 752, 500 * k, 24 * k, null, al('#7f9fb4', (1 - k) * 0.6), 4); });
  FB.forEach(([a, b, d, e, f], i) => { const k = TAU * (t * (i % 2 ? 1 : -1) + a), x = X + cos(k) * (120 + 380 * b), yy = 756 + sin(k) * (5 + 16 * b); M(c, [[x, yy], [x + 16, yy - 4], [x + 30 + d * 20, yy + 3]], null, al(i % 3 ? '#b7a678' : '#ffffff', 0.9), 2.5, true); });
  if (up >= 0.3) { mould(); } const dr = ss(0.3, 0.6, up); N(26, (i) => { const k = fr(t * 4 + i * 0.37), x = X - 420 + i * 33.6, y0 = y + 108 + tilt * (x - X), yy = lp(y0, wy, k * k); if (yy > y0) ga(c, dr * (0.35 + 0.65 * fr(i * 0.618)), () => { E(c, x, yy, 4.5, 10, '#8fb4cc'); }); });
  // tong kayu
  P(c, [[392, 776], [1528, 776], [1490, 1010], [430, 1010]], '#2f4a6d'); N(17, (i) => { const u = i / 17; P(c, [[lp(392, 1528, u), 776], [lp(392, 1528, u + 1 / 17) - 4, 776], [lp(430, 1490, u + 1 / 17) - 4, 1010], [lp(430, 1490, u), 1010]], i % 2 ? '#3a5a82' : '#456a96'); }); R(c, 380, 764, 1160, 24, '#fbf5e6', 4); R(c, 414, 850, 1092, 20, '#1f3350', 4); R(c, 428, 950, 1064, 18, '#1f3350', 4);
};
export const G0431BambooPaperMould = () => <Scene bg={BG} d={DRAW} />;
