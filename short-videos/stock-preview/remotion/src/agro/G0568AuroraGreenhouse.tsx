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
const BG = (c) => { c.fillStyle = LG(c, 0, 0, 0, 780, '#050a24', '#0c1c44', '#173a63'); c.fillRect(0, 0, W, H); const r = mulberry32(17); N(260, () => C(c, r() * W, r() * 640, 0.6 + r() * 1.5, al('#e9f2ff', 0.35 + r() * 0.6))); };
let AU;
const DRAW = (c, t) => {
  // tirai aurora: lajur menegak pada kanvas kecil, dibesarkan halus
  AU ??= mk(480, 190, 1); const g = AU; g.clearRect(0, 0, 480, 190); g.globalCompositeOperation = 'lighter'; [[86, 92, '#3dffa0', '#7a5aff', 0, 1.0], [62, 74, '#58f2c0', '#c04aff', 0.37, 0.75], [112, 68, '#8affa0', '#3fa0ff', 0.7, 0.6]].forEach(([y0, hh, k1, k2, p, am], b) => { for (let x = -4; x < 484; x += 2) { const u = x / 480, fx = x + 12 * sin(u * 9 + TAU * (t + p)) , y = y0 + 23 * sin(u * 5.2 + TAU * (t + p)) + 10 * sin(u * 12.6 - TAU * (t * 2 - p)) , ry = 0.5 + 0.28 * sin(u * 47 + TAU * (2 * t + p) + b) + 0.22 * sin(u * 101 - TAU * 3 * t + b * 2), a = am * (0.25 + 0.75 * ry) * (0.55 + 0.45 * sin(u * 6.5 - TAU * (t - p))), h = hh * (0.55 + 0.5 * ry); const gr = g.createLinearGradient(0, y - h, 0, y + 9); gr.addColorStop(0, al(k2, 0)); gr.addColorStop(0.45, al(k2, 0.26 * a)); gr.addColorStop(0.86, al(k1, 0.6 * a)); gr.addColorStop(1, al(k1, 0)); g.fillStyle = gr; g.fillRect(fx, y - h, 3.4, h + 9); } }); g.globalCompositeOperation = 'source-over';
  c.save(); c.globalCompositeOperation = 'screen'; c.imageSmoothingQuality = 'high'; c.drawImage(AU.canvas, 0, -30, W, 760); c.restore();
  // gunung
  const mt = (pts, k, s) => { P(c, pts, k); for (let i = 1; i < pts.length - 2; i++) { const [x, y] = pts[i]; if (y < pts[i - 1][1] && y < pts[i + 1][1]) P(c, [[x, y], [lp(x, pts[i + 1][0], 0.55), lp(y, pts[i + 1][1], 0.55)], [x + 16, lp(y, pts[i + 1][1], 0.42)], [x - 12, lp(y, pts[i + 1][1], 0.66)], [lp(x, pts[i - 1][0], 0.4), lp(y, pts[i - 1][1], 0.4)]], s); } }; mt([[-20, 720], [150, 560], [300, 650], [520, 500], [720, 650], [930, 580], [1100, 660], [1370, 480], [1600, 640], [1760, 560], [1940, 660], [1940, 800], [-20, 800]], '#1a3a66', '#5f8fb8');
  // salji tanah memantul aurora
  c.fillStyle = '#5a80b0'; M(c, [[-60, 740], [300, 712], [700, 736], [1150, 706], [1600, 734], [1980, 708], [1980, 1140], [-60, 1140]], LG(c, 0, 700, 0, H, '#7fa9cf', '#4f76ab', '#2f4f86')); c.save(); c.globalCompositeOperation = 'screen'; N(7, (i) => { const x = 130 + i * 280; at(c, x + 50 * wave(t, 1, i * 0.2), 800 + (i % 3) * 60, 0, [1, 0.2], () => glow(c, 0, 0, 260, i % 2 ? '#8a5aff' : '#3dffa0', 0.3 + 0.16 * wave(t, 1, i * 0.27))); }); c.restore();
  // rumah kaca
  const gh = (x, y, w, h, p) => { const b = 0.85 + 0.15 * wave(t, 1, p), d = w * 0.34, rf = h * 0.62; at(c, x + w / 2, y + 20, 0, [1, 0.24], () => glow(c, 0, 0, w * 1.05, '#ffb84a', 0.75 * b)); P(c, [[x + w, y], [x + w + d, y - d * 0.36], [x + w + d, y - h - d * 0.36], [x + w + d - w * 0.5, y - h - rf - d * 0.36], [x + w * 0.5, y - h - rf], [x + w, y - h]], LG(c, x + w, y - h, x + w + d, y, '#ffcf70', '#d9843a')); P(c, [[x, y], [x, y - h], [x + w / 2, y - h - rf], [x + w, y - h], [x + w, y]], LG(c, 0, y - h - rf, 0, y, '#ffe9a8', '#ffc65a', '#f09a3a')); N(6, (i) => { const px = x + (i + 0.5) * w / 6, hh = h * (0.5 + 0.22 * sin(i * 2.4 + p * 9)); N(5, (m) => leaf(c, px, y, -PI / 2 + (m - 2) * 0.45 + 0.04 * wave(t, 2, i * 0.2), hh, w * 0.04, m % 2 ? '#2f7a4a' : '#1f5a3c')); }); const k = '#26406a'; N(5, (i) => { const u = i / 4, xx = x + u * w; L(c, xx, y, xx, y - h - rf * (1 - abs(u - 0.5) * 2), k, i % 4 ? 4 : 7); }); L(c, x, y - h, x + w, y - h, k, 6); L(c, x, y - h * 0.5, x + w, y - h * 0.5, k, 3.5); P(c, [[x, y - h], [x + w / 2, y - h - rf], [x + w, y - h]], null, k, 8, true); N(3, (i) => { const u = (i + 1) / 3; L(c, x + w + d * u, y - d * 0.36 * u, x + w + d * u, y - h - d * 0.36 * u, k, 4); L(c, x + w + d * u, y - h - d * 0.36 * u, x + w / 2 + d * u, y - h - rf - d * 0.36 * u, k, 4); }); P(c, [[x + w / 2 - 6, y - h - rf + 4], [x + w / 2 + d, y - h - rf - d * 0.36 - 8], [x + w * 0.72 + d, y - h - rf * 0.56 - d * 0.36], [x + w * 0.76, y - h - rf * 0.5]], '#dfeaff'); L(c, x + w, y - h, x + w + d, y - h - d * 0.36, k, 6); M(c, [[x - 30, y + 12], [x + w * 0.3, y - 7], [x + w, y + 2], [x + w + d + 20, y - d * 0.3], [x + w + d + 26, y - d * 0.1], [x + w * 0.6, y + 22]], '#a9c8e6');
    N(7, (i) => { const q = fr(t * 2 + i / 7 + p), sx = x + w * 0.5 + d * 0.5 + 40 * q + 10 * sin(q * 7); C(c, sx, y - h - rf - d * 0.2 - 130 * q, 9 + 26 * q, al('#dfeaff', 0.2 * ss(0, 0.15, q) * (1 - q))); }); };
  gh(1240, 800, 190, 74, 0.5); gh(300, 815, 220, 84, 0.1); gh(720, 850, 300, 112, 0.3); gh(1420, 920, 330, 124, 0.7);
  // pokok cemara
  [[90, 860, 190], [190, 900, 240], [600, 800, 120], [1130, 820, 130], [1830, 860, 210], [1900, 940, 270], [30, 980, 290]].forEach(([x, y, h], n) => { N(6, (i) => { const u = i / 6, yy = y - h * u * 0.86, w = h * 0.27 * (1 - u * 0.85); P(c, [[x - w, yy], [x, yy - h * 0.3], [x + w, yy], [x, yy + h * 0.035]], '#122c4f'); P(c, [[x - w, yy], [x, yy - h * 0.3], [x - w * 0.12, yy - h * 0.1]], '#9fc4e6'); }); });
  // kilau salji
  N(150, (i) => { const x = fr(i * 0.618) * W, y = 745 + pow(fr(i * 0.377), 1.2) * 330, s = max(0, sin(TAU * ((2 + i % 3) * t + i * 0.7))); if (s < 0.3) return; const z = 2 + (i % 4) * 1.6; ga(c, pow(s, 3), () => { L(c, x - z * 2, y, x + z * 2, y, '#fff', 1.6); L(c, x, y - z * 2, x, y + z * 2, '#fff', 1.6); }); });
};
export const G0568AuroraGreenhouse = () => <Scene bg={BG} d={DRAW} />;
