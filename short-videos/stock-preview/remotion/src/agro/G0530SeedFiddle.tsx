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
const IK = '#26332c', GR = '#5fa05a', CR = '#f8f2e2';
const YL = (j, x, t) => 660 + j * 34 + 46 * sin(x / 360 + 0.4) + 12 * sin(x / 140 + j * 0.3) + 5 * sin(TAU * (x / 960 - t) + j * 0.4);
const BG = (c) => { c.fillStyle = CR; c.fillRect(0, 0, W, H); C(c, 1480, 260, 130, al('#f5d98a', 0.6)); c.beginPath(); c.arc(1480, 260, 148, 0, TAU); pt(c, null, al(IK, 0.5), 2.5); grain(c, 0.18); };
const DRAW = (c, t) => {
  // lima garis paranada sebagai alur ladang
  P(c, [[0, H], ...N(97, (i) => [i * 20, YL(4, i * 20, t) + 10]), [W, H]], al(GR, 0.2)); for (let j = 0; j < 5; j++) P(c, N(97, (i) => [i * 20, YL(j, i * 20, t)]), null, IK, 3.5, true); for (let j = 1; j < 8; j++) P(c, N(97, (i) => [i * 20, YL(4, i * 20, t) + 30 + j * 30]), null, al(GR, 0.35), 3, true);
  // tunas sebagai not: tumbuh selepas biji sampai
  const NT = N(15, (i) => ({x: 820 + i * 74 + 18 * sin(i * 3), j: [3, 1, 2, 0, 4, 2, 1, 3, 0, 2, 4, 1, 3, 2, 0][i], p: fr(i * 0.29)})); NT.forEach((n, i) => { const k = fr(t - n.p), y = YL(n.j, n.x, t), g = ss(0.1, 0.34, k) * (1 - ss(0.82, 0.97, k)), X0 = 600, Y0 = 470; if (k < 0.1) { const u = k / 0.1, x = lp(X0, n.x, u), yy = lp(Y0, y, u) - 260 * sin(PI * u) * (0.6 + 0.02 * i); N(4, (q) => { const v = max(0, u - q * 0.05); C(c, lp(X0, n.x, v), lp(Y0, y, v) - 260 * sin(PI * v) * (0.6 + 0.02 * i), 9 - q * 2, al(IK, 1 - q * 0.25)); }); } if (g > 0.01) { E(c, n.x, y, 19 * g, 14 * g, IK, null, 0, -0.35); const h = 120 * g, sw = 5 * wave(t, 2, i * 0.13); M(c, [[n.x + 15 * g, y - 4], [n.x + 16 * g + sw * 0.4, y - h * 0.5], [n.x + 14 * g + sw, y - h]], null, IK, 5, true); [0, 1].forEach((q) => leaf(c, n.x + 14 * g + sw * (1 - q * 0.4), y - h * (1 - q * 0.26), 0.35 + q * 0.15, 62 * g, 15 * g, GR, IK, 18)); if (i % 3 === 0) leaf(c, n.x + 15 * g, y - h * 0.5, PI - 0.5, 46 * g, 12 * g, '#8fc46a', IK, -12); } });
  // biji tersebar dari cakera
  const s = sin(TAU * 4 * t), sp = TAU * 6 * t, DX = 600, DY = 480; N(100, (i) => { const k = fr(4 * t + i * 0.618), a = -0.9 + fr(i * 0.377) * 1.35, v = 560 + 760 * fr(i * 0.91), x = DX + 40 + cos(a) * v * k, y = DY + sin(a) * v * 0.62 * k + 520 * k * k; if (y > YL(0, x, t)) return; E(c, x, y, 6.5, 4.5, i % 4 ? IK : GR, null, 0, i + k * 6); });
  // rumah biola biji: beg kain, badan, cakera, busur
  const bob = 4 * wave(t, 4); c.save(); c.translate(0, bob); M(c, [[300, 130], [236, 200], [226, 310], [270, 392], [470, 392], [516, 310], [500, 200], [440, 130]], '#efe3c6', IK, 6); M(c, [[300, 132], [330, 108], [370, 124], [410, 106], [440, 130], [370, 146]], '#f8f2e2', IK, 5); N(6, (i) => M(c, [[282 + i * 36, 160], [276 + i * 38, 260], [292 + i * 32, 380]], null, al(IK, 0.3), 2.5, true)); R(c, 296, 176, 148, 96, al(GR, 0.35), 12, IK, 4); leaf(c, 370, 260, -PI / 2, 74, 20, GR, IK); leaf(c, 370, 256, -0.7, 50, 14, '#8fc46a', IK); leaf(c, 370, 256, -2.44, 50, 14, '#8fc46a', IK);
  M(c, [[250, 392], [490, 392], [556, 430], [586, 452], [586, 500], [540, 520], [450, 560], [290, 560], [226, 520], [222, 430]], '#d9a866', IK, 6); M(c, [[250, 420], [480, 420], [540, 450]], null, '#f0cd94', 6, true); N(2, (i) => M(c, [[330 + i * 60, 452], [322 + i * 60, 486], [338 + i * 60, 520]], null, IK, 4, true)); R(c, 560, 446, 24, 88, IK, 5);
  E(c, DX + 30, DY + 8, 118, 34, '#e9ddc0', IK, 6); N(6, (i) => { const a = sp + i * 1.047; L(c, DX + 30, DY + 6, DX + 30 + cos(a) * 110, DY + 8 + sin(a) * 30, IK, 5); L(c, DX + 30 + cos(a) * 60, DY + 2 + sin(a) * 16, DX + 30 + cos(a) * 110, DY - 10 + sin(a) * 30, IK, 4); }); R(c, DX + 16, DY + 6, 28, 84, '#b9803f', 6, IK, 5); E(c, DX + 30, DY + 4, 17, 8, IK);
  const bx = 180 * s; L(c, DX - 330 + bx, DY + 62, DX + 390 + bx, DY + 62, IK, 17); L(c, DX - 330 + bx, DY + 60, DX + 390 + bx, DY + 60, '#c98f4a', 8); M(c, [[DX - 330 + bx, DY + 62], [DX + 30 + bx * 0.4, DY + 84], [DX + 390 + bx, DY + 62]], null, IK, 3, true); R(c, DX - 372 + bx, DY + 42, 62, 40, '#8a5a30', 14, IK, 5); C(c, DX + 394 + bx, DY + 62, 13, '#8a5a30', IK, 5); c.restore();
};
export const G0530SeedFiddle = () => <Scene bg={BG} d={DRAW} />;
