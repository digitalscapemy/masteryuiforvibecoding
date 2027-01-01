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
const K = '#33241a', PA = '#f1e4c8';
const BG = (c) => { c.fillStyle = PA; c.fillRect(0, 0, W, H); c.fillStyle = RG(c, 1100, 500, 1300, al('#fff6df', 0.9), al('#e2cda3', 0.2), al('#b9935c', 0.55)); c.fillRect(0, 0, W, H); const r = mulberry32(3); for (let y = 905; y < H; y += 9) { let x = -20; while (x < W) { const l = 60 + r() * 240; L(c, x, y + r() * 3, x + l, y + r() * 3, al(K, 0.5), 1 + (y - 900) / 90); x += l + r() * 50; } } L(c, 0, 900, W, 900, K, 4); for (let i = 0; i < 90; i++) { const y = 20 + i * 9.7; L(c, 0, y, 260 - 120 * sin(i * 0.05) + r() * 90, y, al(K, 0.13), 1.5); } grain(c, 0.5); };
const hatchCyl = (c, x, y, w, h, off) => { R(c, x, y, w, h, '#f6ecd6', 8, K, 5); clip(c, (q) => q.roundRect(x, y, w, h, 8), () => { for (let i = 0; i < 40; i++) { const u = i / 40, yy = y + h * (0.5 - 0.5 * cos(PI * u)), d = abs(u - 0.33); L(c, x, yy, x + w, yy, K, 0.6 + 4.6 * pow(d * 1.45, 1.6)); } N(26, (i) => { const u = fr((i + off) / 26), yy = y + h * (0.5 - 0.5 * cos(PI * u)); L(c, x, yy, x + w, yy, al(K, 0.55), 5 * sin(PI * u)); }); }); };
const gear = (c, x, y, r, n, a) => { const p = []; N(n * 4, (i) => { const q = a + (i / (n * 4)) * TAU, e = i % 4 < 2 ? r : r * 0.86; p.push([x + cos(q) * e, y + sin(q) * e]); }); P(c, p, '#f3e6c9', K, 5); C(c, x, y, r * 0.72, null, K, 3); N(28, (i) => { const q = a + (i / 28) * TAU; L(c, x + cos(q) * r * 0.74, y + sin(q) * r * 0.74, x + cos(q) * r * 0.84, y + sin(q) * r * 0.84, K, 2); }); N(5, (i) => at(c, x, y, a + (i * TAU) / 5, 1, () => { P(c, [[r * 0.16, -r * 0.08], [r * 0.71, -r * 0.05], [r * 0.71, r * 0.05], [r * 0.16, r * 0.08]], '#f3e6c9', K, 3); L(c, r * 0.2, r * 0.03, r * 0.7, r * 0.02, K, 3); })); C(c, x, y, r * 0.2, '#e8d6b0', K, 4); C(c, x, y, r * 0.08, K); };
const DRAW = (c, t) => {
  const V = 2 * 340 * t; // gerak kepingan
  // kepingan masuk (kiri) tebal, keluar (kanan bawah) berusuk
  const sheetY = 520; N(1, () => { const p = [[-40, 430], [350, 455], [640, sheetY - 20], [760, sheetY - 6]], q = [[760, sheetY + 8], [620, sheetY + 34], [340, 520], [-40, 500]]; M(c, [...p, ...q], '#fbf3df', K, 5); N(40, (i) => { const u = fr(i / 40 + t); const x = -40 + u * 790, y = 492 + (x < 340 ? (x + 40) * 0.05 : 20 + (x - 340) * 0.04); L(c, x, y - 4, x + 15, y + 2, al(K, 0.6), 2.5); }); });
  // rangka
  [[700, 300]].forEach(([x, y]) => { P(c, [[x - 20, 900], [x + 30, y], [x + 520, y], [x + 570, 900], [x + 500, 900], [x + 460, y + 70], [x + 90, y + 70], [x + 50, 900]], '#f0e2c2', K, 6); for (let i = 0; i < 26; i++) { L(c, x + 470 + i * 3.4, y + 90 + i * 31 * 0.2, x + 506 + i * 2.2, 895, al(K, 0.45), 2); } });
  const turn = fr(0) + t * 2; hatchCyl(c, 770, 380, 410, 138, 26 * t); hatchCyl(c, 770, 530, 410, 138, 26 * (1 - fr(t)));
  // kepingan keluar
  const P2 = (u) => [780 + 400 * 0 + 0, 0]; const ex = 1180; M(c, [[790, 519], [1200, 519], [1390, 560], [1500, 700], [1530, 880], [1440, 880], [1420, 730], [1340, 620], [1190, 560], [790, 531]], '#fbf3df', K, 4);
  N(34, (i) => { const u = fr(i / 34 + 2 * t); const path = [[1190, 520, 1190, 556], [1310, 536, 1270, 588], [1400, 572, 1345, 628], [1462, 640, 1398, 690], [1500, 720, 1422, 745], [1522, 820, 1436, 830], [1530, 878, 1440, 880]]; const q = u * 6, j = min(floor(q), 5), f = q - j, a = path[j], b = path[j + 1]; L(c, lp(a[0], b[0], f) - 3, lp(a[1], b[1], f) + 4, lp(a[2], b[2], f) + 4, lp(a[3], b[3], f) - 3, K, 3.5); });
  N(4, (i) => R(c, 1400 - i * 4, 884 - i * 13 + 13, 190 + i * 6, 12, '#fbf3df', 5, K, 3));
  gear(c, 1235, 449, 92, 18, TAU * t); gear(c, 1235, 599, 76, 15, -TAU * t * 1.0 + 0.1);
  // skru atas + roda engkol
  [850, 1100].forEach((x) => { R(c, x - 12, 210, 24, 170, '#f3e6c9', 3, K, 4); N(13, (i) => L(c, x - 12, 220 + i * 7, x + 12, 226 + i * 7, K, 2.5)); R(c, x - 46, 196, 92, 20, '#f3e6c9', 8, K, 4); });
  const a = TAU * t; at(c, 1235, 449, a, 1, () => { P(c, [[-16, -14], [210, -9], [210, 9], [-16, 14]], '#efe0bd', K, 5); L(c, 10, 6, 200, 4, K, 3); }); const hx = 1235 + cos(a) * 205, hy = 449 + sin(a) * 205; R(c, hx - 20, hy - 20, 92, 40, '#e0c794', 16, K, 5); N(5, (i) => L(c, hx - 8 + i * 4, hy + 2 + i * 3.4, hx + 66, hy + 2 + i * 3.4, K, 1.8)); C(c, 1235, 449, 22, '#f3e6c9', K, 5);
  // besen titisan
  E(c, 960, 905, 210, 30, '#efe0bd', K, 5); N(7, (i) => { const k = fr(2 * t + i / 7), x = 820 + i * 46; E(c, x, 670 + k * k * 225, 4, 8, '#fff', K, 2); });
};
export const G0409LatexMangle = () => <Scene bg={BG} d={DRAW} />;
