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
const BG = (c) => { c.fillStyle = LG(c, 0, 0, 0, H, '#dfe7d4', '#eef0e0'); c.fillRect(0, 0, W, H); const r = mulberry32(5); [['#cbd8bf', 0.8, 24], ['#b0c4a5', 1.1, 17], ['#90ab89', 1.5, 11]].forEach(([k, s, n], j) => N(n, (i) => { const x = (i + r() * 0.7) * (W / n), b = 940; R(c, x - 9 * s, -20, 18 * s, b, k); for (let y = 30 + r() * 60; y < 700 + j * 40; y += 52 * s) { [-1, 1].forEach((q) => P(c, [[x, y], [x + q * (60 + r() * 50) * s, y + 40 * s], [x, y + 22 * s]], k)); } })); c.fillStyle = '#6d8a62'; P(c, [[0, 950], ...N(41, (i) => [i * 48, 946 + 10 * sin(i * 0.9)]), [W, H], [0, H]], '#6d8a62'); N(50, () => { const x = r() * W; N(4, (q) => leaf(c, x, 960 + r() * 4, -PI / 2 + (q - 1.5) * 0.35, 30 + r() * 20, 5, '#557350')); }); };
const DRAW = (c, t) => {
  const SPD = 2, per = 480, y = 620, mv = fr(t * SPD) * per; // batang bergerak ke kiri
  // longgokan dahan
  N(26, (i) => { const x = 1120 + (i * 53) % 420 - 120, yy = 965 - ((i * 29) % 60); at(c, x, yy, (i * 1.3) % 3 - 1.5, 1, () => { L(c, -60, 0, 60, 0, '#6b4a2c', 7); N(7, (q) => [-1, 1].forEach((s) => L(c, -40 + q * 15, 0, -26 + q * 15, s * 26, i % 2 ? '#4f8a4c' : '#3c6f3f', 6))); }); });
  N(7, (i) => { const k = fr(t * SPD * 2 / 2 + i / 7), x = 1215 + (i % 3) * 46, yy = y + 60 + k * k * 300; at(c, x + k * 60, yy, k * 4 + i, 1, () => ga(c, 1 - ss(0.9, 1, k), () => { L(c, -56, 0, 46, 0, '#6b4a2c', 8); N(6, (q) => [-1, 1].forEach((s) => L(c, -34 + q * 15, 0, -18 + q * 15, s * 30, q % 2 ? '#5f9d55' : '#478048', 7))); })); });
  // batang: kanan berdahan, kiri licin
  const th = (x) => 50 + 12 * (x / W); P(c, [[-20, y - th(0)], [W + 20, y - th(W)], [W + 20, y + th(W)], [-20, y + th(0)]], '#a86d42'); P(c, [[-20, y - th(0)], [W + 20, y - th(W)], [W + 20, y - th(W) * 0.45], [-20, y - th(0) * 0.45]], '#c48a58'); P(c, [[-20, y + th(0) * 0.5], [W + 20, y + th(W) * 0.5], [W + 20, y + th(W)], [-20, y + th(0)]], '#8a5433');
  N(14, (i) => { const x = fr((i * per / 2 - mv) / (7 * per)) * 7 * per - 200; [[-24, 70], [6, 96], [30, 54]].forEach(([dy, l], q) => L(c, x + q * 60, y + dy, x + q * 60 + l, y + dy + 2, al('#6d3f24', 0.55), 6)); if (x < 1000) { E(c, x + 30, y - 34, 15, 9, '#f0cf9a', '#7d4a2a', 4); E(c, x + 150, y + 26, 13, 8, '#f0cf9a', '#7d4a2a', 4); } });
  N(9, (i) => { const x = 1180 + i * per / 2 - mv % (per / 2) + 0; if (x < 1235) return; [-1, 1].forEach((s) => { const l = 190 + ((i * 0) % 50); at(c, x + (s > 0 ? 110 : 0), y + s * th(x) * 0.85, s * (PI / 2 - 0.35) + 0.03 * wave(t, 4, s * 0.2), 1, () => { L(c, 0, 0, l, 0, '#7d4a2a', 15); N(9, (q) => [-1, 1].forEach((z) => L(c, 44 + q * 17, 0, 74 + q * 17, z * (46 - q * 2.5), q % 2 ? '#5f9d55' : '#3f7a44', 10))); }); }); });
  // lengan + kepala penuai
  P(c, [[960, -20], [1060, -20], [1030, 250], [960, 250]], '#e9b21f', '#2b2b2a', 7); P(c, [[960, -20], [990, -20], [984, 250], [960, 250]], '#ffd34d'); C(c, 995, 262, 46, '#3a3b3a'); C(c, 995, 262, 20, '#c9ccc4'); [[915, 60], [1090, 60]].forEach(([x, yy], i) => { M(c, [[1000 + (i ? 40 : -20), -10], [x + 10 * wave(t, 2, i * 0.3), 130], [980 + i * 50, 380]], null, '#232423', 15, true); });
  P(c, [[790, 360], [1180, 360], [1230, 420], [1230, 500], [1180, 512], [800, 512], [760, 450]], '#ffc628', '#2b2b2a', 8); P(c, [[800, 372], [1172, 372], [1198, 404], [782, 404]], '#ffe38a'); N(5, (i) => R(c, 850 + i * 56, 428, 34, 48, '#3a3b3a', 6)); C(c, 1160, 455, 22, '#3a3b3a'); R(c, 905, 300, 180, 70, '#3a3b3a', 12); R(c, 920, 312, 60, 12, '#6c6e6a', 5);
  const roll = (x, yy, d) => { C(c, x, yy, 92, '#2b2b2a'); N(18, (i) => at(c, x, yy, d * TAU * SPD * t * (per / (TAU * 92)) * 1.0 + 0 + (i / 18) * TAU, 1, () => P(c, [[84, -9], [106, 2], [84, 9]], '#8b8f8a', '#2b2b2a', 3))); C(c, x, yy, 62, '#e9b21f', '#2b2b2a', 6); N(6, (i) => C(c, x + cos(d * TAU * t * 2 + i * 1.047) * 40, yy + sin(d * TAU * t * 2 + i * 1.047) * 40, 8, '#2b2b2a')); C(c, x, yy, 18, '#c9ccc4', '#2b2b2a', 4); };
  roll(900, 474, 1); roll(1085, 474, 1);
  // pisau lengkung
  [[1226, 1], [1290, 0.9]].forEach(([x, s]) => { c.beginPath(); c.arc(x - 26, y, 84 * s, -1.75, 1.75); pt(c, null, '#2b2b2a', 36); c.beginPath(); c.arc(x - 26, y, 84 * s, -1.7, 1.7); pt(c, null, '#b9bdb5', 21); c.beginPath(); c.arc(x - 22, y, 88 * s, -1.5, 0.2); pt(c, null, '#eef0ea', 6); }); P(c, [[1150, 500], [1320, 500], [1290, 560], [1180, 560]], '#3a3b3a');
  R(c, 742, 500, 40, 250, '#3a3b3a', 8); R(c, 750, 510, 9, 230, '#8b8f8a', 4);
  N(46, (i) => { const k = fr(4 * t + i * 0.618), a = -0.5 - (i % 9) * 0.22, v = 190 + (i * 37) % 180; C(c, 1250 + cos(a) * v * k, y - 50 + sin(a) * v * k + 420 * k * k, 6 * (1 - k * 0.6), al(i % 2 ? '#f3d9a4' : '#c98d52', 1 - k)); });
};
export const G0438HarvesterHead = () => <Scene bg={BG} d={DRAW} />;
