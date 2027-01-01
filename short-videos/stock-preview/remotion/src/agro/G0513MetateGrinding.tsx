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
const past = (c, r, n, x0, y0, w, h, ks, a, l, lw, op) => N(n, () => { const x = x0 + r() * w, y = y0 + r() * h, q = a + (r() - 0.5) * 0.5, e = l * (0.5 + r()); L(c, x, y, x + cos(q) * e, y + sin(q) * e, al(ks[floor(r() * ks.length)], op), lw * (0.5 + r())); });
const BG = (c) => { const r = mulberry32(3); c.fillStyle = '#c9714a'; c.fillRect(0, 0, W, H); past(c, r, 3000, -60, -20, W + 60, H, ['#d98a5f', '#b85f3a', '#e3a077', '#a8502f'], -0.1, 100, 12, 0.4); c.fillStyle = '#f0c46a'; P(c, [[0, 0], [W, 0], [W, 150], [0, 190]], '#eab558'); past(c, r, 420, -40, 0, W, 160, ['#f7d98a', '#d99a3f'], 0.02, 90, 11, 0.5); N(16, (i) => { const x = 40 + i * 126; P(c, [[x - 40, 120], [x, 60], [x + 40, 120], [x, 178]], ['#2f8f8a', '#c9432f', '#3f4f9f'][i % 3]); past(c, r, 24, x - 24, 84, 48, 66, ['#ffffff', '#1f2f5a'], 0.8, 18, 5, 0.3); });
  // bakul jagung + tembikar di kiri belakang
  E(c, 350, 560, 250, 40, al('#5a2a1a', 0.45)); P(c, [[130, 400], [570, 400], [510, 560], [190, 560]], '#c9954a'); past(c, r, 320, 150, 410, 390, 140, ['#e8bd74', '#a8742f', '#f2d49a'], 0.05, 40, 10, 0.7); N(5, (i) => { const x = 190 + i * 76, a = -1.2 + i * 0.2; at(c, x, 400, a, 1, () => { M(c, [[-20, 32], [40, 36], [150, 12], [160, 0], [150, -12], [40, -36], [-20, -32]], '#e6dcb0'); for (let p = 0; p < 11; p++) for (let q = 0; q < 5; q++) E(c, 24 + p * 12, -24 + q * 12, 7, 6, ['#3a4a9a', '#5a6fc9', '#2a2f6a', '#7f5aa8'][(p * 3 + q) % 4]); M(c, [[-30, 0], [20, -48], [66, -40], [10, 0]], '#9fb56a'); M(c, [[-30, 0], [20, 48], [66, 40], [10, 0]], '#8aa355'); }); }); past(c, r, 90, 170, 250, 400, 140, ['#ffffff', '#1f2f5a'], -1.1, 26, 5, 0.25); };
const FG = (c) => grain(c, 0.6);
const DRAW = (c, t) => {
  const r = mulberry32(9), s = -cos(TAU * 3 * t), f = fr(3 * t); // gerak menolak: -1 atas, 1 bawah
  const A = [820, 500], B = [1560, 800], nx = -(B[1] - A[1]), ny = B[0] - A[0], ln = hypot(nx, ny), ux = nx / ln, uy = ny / ln, hw = 165; // permukaan condong
  E(c, 1230, 920, 560, 74, al('#5a2314', 0.5));
  [[880, 640, 860], [1180, 760, 940], [1500, 830, 950]].forEach(([x, y, b], i) => { P(c, [[x - 54, y], [x + 54, y], [x + 30, b], [x - 30, b]], '#4f4a52'); past(c, r, 60, x - 44, y, 76, b - y - 10, ['#6f6a74', '#37333b', '#8a8490'], PI / 2, 30, 10, 0.6); });
  // gelendong tepung di hujung bawah
  const sl = (u, v) => [lp(A[0], B[0], u) + ux * hw * v * (1 - 0) * -0.55 + 0, lp(A[1], B[1], u) + uy * hw * v * 0.55 - 46 * sin(PI * u) * -1 * 0.5]; const top = [...N(15, (i) => sl(i / 14, -1)), ...N(15, (i) => sl(1 - i / 14, 1))]; P(c, top.map(([x, y]) => [x, y + 62]), '#37333b'); past(c, r, 130, 830, 640, 740, 210, ['#5f5a66', '#28252b'], 0.38, 46, 11, 0.45); P(c, top, '#77717d'); clip(c, (q) => top.forEach((p, i) => (i ? q.lineTo(...p) : q.moveTo(...p))), () => { past(c, r, 620, 740, 430, 880, 480, ['#8f8996', '#5f5a66', '#a39dab', '#4a454f'], 0.38, 44, 10, 0.5); N(120, () => { const p = sl(r(), r() * 2 - 1); E(c, p[0], p[1], 3 + r() * 6, 2 + r() * 3, al('#37333b', 0.6)); });
    // jagung di atas, tepung biru di bawah
    N(240, (i) => { const u = pow(r(), 0.8), v = (r() * 2 - 1) * 0.72, p = sl(0.3 + u * 0.68, v); E(c, p[0], p[1], 20 * (0.4 + u), 9 * (0.4 + u), al(['#8f9fd9', '#6f82c9', '#b3bfe6'][i % 3], 0.35 + 0.4 * u)); }); });
  const mu = 0.47 + 0.27 * s, mp = sl(mu, 0); N(46, (i) => { const u0 = 0.05 + r() * 0.34, v = (r() * 2 - 1) * 0.7, p = sl(min(u0, mu - 0.08), v), j = 4 * sin(TAU * 6 * t + i); E(c, p[0] + j, p[1] - 6, 11, 9, ['#3a4a9a', '#5a6fc9', '#2a2f6a', '#7f5aa8'][i % 4]); E(c, p[0] + j - 3, p[1] - 9, 4, 3, al('#fff', 0.6)); });
  // mano
  at(c, mp[0], mp[1] - 34, atan2(uy * 0.55, ux * -0.55) + 0, 1, () => { M(c, [[-250, -4], [-236, -38], [-120, -50], [120, -50], [236, -38], [250, -4], [236, 30], [120, 42], [-120, 42], [-236, 30]], '#4f4a52'); const q = mulberry32(5); past(c, q, 210, -236, -44, 440, 74, ['#8f8996', '#6f6a74', '#a8a2b0', '#37333b'], 0.0 + 0.1 * s, 50, 10, 0.6); past(c, q, 30, -190, -40, 320, 14, ['#cfcad6'], 0, 60, 8, 0.6); });
  // tepung jatuh ke mangkuk
  N(54, (i) => { const k = fr(4 * t + i * 0.618), p = sl(1, (fr(i * 0.377) * 2 - 1) * 0.5); C(c, p[0] + 16 + 30 * k, p[1] + 10 + k * k * 110, 5.5 * (1 - k * 0.4), al(['#8f9fd9', '#b3bfe6'][i % 2], 0.9 * (0.5 + 0.5 * s) + 0.1)); });
  E(c, 1670, 960, 210, 40, al('#5a2314', 0.4)); P(c, [[1490, 880], [1850, 880], [1790, 980], [1550, 980]], '#2f8f8a'); past(c, r, 90, 1520, 886, 290, 84, ['#57b5ae', '#1f6a66'], 0.05, 40, 10, 0.5); E(c, 1670, 880, 180, 36, '#1f6a66'); M(c, [[1510, 882], [1590, 850], [1670, 826 + 4 * s], [1750, 850], [1830, 882], [1670, 906]], '#9fade0'); past(c, r, 70, 1540, 842, 250, 46, ['#c9d2f0', '#7f90cf'], 0.1, 34, 8, 0.6);
};
export const G0513MetateGrinding = () => <Scene bg={BG} d={DRAW} fg={FG} />;
