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
const I = iso(1180, 480, 100);
const BG = (c) => { c.fillStyle = LG(c, 0, 0, W, H, '#dff1d6', '#bfe0b4'); c.fillRect(0, 0, W, H); P(c, [I(-4.4, -2.6), I(5, -2.6), I(5, 5), I(-4.4, 5)], '#8f6a44'); P(c, [I(-4.4, 5), I(5, 5), I(5, 5, -0.5), I(-4.4, 5, -0.5)], '#6d4c2e'); P(c, [I(5, -2.6), I(5, 5), I(5, 5, -0.5), I(5, -2.6, -0.5)], '#583b22'); const r = mulberry32(6);
  for (let j = 0; j < 9; j++) for (let i = 0; i < 24; i++) { const x = -4.2 + i * 0.39, y = -2.35 + j * 0.88; if (x > -1.3 && x < 2.9 && y > -0.9 && y < 3.2) continue; const p = I(x, y), s = 0.8 + r() * 0.35; E(c, p[0] + 6, p[1] + 3, 20 * s, 8 * s, al('#3a2412', 0.35)); N(6, (q) => leaf(c, p[0], p[1], -PI / 2 + (q - 2.5) * 0.5, 34 * s, 8 * s, ['#4f9f4a', '#6fbf57', '#3f8a44'][q % 3])); }
  P(c, [I(-1.4, -1), I(2.9, -1), I(2.9, 3.1), I(-1.4, 3.1)], '#cfd6d2'); box(c, I, -1.4, -1, 0, 4.3, 4.1, 0.12, '#d9dfdb'); };
const drone = (c, x, y, z, t) => { const p = I(x, y, z), spin = (q) => TAU * (t * 45 + q); [[-0.85, -0.85], [0.85, -0.85], [-0.85, 0.85], [0.85, 0.85]].forEach(([a, b], i) => { const q = I(x + a, y + b, z + 0.12); L(c, p[0], p[1], q[0], q[1] + 8, '#3a444c', 11); L(c, p[0], p[1] - 3, q[0], q[1] + 4, '#6b7982', 4); R(c, q[0] - 9, q[1] - 8, 18, 20, '#f08a2e', 4); E(c, q[0], q[1] - 12, 66, 33, al('#dfeaf0', 0.32), al('#8fa3ae', 0.35), 2); const a2 = spin(i * 0.2); L(c, q[0] + cos(a2) * 64, q[1] - 12 + sin(a2) * 32, q[0] - cos(a2) * 64, q[1] - 12 - sin(a2) * 32, al('#3a444c', 0.55), 5); C(c, q[0], q[1] - 12, 5, '#3a444c'); }); box(c, I, x - 0.36, y - 0.36, z - 0.16, 0.72, 0.72, 0.34, '#f7faf8'); box(c, I, x - 0.2, y - 0.2, z + 0.18, 0.4, 0.4, 0.12, '#f08a2e'); const q = I(x + 0.36, y + 0.36, z); C(c, q[0], q[1], 9, '#22303a'); C(c, q[0], q[1], 4, '#7fe0ff'); };
const DRAW = (c, t0) => {
  const t = fr(t0 + 0.2), z = t < 0.5 ? lp(4.1, 0.98, ss(0.08, 0.42, t)) : lp(0.98, 4.1, ss(0.62, 0.95, t)), op = win(t, 0.02, 0.14, 0.42, 0.5) + win(t, 0.54, 0.62, 0.86, 0.95), dock = win(t, 0.48, 0.52, 0.53, 0.58), dx = 0.25 * sin(TAU * t) * ss(1.2, 3, z);
  const X0 = -0.6, Y0 = -0.35, S0 = 2.7;
  // badan kotak
  box(c, I, X0, Y0, 0.12, S0, S0, 0.62, '#f4f6f2'); P(c, [I(X0, Y0 + S0, 0.2), I(X0 + S0, Y0 + S0, 0.2), I(X0 + S0, Y0 + S0, 0.32), I(X0, Y0 + S0, 0.32)], '#f08a2e'); P(c, [I(X0 + S0, Y0, 0.2), I(X0 + S0, Y0 + S0, 0.2), I(X0 + S0, Y0 + S0, 0.32), I(X0 + S0, Y0, 0.32)], '#c96a1a'); N(6, (i) => { const a = I(X0 + 0.5 + i * 0.28, Y0 + S0, 0.5); R(c, a[0] - 7, a[1] - 7, 14, 8, i / 6 < 0.35 + 0.65 * dock + 0.2 * wave(t0, 2) * dock ? '#4fd07a' : '#c9d2cc', 3); });
  const PZ = 0.76; P(c, [I(X0 + 0.14, Y0 + 0.14, PZ), I(X0 + S0 - 0.14, Y0 + 0.14, PZ), I(X0 + S0 - 0.14, Y0 + S0 - 0.14, PZ), I(X0 + 0.14, Y0 + S0 - 0.14, PZ)], '#3a4750'); const ring = (r) => N(40, (i) => I(X0 + S0 / 2 + cos((i / 40) * TAU) * r, Y0 + S0 / 2 + sin((i / 40) * TAU) * r, PZ)); P(c, ring(0.95), null, '#f08a2e', 7); P(c, ring(0.6), null, '#ffffff', 5); P(c, ring(0.3), '#f08a2e'); const pu = fr(t0 * 4); P(c, ring(0.3 + 0.8 * pu), null, al('#ffd9a8', 1 - pu), 5);
  const sh2 = cl(1 - (z - 1) / 4); const sp = ring(0.5 + 0.5 * (1 - sh2)); ga(c, 0.15 + 0.3 * sh2, () => P(c, sp, '#0d1418'));
  const lid = (s) => { // tudung berengsel pada sisi x
    const a = op * 1.95, hx = s < 0 ? X0 : X0 + S0, w = S0 / 2, ex = hx - s * w * cos(a), ez = PZ + 0.06 + w * sin(a); const q = [I(hx, Y0, PZ + 0.06), I(ex, Y0, ez), I(ex, Y0 + S0, ez), I(hx, Y0 + S0, PZ + 0.06)], th = [I(hx, Y0 + S0, PZ + 0.06), I(ex, Y0 + S0, ez), I(ex, Y0 + S0, ez + 0.12), I(hx, Y0 + S0, PZ + 0.18)]; P(c, q, sh('#eef2ee', -0.12 - 0.25 * sin(a) * (s > 0 ? 1 : 0.2)), '#b9c4be', 2); P(c, th, '#c6cfca', '#b9c4be', 1.5); const mid = (u, v) => [lp(lp(q[0][0], q[1][0], u), lp(q[3][0], q[2][0], u), v), lp(lp(q[0][1], q[1][1], u), lp(q[3][1], q[2][1], u), v)]; P(c, [mid(0.25, 0.2), mid(0.75, 0.2), mid(0.75, 0.8), mid(0.25, 0.8)], al('#2f6f9f', 0.85), '#8fc4e8', 2.5); N(3, (i) => L(c, ...mid(0.25, 0.35 + i * 0.15), ...mid(0.75, 0.35 + i * 0.15), al('#8fc4e8', 0.8), 2)); };
  lid(-1); const inside = z < 1.02; if (op > 0.25 || z > 1.1) { drone(c, X0 + S0 / 2 + dx, Y0 + S0 / 2, z, t0); lid(1); } else { lid(1); }
  // tiang cuaca
  box(c, I, 3.2, -0.6, 0, 0.14, 0.14, 2.6, '#aab6b0'); const w = I(3.27, -0.53, 2.75); N(3, (i) => { const a = TAU * (3 * t0) + i * 2.094; L(c, w[0], w[1], w[0] + cos(a) * 42, w[1] + sin(a) * 20, '#5f6f68', 5); C(c, w[0] + cos(a) * 42, w[1] + sin(a) * 20, 11, '#f08a2e'); }); const wf = fr(t0 * 2); N(3, (i) => { c.beginPath(); c.arc(w[0], w[1] - 26, 20 + (i + wf) * 18, -PI * 0.75, -PI * 0.25); pt(c, null, al('#3f8a5a', 0.7 * sin(PI * (i + wf) / 3)), 5); });
};
export const G0455DroneDockStation = () => <Scene bg={BG} d={DRAW} />;
