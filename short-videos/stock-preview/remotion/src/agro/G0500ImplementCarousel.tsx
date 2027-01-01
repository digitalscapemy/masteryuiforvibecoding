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
const I = iso(1060, 560, 118);
const BG = (c) => { c.fillStyle = LG(c, 0, 0, W, H, '#dff1fb', '#b9ddf2'); c.fillRect(0, 0, W, H); const e = (r, z) => N(70, (i) => I(cos(i / 70 * TAU) * r, sin(i / 70 * TAU) * r, z)); P(c, e(3.5, -0.5).map(([x, y]) => [x, y + 26]), al('#6f9ab5', 0.35)); P(c, e(3.45, -0.5), '#8fb4cc'); P(c, e(3.45, -0.22), '#ffffff'); };
const el = (r, z, n = 64) => N(n, (i) => I(cos(i / n * TAU) * r, sin(i / n * TAU) * r, z));
const DRAW = (c, t) => {
  const st = t * 4, k = floor(st + 1e-9), f = st - k, rot = -(k + ss(0.62, 0.96, f)) * PI / 2, away = ss(0.44, 0.6, f) * (1 - ss(0.98, 1, f) * 0), back = ss(0, 0.16, f), dist = f < 0.3 ? lp(1, 0, back) : lp(0, 1, ss(0.44, 0.6, f)); // jarak traktor
  P(c, el(3.0, -0.2), '#e9f4fa'); P(c, el(3.0, -0.2), null, '#a9cbe0', 4); P(c, el(2.75, -0.2), '#cfe5f2'); N(4, (i) => { const a = rot + i * PI / 2 + PI / 4; L(c, ...I(0, 0, -0.2), ...I(cos(a) * 2.75, sin(a) * 2.75, -0.2), '#a9cbe0', 5); }); N(16, (i) => { const a = rot + i * TAU / 16, p = I(cos(a) * 2.88, sin(a) * 2.88, -0.2); C(c, p[0], p[1], 6, i % 4 ? '#8fb4cc' : '#ff7f6a'); });
  const bR = (x, y, z, w, d, h, kk, ca, sa) => { const q = (a, b, e) => { const X = x + a * w, Y = y + b * d; return I(X * ca - Y * sa, X * sa + Y * ca, z + e * h); }; const F = [[[0, 1, 0], [1, 1, 0], [1, 1, 1], [0, 1, 1], 0, 1], [[1, 0, 0], [1, 1, 0], [1, 1, 1], [1, 0, 1], 1, 0], [[0, 0, 0], [1, 0, 0], [1, 0, 1], [0, 0, 1], 0, -1], [[0, 0, 0], [0, 1, 0], [0, 1, 1], [0, 0, 1], -1, 0]]; F.forEach((g) => { const nx = g[4] * ca - g[5] * sa, ny = g[4] * sa + g[5] * ca; if (nx + ny <= 0.001) return; P(c, g.slice(0, 4).map((v) => q(...v)), sh(kk, -0.12 - 0.24 * cl(nx)), sh(kk, -0.3), 1); }); P(c, [q(0, 0, 1), q(1, 0, 1), q(1, 1, 1), q(0, 1, 1)], sh(kk, 0.16), sh(kk, -0.1), 1); };
  const tool = (i) => { const a = rot + i * PI / 2, ca = cos(a), sa = sin(a), B = (...p) => bR(...p, ca, sa), pp = (x, y, z) => I(x * ca - y * sa, x * sa + y * ca, z); const s = [cos(a), sin(a)]; P(c, [pp(1.1, -0.9, -0.19), pp(2.5, -0.9, -0.19), pp(2.5, 0.9, -0.19), pp(1.1, 0.9, -0.19)], al('#6f9ab5', 0.3));
    if (i === 0) { B(1.3, -0.85, 0.35, 0.2, 1.7, 0.16, '#ff7f6a'); N(4, (m) => { B(1.55, -0.75 + m * 0.42, -0.1, 0.5, 0.1, 0.5, '#8f9fb0'); }); B(2.2, -0.12, 0.3, 0.35, 0.24, 0.2, '#4a5a6b'); } if (i === 1) { B(1.3, -0.9, 0.25, 0.55, 1.8, 0.6, '#ffc94a'); B(1.3, -0.9, 0.85, 0.55, 1.8, 0.08, '#fff3cf'); N(5, (m) => B(1.5, -0.8 + m * 0.38, -0.15, 0.12, 0.1, 0.42, '#4a5a6b')); B(1.85, -0.12, 0.35, 0.65, 0.24, 0.18, '#4a5a6b'); } if (i === 2) { B(1.25, -0.95, -0.05, 0.85, 1.9, 0.3, '#6fc48a'); [-0.5, 0.5].forEach((m) => { const p = pp(1.68, m, 0.27); E(c, p[0], p[1], 38, 20, '#4f9f6a'); const e = TAU * 6 * t; L(c, p[0] - cos(e) * 32, p[1] - sin(e) * 16, p[0] + cos(e) * 32, p[1] + sin(e) * 16, '#ffffff', 5); }); B(2.1, -0.12, 0.2, 0.4, 0.24, 0.2, '#4a5a6b'); } if (i === 3) { B(1.3, -0.95, 0.2, 0.16, 1.9, 0.14, '#a88be0'); N(11, (m) => B(1.34, -0.92 + m * 0.18, -0.16, 0.07, 0.05, 0.38, '#7f63c4')); B(1.46, -0.12, 0.2, 1.05, 0.24, 0.16, '#4a5a6b'); } };
  const ordr = [0, 1, 2, 3].sort((p, q) => { const d = (i) => cos(rot + i * PI / 2) + sin(rot + i * PI / 2); return d(p) - d(q); });
  // traktor datang dari kanan bawah (+x), bersambung pada tool di a=0
  ordr.forEach(tool); P(c, el(0.7, -0.19, 40), '#ffffff'); P(c, el(0.7, -0.1, 40), '#ff7f6a'); P(c, el(0.42, 0.0, 40), '#ffffff');
  const X0 = 2.55 + dist * 1.9; const w3 = (x, y, r) => { const p = I(x, y, r - 0.22); E(c, p[0], p[1], r * 92, r * 106, '#3a4655'); E(c, p[0] - 5, p[1] + 2, r * 50, r * 58, '#ffffff'); N(5, (i) => { const a = dist * 8 + i * 1.257; C(c, p[0] - 5 + cos(a) * r * 30, p[1] + 2 + sin(a) * r * 35, 4, '#3a4655'); }); }; const sdw = [I(X0 + 0.1, -0.8, -0.24), I(X0 + 2.2, -0.8, -0.24), I(X0 + 2.2, 0.95, -0.24), I(X0 + 0.1, 0.95, -0.24)]; P(c, sdw, al('#4a7a99', 0.3)); box(c, I, X0 - 0.05, -0.14, 0.15, 0.4, 0.28, 0.2, '#3a4655'); box(c, I, X0 + 0.2, -0.62, 0.1, 1.9, 1.24, 0.62, '#ff7f6a'); box(c, I, X0 + 0.3, -0.52, 0.72, 0.85, 1.04, 0.3, '#ffffff'); box(c, I, X0 + 1.3, -0.5, 0.72, 0.65, 1.0, 0.16, '#ff9a86'); const ey = I(X0 + 2.1, 0.3, 0.5), ey2 = I(X0 + 2.1, -0.3, 0.5), bl = pulse(f, 0.35, 0.03); [ey, ey2].forEach((p) => { E(c, p[0], p[1], 11, 15 * (1 - bl) + 1, '#ffffff'); E(c, p[0] + 1, p[1] + 1, 5, 7 * (1 - bl) + 1, '#3a4655'); }); w3(X0 + 0.6, 0.72, 0.46); w3(X0 + 1.65, 0.72, 0.36); const an = I(X0 + 0.6, 0, 1.02); L(c, an[0], an[1], an[0], an[1] - 50, '#3a4655', 6); C(c, an[0], an[1] - 54, 10, f > 0.16 && f < 0.44 ? '#5fe08a' : '#ffc94a');
  if (f > 0.15 && f < 0.44) { const p = I(2.5, 0, 0.35), k2 = (f - 0.15) / 0.12; N(8, (i) => { const a = i * 0.785; if (k2 < 1) L(c, p[0] + cos(a) * (26 + 40 * k2), p[1] + sin(a) * (20 + 30 * k2), p[0] + cos(a) * (40 + 46 * k2), p[1] + sin(a) * (30 + 34 * k2), al('#5fe08a', 1 - k2), 6); }); }
};
export const G0500ImplementCarousel = () => <Scene bg={BG} d={DRAW} />;
