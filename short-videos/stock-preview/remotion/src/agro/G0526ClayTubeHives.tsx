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
const RX2 = 118, NXX = 9, NYY = 6, PX2 = (i, j) => [i * 240 + (j % 2) * 120 - 10, j * 208 + 20];
const BG = (c) => { c.fillStyle = LG(c, 0, 0, W, H, '#c98a52', '#a8683a'); c.fillRect(0, 0, W, H); const r = mulberry32(7); N(2600, () => E(c, r() * W, r() * H, 2 + r() * 10, 1 + r() * 4, al(r() > 0.5 ? '#e9b67e' : '#6a3c1e', 0.22), null, 0, r())); for (let j = 0; j < NYY; j++) for (let i = -1; i < NXX; i++) { const [x, y] = PX2(i, j), q = mulberry32((i + 2) * 31 + j), k = ['#d99a62', '#c98450', '#e0a871', '#bd7a48'][floor(q() * 4)]; shadow(c, 'rgba(50,24,8,0.65)', 18, 8, 12, () => C(c, x, y, RX2, k)); C(c, x, y, RX2, RG(c, x - 40, y - 50, 190, sh(k, 0.35), k, sh(k, -0.35))); C(c, x, y, RX2 - 16, null, sh(k, -0.3), 5); C(c, x + 2, y + 3, RX2 - 16, null, al('#ffe6c0', 0.5), 3); const v = floor(q() * 4); N(v === 3 ? 20 : 16, (m) => at(c, x, y, m * TAU / (v === 3 ? 20 : 16), 1, () => { if (v === 0) P(c, [[72, -9], [92, 0], [72, 9]], '#e8b23f', sh(k, -0.45), 2); else if (v === 1) { C(c, 82, 0, 6.5, m % 2 ? '#e8b23f' : '#3f7f8f', sh(k, -0.45), 2); } else if (v === 2) { c.beginPath(); c.arc(82, 0, 12, PI / 2, PI * 1.5); pt(c, null, '#e8b23f', 4.5); } else L(c, 74, 0, 93, 5, '#3f7f8f', 5); })); C(c, x, y, 60, sh(k, -0.12), sh(k, -0.45), 3); C(c, x, y, 34, '#2a1408'); C(c, x, y, 34, RG(c, x, y + 20, 50, al('#e8902a', 0.6), al('#2a1408', 0))); c.beginPath(); c.arc(x, y, 35, 0.4, 2.7); pt(c, null, al('#ffe6c0', 0.6), 4); N(40, () => { const a = q() * TAU, d = 40 + q() * 74; L(c, x + cos(a) * d, y + sin(a) * d, x + cos(a) * d + 12, y + sin(a) * d + 3, al('#5f3418', 0.2), 2); }); } };
const BEE = (() => { const r = mulberry32(19), ps = []; for (let j = 0; j < 5; j++) for (let i = 0; i < 8; i++) ps.push(PX2(i, j)); return N(30, (k) => { const a = ps[floor(r() * ps.length)], nb = ps.filter((p) => { const d = hypot(p[0] - a[0], p[1] - a[1]); return d > 100 && d < 560; }), b = nb[floor(r() * nb.length)]; return {a, b, p: r(), b1: (r() - 0.5) * 320, b2: (r() - 0.5) * 320, s: 0.85 + r() * 0.5, q: r()}; }); })();
const DRAW = (c, t) => {
  // cahaya matahari bergerak melintasi dinding
  const sx = 960 + 620 * sin(TAU * t); c.fillStyle = RG(c, sx, 380, 950, al('#ffe2a0', 0.28), al('#ffe2a0', 0.08), al('#2a1206', 0.34)); c.fillRect(0, 0, W, H);
  BEE.forEach((e) => { const k = fr(t + e.p), out = k < 0.5, u = out ? k * 2 : 2 - k * 2, uu = ss(0, 1, u), bb = out ? e.b1 : e.b2, mx = (e.a[0] + e.b[0]) / 2 - (e.b[1] - e.a[1]) * bb / 400, my = (e.a[1] + e.b[1]) / 2 + (e.b[0] - e.a[0]) * bb / 400, B = (v) => [(1 - v) ** 2 * e.a[0] + 2 * v * (1 - v) * mx + v * v * e.b[0], (1 - v) ** 2 * e.a[1] + 2 * v * (1 - v) * my + v * v * e.b[1]]; const p = B(uu), p2 = B(cl(uu + (out ? 0.01 : -0.01), 0, 1)), a = atan2(p2[1] - p[1], p2[0] - p[0]), y = p[1] + 7 * sin(TAU * 9 * u + e.q * 9), s = e.s * 1.3 * ss(0, 0.1, min(uu, 1 - uu) + 0.012); if (s < 0.05) return; const d = abs(a) > PI / 2 ? -1 : 1; E(c, p[0] + 16, y + 26, 26 * s, 12 * s, al('#3a1a08', 0.35)); at(c, p[0], y, 0.3 * sin(a) * 1, [s * d, s], () => { const w = 0.3 + 0.7 * abs(sin(TAU * (50 * t + e.q))); E(c, -4, -19, 13, 22 * w, al('#ffffff', 0.72), al('#6a4a2a', 0.5), 1.5, -0.5); E(c, 9, -18, 11, 18 * w, al('#ffffff', 0.72), al('#6a4a2a', 0.5), 1.5, 0.4); E(c, -4, 2, 25, 14, '#f0a82a', '#3a2010', 3); [-16, -3, 9].forEach((x, i) => R(c, x - 3, -10 + (i ? 0 : 3), 7, 24 - (i ? 0 : 6), '#3a2010', 3)); C(c, 21, -1, 10, '#3a2010'); C(c, 24, -4, 3, '#fff'); L(c, 26, -8, 36, -18, '#3a2010', 2.5); }); });
  N(26, (i) => { const k = fr(t + i * 0.618), x = (i * 211) % W; C(c, x + 30 * sin(TAU * k + i), H - k * 1100, 2.5 + (i % 3), al('#fff0c0', 0.65 * sin(PI * k))); });
};
export const G0526ClayTubeHives = () => <Scene bg={BG} d={DRAW} />;
