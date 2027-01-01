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
const I = iso(700, 400, 92);
const BG = (c) => { c.fillStyle = LG(c, 0, 0, W, H, '#dce6ec', '#c4d3dd'); c.fillRect(0, 0, W, H); P(c, [I(-3, -1.5), I(10.2, -1.5), I(10.2, 4.6), I(-3, 4.6)], '#b3c4d0'); for (let i = -3; i <= 10; i++) L(c, ...I(i, -1.5), ...I(i, 4.6), al('#8fa5b4', 0.5), 2); for (let j = -1; j < 5; j++) L(c, ...I(-3, j), ...I(10.2, j), al('#8fa5b4', 0.5), 2); P(c, [I(-3, 4.6), I(10.2, 4.6), I(10.2, 4.6, -0.3), I(-3, 4.6, -0.3)], '#8299a8'); P(c, [I(10.2, -1.5), I(10.2, 4.6), I(10.2, 4.6, -0.3), I(10.2, -1.5, -0.3)], '#6f8796');
  box(c, I, 2.1, -0.1, 0, 7.6, 3.5, 0.5, '#6d8698'); };
const Y0 = 0.1, Y1 = 3.1;
const DRAW = (c, t) => {
  // kepala kiri (belakang)
  box(c, I, -0.9, -1.15, 0, 2.6, 0.9, 2.9, '#3f6f95'); N(3, (i) => { const p = I(0.9 - i * 0.55, -0.25, 2.4); E(c, p[0], p[1], 13, 15, ['#ffd25e', '#ff7a5c', '#7fe0a8'][i]); });
  // balak silinder paksi y, jejari r, pusat (0.4, z=1.75)
  const R0 = 1.12, zc = 1.72, xc = 0.5, n = 40, q = (y, a, r = R0) => I(xc + cos(a) * r, y, zc + sin(a) * r), rot = -TAU * 2 * t;
  for (let j = 0; j < n; j++) { const a0 = (j / n) * TAU, a1 = ((j + 1.1) / n) * TAU, am = (a0 + a1) / 2; if (cos(am) * 0.9 + sin(am) * 0.9 < -0.5) continue; const lit = sin(am) * 0.5 + cos(am) * -0.05, g = fr((am - rot) / TAU * 10); P(c, [q(Y0, a0), q(Y1, a0), q(Y1, a1), q(Y0, a1)], sh(mix('#e6c795', '#d3ab72', g < 0.3 ? 1 : 0), lit > 0 ? lit * 0.5 : lit * 0.7)); }
  N(26, (i) => { const a = rot + i * 2.4, y = Y0 + 0.2 + fr(i * 0.618) * 2.6; if (cos(a) * 0.9 + sin(a) * 0.9 < -0.3) return; const p = q(y, a, R0 * 1.005); at(c, p[0], p[1], 2.62, 1, () => E(c, 0, 0, 22 + (i % 3) * 10, 4, al('#9c6c3a', 0.5))); });
  P(c, N(48, (i) => q(Y1, (i / 48) * TAU)), '#f1d9a9', '#b98a4c', 3); N(8, (k) => { P(c, N(40, (i) => q(Y1, (i / 40) * TAU, R0 * (0.12 + k * 0.11) * (1 + 0.035 * sin(3 * (i / 40) * TAU - 3 * rot + k)))), null, al('#a87338', 0.6), 2.5); }); L(c, ...q(Y1, rot, 0.1), ...q(Y1, rot, R0 * 0.72), al('#8a5a28', 0.7), 4); P(c, N(24, (i) => q(Y1 + 0.02, (i / 24) * TAU, 0.24)), '#5e7686', '#33485a', 3);
  // kepala kanan (depan)
  const ch = (x, y, z, w, d, h, k) => box(c, I, x, y, z, w, d, h, k); 
  // kepingan venir mengalir: dari bawah balak ke meja
  const path = (u) => { const s = u * 9.6; if (s < 1.4) { const a = -0.1 - (1 - s / 1.4) * 0.0; return [xc + R0 + 0.02 + s * 0.35, zc - 0.05 - s * 0.72 + s * s * 0.07]; } const x = xc + R0 + 0.49 + (s - 1.4) * 0.96; return [x, max(0.56, 0.84 - (s - 1.4) * 0.3) + 0.045 * sin(TAU * (s * 0.55 - 4 * t)) * ss(1.4, 2.6, s) * (1 - ss(7.5, 9, s))]; }; const m = 46;
  for (let i = 0; i < m; i++) { const [x0, z0] = path(i / m), [x1, z1] = path((i + 1) / m), sl = (z1 - z0) / (x1 - x0 + 1e-6), sd = cl(-sl * 0.4 - 0.1, -0.4, 0.3); if (x0 > 9.7) break; P(c, [I(x0, Y0 + 0.1, z0), I(x1 + 0.03, Y0 + 0.1, z1), I(x1 + 0.03, Y1 - 0.1, z1), I(x0, Y1 - 0.1, z0)], sh('#efd3a0', -sd * 0.6)); L(c, ...I(x0, Y1 - 0.1, z0), ...I(x1, Y1 - 0.1, z1), '#b98a4c', 4); }
  N(30, (i) => { const u = fr(i / 30 + t * 2), [x, z] = path(u); if (x > 9.6) return; const y = Y0 + 0.3 + fr(i * 0.618) * 2, L1 = 0.5 + fr(i * 0.377) * 0.5, p = I(x, y, z), p2 = I(x, y + L1, z); M(c, [[p[0], p[1]], [(p[0] + p2[0]) / 2 + 9, (p[1] + p2[1]) / 2], p2], null, al('#b07c40', 0.55), 3.5, true); });
  // pisau + palang
  const bl = [I(xc + R0 + 0.02, Y0, zc + 0.05), I(xc + R0 + 0.02, Y1, zc + 0.05), I(xc + R0 + 0.55, Y1, zc + 0.42), I(xc + R0 + 0.55, Y0, zc + 0.42)]; P(c, bl, '#eef4f7', '#5e7686', 3); box(c, I, xc + R0 + 0.4, Y0 - 0.1, zc + 0.32, 0.45, 3.2, 0.34, '#4f7f9f');
  ch(-0.35, 3.25, 0, 1.7, 0.85, 2.75, '#4a80a8'); const p0 = I(0.5, 4.1, 1.72); [0, 1, 2, 3].forEach((i) => { const q2 = I(0.05 + i * 0.3, 4.1, 0.6); R(c, q2[0] - 9, q2[1] - 9, 18, 18, ['#ffd25e', '#dfeaf0', '#dfeaf0', '#ff7a5c'][i], 5); }); P(c, N(30, (i) => { const a = (i / 30) * TAU; return I(0.5 + cos(a) * 0.5, 4.1, 1.72 + sin(a) * 0.5); }), '#24435a'); N(3, (k) => { const a = rot + k * 2.094; L(c, ...I(0.5 + cos(a) * 0.1, 4.1, 1.72 + sin(a) * 0.1), ...I(0.5 + cos(a) * 0.42, 4.1, 1.72 + sin(a) * 0.42), '#9fc4dc', 12); });
  N(14, (i) => { const k = fr(3 * t + i / 14), p = I(1.7 + k * 0.7, 3.1, 1.5 - k * 1.3); C(c, p[0] + sin(i * 7) * 30, p[1], 4 * (1 - k) + 1.5, al('#f1d9a9', 1 - k)); });
};
export const G0439VeneerPeeling = () => <Scene bg={BG} d={DRAW} />;
