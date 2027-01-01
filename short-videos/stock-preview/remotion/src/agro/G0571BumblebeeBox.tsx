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
const IK = '#4a3222';
const BG = (c) => { c.fillStyle = LG(c, 0, 0, 0, H, '#d6f2d9', '#eef9d9', '#fdf7d2'); c.fillRect(0, 0, W, H); N(11, (i) => { L(c, i * 200 - 40, 0, i * 200 - 40, 900, al('#ffffff', 0.7), 10); }); [150, 420].forEach((y) => L(c, 0, y, W, y, al('#ffffff', 0.7), 8)); N(26, (i) => { const x = i * 78 - 20, h = 250 + (i * 67) % 190; M(c, [[x - 42, 920], [x - 34, 920 - h * 0.6], [x, 920 - h], [x + 36, 920 - h * 0.58], [x + 42, 920]], i % 2 ? '#bfe5b4' : '#aedba8'); }); P(c, [[-10, 900], [W + 10, 900], [W + 10, H], [-10, H]], '#e6c48f'); L(c, 0, 900, W, 900, '#cfa76a', 7); N(30, (i) => E(c, (i * 173) % W, 930 + (i * 41) % 130, 20, 6, '#d9b27a')); };
const FL = [[1020, 330], [1310, 250], [1180, 520], [1480, 440], [1730, 330], [1640, 610], [1390, 690]];
const DRAW = (c, t) => {
  const HX = 400, HY = 660;
  const flower = (x, y, s, a) => at(c, x, y, a, s, () => { M(c, [[0, -60], [10, -40], [0, -16]], null, '#4f8f3f', 10, true); N(5, (i) => at(c, 0, 0, i * TAU / 5 + 0.3, 1, () => { M(c, [[0, 0], [17, -19], [52, -17], [67, 0], [50, 17], [17, 17]], '#ffdb3a', IK, 4); L(c, 14, 0, 44, 0, '#f2b51f', 4); })); N(5, (i) => at(c, 0, 0, i * TAU / 5 + 0.9, 1, () => leaf(c, 8, 0, 0, 30, 6, '#6fb04a', null))); C(c, 0, 0, 15, '#f29a1f', IK, 4); });
  // pokok tomato: batang dan daun
  [[1130, 0.1], [1440, 0.4], [1700, 0.7]].forEach(([x, p], n) => { const st = N(9, (i) => [x + 30 * sin(i * 0.9 + n * 2) + 5 * i * wave(t, 1, p) * 0.5, 905 - i * 104]); M(c, st, null, IK, 26, true); M(c, st, null, '#6fb04a', 17, true); N(8, (i) => { const [a, b] = st[i + 1], d = (i + n) % 2 ? 1 : -1, s = 0.05 * wave(t, 2, i * 0.1 + p); at(c, a, b, (d > 0 ? -0.1 : PI + 0.1) + s, 1, () => { M(c, [[0, 0], [50, -8], [112, 6]], null, IK, 10, true); M(c, [[0, 0], [50, -8], [112, 6]], null, '#6fb04a', 5, true); N(3, (m) => [-1, 1].forEach((e) => leaf(c, 30 + m * 32, 0, e * 0.95, 48, 16, m % 2 ? '#7cc252' : '#8fd062', '#5a9a3f'))); leaf(c, 108, 4, 0, 52, 18, '#9fdc70', '#5a9a3f'); }); }); });
  [[1240, 640, 31, '#a9d65a'], [1290, 655, 27, '#bfe06a'], [1560, 300, 30, '#a9d65a'], [1790, 540, 34, '#f2643a'], [1745, 575, 29, '#f28a3a'], [1065, 760, 33, '#f2643a']].forEach(([x, y, r, k], i) => { const yy = y + 3 * wave(t, 2, i * 0.2); L(c, x, yy - r - 24, x, yy - r + 4, '#4f8f3f', 7); C(c, x, yy, r, k, IK, 5); E(c, x - r * 0.35, yy - r * 0.36, r * 0.26, r * 0.15, al('#fff', 0.8), null, 0, -0.5); N(5, (m) => leaf(c, x, yy - r + 3, -PI / 2 + (m - 2) * 0.7, 20, 5, '#4f8f3f')); });
  // kotak
  E(c, HX + 20, 905, 260, 22, al(IK, 0.2)); R(c, HX - 200, 560, 400, 340, '#d9a566', 14, IK, 8); R(c, HX + 120, 564, 76, 332, '#c48f50', 10); P(c, [[HX - 216, 562], [HX - 176, 490], [HX + 176, 490], [HX + 216, 562]], '#e6b87c', IK, 8); R(c, HX - 30, 490, 60, 410, al('#f4d9a4', 0.75)); N(4, (i) => C(c, HX - 148 + i * 18, 610, 5, IK)); at(c, HX - 112, 790, 0, 1, () => { [[0, 0], [44, 0], [22, 38], [-22, 38]].forEach(([x, y]) => P(c, N(6, (i) => [x + 25 * cos(i * TAU / 6 + PI / 6), y + 25 * sin(i * TAU / 6 + PI / 6)]), '#f6c64a', IK, 5)); });
  C(c, HX + 40, HY + 6, 52, IK); C(c, HX + 40, HY + 6, 42, '#6a4524'); R(c, HX - 26, HY + 58, 132, 20, '#e6b87c', 8, IK, 6);
  // bunga
  FL.forEach(([x, y], i) => flower(x, y, 1 + 0.03 * wave(t, 3, i * 0.2), 0.09 * wave(t, 2, i * 0.17)));
  // lebah: pergi, hinggap, balik. tujuh ekor, satu setiap bunga
  const bee = (x, y, a, d, s, p, land) => at(c, x, y, a, [s * d, s], () => { const f = sin(TAU * (land ? 30 : 60) * t + p * 9); [[-4, -38, -0.45], [20, -38, 0.3]].forEach(([wx, wy, wa], i) => at(c, wx, -26, wa + f * 0.28, 1, () => E(c, 0, -24, 17, 30, al('#eef8ff', 0.9), IK, 4))); M(c, [[-52, 0], [-44, -27], [-8, -37], [30, -31], [44, -6], [34, 22], [0, 33], [-38, 24]], '#ffcf3a', IK, 6); clip(c, (q) => q.ellipse(-4, -2, 47, 32, 0, 0, TAU), () => { R(c, -26, -50, 19, 100, IK); R(c, 6, -50, 17, 100, IK); R(c, -60, -50, 19, 100, '#fff7e4'); }); C(c, 42, -2, 25, '#5a3d28', IK, 6); E(c, 50, -6, 6.5, 8.5, '#fff'); C(c, 52, -5, 4, IK); E(c, 40, 7, 6, 4, '#f28a7a'); M(c, [[48, 9], [54, 13], [60, 9]], null, '#fff', 3, true); M(c, [[44, -24], [54, -42], [66, -44]], null, IK, 4.5, true); C(c, 67, -44, 5, IK); N(3, (i) => L(c, -16 + i * 15, 29, -19 + i * 15, 42, IK, 4.5)); if (land) C(c, -8, 38, 9, '#ffe27a', IK, 3); });
  const hv = [HX + 40, HY + 6]; FL.forEach(([fx, fy], i) => { const q = fr(t + i * 0.1429 + 0.06), go = ss(0.03, 0.34, q), ba = ss(0.55, 0.88, q); if (q < 0.03 || q > 0.88) return; const u = go - ba, [tx, ty] = [fx - 8, fy - 44]; const bx = lp(hv[0], tx, u), ar = q < 0.5 ? -130 - i * 14 : 70 + (i % 3) * 30, by = lp(hv[1], ty, u) + ar * sin(PI * u) + (u > 0.02 && u < 0.98 ? 15 * sin(u * 26) : 0), land = u > 0.985, sc = (0.35 + 0.5 * ss(0, 0.12, u)); // titik-titik laluan
    N(9, (m) => { const v = q < 0.5 ? u - 0.025 - m * 0.022 : u + 0.025 + m * 0.022; if (v < 0.02 || v > 0.97 || land) return; C(c, lp(hv[0], tx, v), lp(hv[1], ty, v) + ar * sin(PI * v) + 15 * sin(v * 26), 3.4, al(IK, 0.42 * (1 - m / 9))); }); bee(bx, by, land ? 0.1 * wave(t, 6, i * 0.2) : 0.12 * sin(u * 26 + 1), q < 0.5 ? 1 : -1, sc, i, land); if (land) N(6, (m) => { const k = fr(8 * t + m / 6); C(c, tx + (m - 2.5) * 17, ty + 46 + 46 * k, 3.5, al('#f2b51f', 1 - k)); }); });
};
export const G0571BumblebeeBox = () => <Scene bg={BG} d={DRAW} />;
