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
let R9; const SHX = (y) => 560 + 60 * sin(y * 0.0052 + 1) + 24 * sin(y * 0.013);
const BG = (c) => { c.fillStyle = '#d2b48a'; c.fillRect(0, 0, W, H); const r = mulberry32(12); N(500, () => E(c, r() * W, r() * H, 6 + r() * 26, 3 + r() * 9, al(r() > 0.5 ? '#c19f72' : '#e2c9a2', 0.35), null, 0, r() * 3)); const pl = (q, d) => { // belah segiempat secara rekursif
    const w = hypot(q[1][0] - q[0][0], q[1][1] - q[0][1]), h = hypot(q[3][0] - q[0][0], q[3][1] - q[0][1]); if (d < 9 && (w > 210 || h > 170 || (max(w, h) > 120 && r() > 0.45))) { const k = 0.36 + r() * 0.28, m = (a, b, u) => [lp(a[0], b[0], u), lp(a[1], b[1], u)]; if (w > h * 1.05) { const a = m(q[0], q[1], k), b = m(q[3], q[2], k + (r() - 0.5) * 0.08); pl([q[0], a, b, q[3]], d + 1); pl([a, q[1], q[2], b], d + 1); } else { const a = m(q[0], q[3], k), b = m(q[1], q[2], k + (r() - 0.5) * 0.08); pl([q[0], q[1], b, a], d + 1); pl([a, b, q[2], q[3]], d + 1); } return; }
    const cx = (q[0][0] + q[2][0]) / 2, cy = (q[0][1] + q[2][1]) / 2, g = (e) => q.map(([x, y]) => { const l = hypot(x - cx, y - cy); return [x + (cx - x) * e / l, y + (cy - y) * e / l]; }); const ty = r(); if (ty > 0.94) { P(c, g(9), '#3f9fb0'); P(c, g(12), '#63bccb'); return; } if (ty > 0.86) { P(c, g(6), ['#8fa557', '#b0823f', '#7f9a54'][floor(r() * 3)]); const k = g(8); N(9, (i) => L(c, lp(k[0][0], k[1][0], i / 9), lp(k[0][1], k[1][1], i / 9), lp(k[3][0], k[2][0], i / 9), lp(k[3][1], k[2][1], i / 9), al('#5f6f35', 0.5), 3)); return; } P(c, g(5).map(([x, y]) => [x + 5, y + 7]), al('#4a3a26', 0.42)); const k = ['#fbfbf6', '#eef2f1', '#f7f3e6', '#e3eaec', '#f4f7f8', '#dfe9e4'][floor(r() * 6)], e = g(6), al2 = r() > 0.5, n = 5 + floor(r() * 8); P(c, e, k); for (let i = 0; i < n; i++) { const u0 = i / n, u1 = (i + 1) / n, A = al2 ? [e[0], e[1], e[3], e[2]] : [e[0], e[3], e[1], e[2]], p = (a, b, u) => [lp(a[0], b[0], u), lp(a[1], b[1], u)]; P(c, [p(A[0], A[1], u0), p(A[0], A[1], (u0 + u1) / 2), p(A[2], A[3], (u0 + u1) / 2), p(A[2], A[3], u0)], al('#8fa4ae', 0.2)); L(c, ...p(A[0], A[1], u0), ...p(A[2], A[3], u0), al('#8fa4ae', 0.5), 1.6); } if (r() > 0.6) { const a = g(6); c.fillStyle = LG(c, a[0][0], a[0][1], a[2][0], a[2][1], al('#8fbf8a', 0.0), al('#8fbf8a', 0.32)); c.beginPath(); a.forEach((v, i) => (i ? c.lineTo(...v) : c.moveTo(...v))); c.fill(); } }; const xs = [700, 1010, 1330, 1640, 1990], ys = [-60, 210, 470, 760, 1140]; for (let i = 0; i < 4; i++) for (let j = 0; j < 4; j++) { const jx = (a, b) => xs[a] + 26 * sin(a * 2 + b * 1.7) + (a === 0 ? 22 * sin(b * 1.3) : 0), jy = (a, b) => ys[b] + 24 * sin(a * 1.4 + b * 2.3); pl([[jx(i, j) + 9, jy(i, j) + 9], [jx(i + 1, j) - 9, jy(i + 1, j) + 9], [jx(i + 1, j + 1) - 9, jy(i + 1, j + 1) - 9], [jx(i, j + 1) + 9, jy(i, j + 1) - 9]], 0); } // jalan pantai
  const sh1 = (o) => N(28, (i) => [SHX(i * 42 - 30) + o, i * 42 - 30]); P(c, [...sh1(104), [-20, 1120], [-20, -60]], '#ead2a4'); M(c, sh1(112), null, '#8f8674', 17, true); M(c, sh1(112), null, '#f4efe0', 2, true); N(56, (i) => { const y = i * 20, x = SHX(y) + 84 + 8 * sin(i * 5); C(c, x + 3, y + 4, 8, al('#4a3a26', 0.35)); C(c, x, y, 8 + 3 * sin(i * 3), ['#6f8f4a', '#86a55a'][i % 2]); }); };
const DRAW = (c, t) => {
  // laut: poligon dari kiri hingga garis air yang bernafas
  const wl = (y, o = 0) => SHX(y) + o + 11 * sin(TAU * (2 * t) + y * 0.008) + 5 * sin(y * 0.03 - TAU * t); const ed = (o, j = 0) => N(56, (i) => { const y = i * 20 - 20; return [wl(y, o) + j * 5 * sin(y * 0.061 + j * 2), y]; });
  M(c, [...ed(30), [-60, 1160], [-60, -60]], '#d9bd8a'); M(c, [...ed(8), [-60, 1160], [-60, -60]], LG(c, 620, 0, 0, 0, '#9fe0d6', [0.14, '#5cc4cc'], [0.42, '#2390b8'], [1, '#0f5a94']));
  // barisan ombak bergerak ke pantai
  N(5, (i) => { const k = fr(2 * t + i / 5), off = lp(-470, 4, 1 - pow(1 - k, 1.35)), a = sin(PI * min(1, k * 1.02)), w = lp(3, 17, k); const p = N(56, (m) => { const y = m * 20 - 20; return [wl(y, off) + (1 - k) * 22 * sin(y * 0.011 + i * 2) + 5 * sin(y * 0.05 + i), y]; }); M(c, p.map(([x, y]) => [x - 13, y]), null, al('#0f5a94', 0.28 * a), w * 1.6, true); M(c, p, null, al('#ffffff', 0.88 * a), w, true); M(c, p.map(([x, y], m) => [x - w * 1.5 - 7 * abs(sin(m * 1.3 + i)), y]), null, al('#ffffff', 0.42 * a), w * 0.55, true); });
  M(c, ed(6, 1), null, al('#ffffff', 0.9), 9, true); M(c, ed(-9, 2), null, al('#ffffff', 0.5), 6, true);
  // kilau
  N(110, (i) => { const x = fr(i * 0.618) * 480, y = fr(i * 0.377) * H, s = pow(max(0, sin(TAU * ((2 + i % 3) * t + i * 0.7))), 3); if (x < SHX(y) - 60 && s > 0.05) L(c, x - 10, y, x + 10, y + 3, al('#dff6ff', 0.75 * s), 2.6); });
  // bot kecil dengan jejak
  { const y = lp(1260, -190, t), x = 210 + 26 * sin(t * TAU); P(c, [[x, y + 10], [x + 70, y + 300], [x - 70, y + 300]], LG(c, 0, y, 0, y + 300, al('#fff', 0.55), al('#fff', 0))); M(c, [[x, y - 30], [x + 12, y], [x + 9, y + 27], [x - 9, y + 27], [x - 12, y]], '#ffffff', '#3a5a74', 2); R(c, x - 6, y + 2, 12, 15, '#e2703a', 3); }
  // bayang awan
  const cs = (dx, a) => N(4, (i) => { const k = fr(t + i * 0.25 + 0.1), x = lp(-500, W + 500, k) + dx, y = 130 + ((i * 383) % 860) + dx * 0.4; N(7, (m) => { const q = m * 0.9 + i; at(c, x + (m - 3) * 74, y + 34 * sin(q * 2), 0, [1, 0.66], () => glow(c, 0, 0, 170 + 36 * sin(q * 3), a ? '#ffffff' : '#1a2436', a ? 0.5 : 0.26)); }); }); cs(0, 0); cs(-150, 1);
};
export const G0591SeaOfPlastic = () => <Scene bg={BG} d={DRAW} />;
