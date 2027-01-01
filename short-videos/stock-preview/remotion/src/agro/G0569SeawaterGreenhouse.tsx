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
const SD = '#f0d2a0', TQ = '#16a3a8', NV = '#16485a';
const BG = (c) => { c.fillStyle = LG(c, 0, 0, 0, 700, '#fbe9c9', '#fdf3df'); c.fillRect(0, 0, W, H); M(c, [[500, 700], [760, 560], [960, 620], [1260, 480], [1560, 590], [1980, 500], [1980, 900], [500, 900]], '#f6dcae'); M(c, [[420, 760], [800, 670], [1200, 710], [1600, 620], [1980, 700], [1980, 900], [420, 900]], '#efcb94'); P(c, [[330, 742], [1930, 742], [1930, 1090], [230, 1090]], '#dfb176'); M(c, [[330, 742], [1000, 738], [1940, 742], [1940, 800], [1000, 792], [400, 806]], '#ecc48c'); N(90, (i) => E(c, 470 + fr(i * 0.618) * 1430, 830 + fr(i * 0.377) * 230, 4 + (i % 4) * 2, 3, al('#b98a52', 0.5))); };
const DRAW = (c, t) => {
  // matahari
  at(c, 1690, 180, 0, 1, () => { N(16, (i) => at(c, 0, 0, i * TAU / 16 + TAU * t / 16 * 2, 1, () => R(c, 100, -6, i % 2 ? 34 : 54, 12, '#f7b53f', 6))); C(c, 0, 0, 80, '#f7b53f'); C(c, 0, 0, 62, '#fbcb62'); });
  // laut
  const sy = (x, a, p, k) => a * sin(x * 0.022 - TAU * k * t + p); [['#5fcfd0', 690, 9, 0, 1], [TQ, 716, 8, 2, 2], ['#0f7f8f', 760, 7, 4, 1]].forEach(([k, y, a, p, q]) => { const e = N(20, (i) => [i * 24 - 20, y + sy(i * 24, a, p, q)]); clip(c, (q) => { [[-10, 600], [470, 600], [445, 735], [220, 1090], [-10, 1090]].forEach((v, i) => (i ? q.lineTo(...v) : q.moveTo(...v))); }, () => P(c, [...e, [480, 1100], [-40, 1100]], k)); }); P(c, [[441, 741], [560, 741], [560, 1090], [220, 1090]], '#dfb176'); N(8, (i) => { const k = fr(t * 2 + i / 8), x = lp(-40, 330, k), y = 800 + (i * 53) % 200; ga(c, sin(PI * k), () => M(c, [[x - 24, y], [x - 8, y - 8], [x + 8, y], [x + 24, y - 6]], null, '#9fe6e6', 5, true)); });
  // paip masuk
  const pipe = (pts, k) => { M0(c, pts, NV, 32); M0(c, pts, k, 20); }; function M0(q, p, k, w) { q.beginPath(); p.forEach((a, i) => (i ? q.lineTo(...a) : q.moveTo(...a))); q.lineJoin = 'round'; pt(q, null, k, w); } const run = (pts, n, v, k, r = 6) => { const ls = pts.slice(1).map((p, i) => hypot(p[0] - pts[i][0], p[1] - pts[i][1])), T = ls.reduce((a, b) => a + b, 0); N(n, (i) => { const u = fr(v * t + i / n); let d = u * T, j = 0; while (j < ls.length - 1 && d > ls[j]) d -= ls[j++]; const q = d / ls[j]; C(c, lp(pts[j][0], pts[j + 1][0], q), lp(pts[j][1], pts[j + 1][1], q), r * min(1, sin(PI * u) * 5), k); }); };
  const p1 = [[190, 860], [540, 860], [540, 346], [665, 346], [665, 392]]; pipe(p1, '#5fcfd0'); run(p1, 24, 3, '#ffffff'); R(c, 400, 826, 78, 68, '#f2784a', 12, NV, 6); at(c, 439, 860, TAU * 4 * t, 1, () => N(4, (i) => at(c, 0, 0, i * PI / 2, 1, () => M(c, [[0, 0], [10, -11], [23, -6], [12, 5]], '#fff'))));
  // rumah
  const X0 = 620, X1 = 1700, GY = 742; P(c, [[X0, GY], [X0, 400], [X0 + 160, 320], [X1 - 120, 320], [X1, 400], [X1, GY]], '#eefaf6'); c.fillStyle = LG(c, X0, 0, X1, 0, al('#5fcfd0', 0.5), al('#bfeee0', 0.25), al('#ffd9a0', 0.4)); c.fillRect(X0, 400, X1 - X0, GY - 400);
  // pad penyejat 1 + titis
  const pad = (x, v) => { R(c, x, 400, 58, GY - 400, '#c98a4a', 4, NV, 6); N(12, (j) => N(3, (i) => M(c, [[x + 6 + i * 17, 412 + j * 27], [x + 15 + i * 17, 420 + j * 27], [x + 6 + i * 17, 432 + j * 27]], null, '#a86a30', 4, true))); N(26, (i) => { const k = fr(v * t + i * 0.618), y = lp(400, GY - 8, k); E(c, x + 9 + fr(i * 0.377) * 40, y, 4, 9, al('#3fc4d6', 0.95)); }); R(c, x - 10, 378, 78, 26, TQ, 8, NV, 6); }; pad(X0 + 16, 3);
  // aliran udara sejuk -> lembap
  N(7, (r) => { const y = 440 + r * 38; N(4, (i) => { const k = fr(t * 2 + i / 4 + r * 0.137), x = lp(X0 + 84, X1 - 190, k), yy = (q) => y + 11 * sin(q * 0.011 + r) ; ga(c, sin(PI * k) * 0.95, () => { const kk = pal(['#2fb8d0', '#7fd6c8', '#f2b060'], k), p = N(7, (m) => [x - 84 + m * 14, yy(x - 84 + m * 14)]); M(c, p, null, kk, 7, true); const e = p[6]; P(c, [[e[0] + 16, e[1]], [e[0] - 5, e[1] - 11], [e[0] - 5, e[1] + 11]], kk); }); }); });
  // tanaman
  R(c, X0 + 90, GY - 36, X1 - X0 - 290, 36, '#8a5a34', 5); N(12, (i) => { const x = X0 + 124 + i * 67, s = 0.07 + 0.05 * wave(t, 3, -i * 0.12), h = [92, 128, 76][i % 3]; at(c, x, GY - 36, s, 1, () => { if (i % 3 === 1) { L(c, 0, 0, 0, -h, '#2f8a4f', 6); N(6, (m) => leaf(c, 0, -16 - m * 19, m % 2 ? -0.5 : PI + 0.5, 38, 11, '#3fa55f')); N(4, (m) => C(c, m % 2 ? 13 : -13, -26 - m * 22, 9, '#f2603f')); } else N(7, (m) => leaf(c, 0, 0, -PI / 2 + (m - 3) * 0.36, h * (1 - abs(m - 3) * 0.08), 13, ['#5fbf6a', '#3fa55f', '#8fd67a'][m % 3])); }); });
  // kondenser: tiub sejuk, titis air tawar ke tangki
  pad(X1 - 190, 2); N(5, (i) => { const x = X1 - 110 + i * 19; L(c, x, 410, x, 660, NV, 11); L(c, x, 410, x, 660, '#8fe0ea', 6); }); N(18, (i) => { const k = fr(3 * t + i * 0.618), x = X1 - 110 + (i % 5) * 19, y = k < 0.5 ? lp(430 + (i * 31) % 160, 664, k * 2) : lp(664, 704, pow((k - 0.5) * 2, 2)); E(c, x, y, 4.5, 7, '#1f8fe0'); }); P(c, [[X1 - 126, 690], [X1 - 14, 690], [X1 - 34, 720], [X1 - 106, 720]], '#8fa9b4', NV, 5);
  P(c, [[X0, GY], [X0, 400], [X0 + 160, 320], [X1 - 120, 320], [X1, 400], [X1, GY]], null, NV, 9); N(4, (i) => L(c, X0 + 270 + i * 170, 320, X0 + 270 + i * 170, 400, NV, 4)); L(c, X0, 400, X1, 400, NV, 6);
  // tangki air tawar bawah tanah + paip balik ke tanaman
  const lv = 918 + 8 * wave(t, 2); pipe([[X1 - 70, 720], [X1 - 70, 880]], '#8fc9f2'); R(c, 1470, 860, 330, 170, '#ffffff', 18, NV, 7); clip(c, (p) => p.roundRect(1478, 868, 314, 154, 12), () => { M(c, [...N(12, (i) => [1470 + i * 30, lv + 5 * sin(i * 0.9 - TAU * 2 * t)]), [1820, 1060], [1450, 1060]], '#3fa4ee'); N(3, (i) => { const k = fr(3 * t + i / 3); E(c, X1 - 70, lv + 4, 90 * k, 13 * k, null, al('#fff', 1 - k), 4); }); }); const p2 = [[1474, 975], [1060, 975], [1060, 790], [760, 790]]; pipe([[1474, 975], [1060, 975], [1060, 782]], '#8fc9f2'); pipe([[760, 775], [1400, 775]], '#8fc9f2'); run([[1474, 975], [1060, 975], [1060, 782]], 14, 2, '#ffffff'); run([[1060, 775], [1400, 775]], 7, 2, '#fff', 5); run([[1060, 775], [760, 775]], 7, 2, '#fff', 5);
};
export const G0569SeawaterGreenhouse = () => <Scene bg={BG} d={DRAW} />;
