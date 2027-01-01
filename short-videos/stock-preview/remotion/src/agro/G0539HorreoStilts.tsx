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
const INK = '#2f3a38';
const hat = (c, pts, a, gap, col, w) => clip(c, (q) => { pts.forEach((p, i) => (i ? q.lineTo(p[0], p[1]) : q.moveTo(p[0], p[1]))); q.closePath(); }, () => { const xs = pts.map((p) => p[0]), ys = pts.map((p) => p[1]), cx = (min(...xs) + max(...xs)) / 2, cy = (min(...ys) + max(...ys)) / 2, r = hypot(max(...xs) - min(...xs), max(...ys) - min(...ys)) / 2; at(c, cx, cy, a, 1, () => { for (let y = -r, i = 0; y < r; y += gap, i++) M(c, N(7, (m) => [-r + m * r / 3, y + 1.6 * sin(m * 1.9 + i)]), null, col, w, true); }); });
const BG = (c) => { c.fillStyle = LG(c, 0, 0, 0, H, '#c9d4d2', '#dfe4da', '#d4dcc4'); c.fillRect(0, 0, W, H); for (let y = 20; y < 560; y += 11) M(c, N(25, (i) => [i * 80, y + 5 * sin(i * 0.7 + y * 0.03) + 3 * sin(i * 1.9 + y)]), null, al('#6f8583', 0.34 - y * 0.0004), 1.6, true);
  const hill = (y, a, f, p, k) => { const q = N(25, (i) => [i * 80, y + a * sin(i * f + p) + a * 0.5 * sin(i * f * 2.3 + p)]); M(c, [...q, [1990, 1100], [-60, 1100]], k); for (let j = 0; j < 9; j++) M(c, q.map(([x, yy]) => [x, yy + 9 + j * 13]), null, al(INK, 0.2), 1.5, true); }; hill(560, 44, 0.35, 1, '#b4c4b4'); hill(640, 34, 0.5, 3, '#9ab38f'); hill(740, 22, 0.3, 0, '#86a574');
  const r = mulberry32(3); N(900, () => { const x = r() * W, y = 800 + r() * 280, l = 8 + r() * 20; L(c, x, y, x + (r() - 0.5) * 9, y - l, al(r() > 0.5 ? '#3f5f3a' : '#dfe9c4', 0.45), 2); }); [[520, 1000, 210, 28], [1700, 1030, 170, 22]].forEach(([x, y, a, b]) => E(c, x, y, a, b, '#a9bcb9', INK, 2));
  // pokok batu
  const X0 = 880, X1 = 1680; [X0 + 60, 1280, X1 - 60].forEach((x) => { const q = [[x - 46, 900], [x - 30, 742], [x + 30, 742], [x + 46, 900]]; P(c, q, '#a9ada2', INK, 4); hat(c, [[x, 742], [x + 30, 742], [x + 46, 900], [x + 4, 900]], 1.3, 7, al(INK, 0.5), 1.7); N(8, (i) => L(c, x - 30 + (i * 17) % 50, 760 + i * 17, x - 20 + (i * 17) % 50, 763 + i * 17, al(INK, 0.6), 2)); M(c, [[x - 88, 742], [x - 70, 718], [x + 70, 718], [x + 88, 742], [x, 752]], '#bcc0b2', INK, 4); });
  P(c, [[X0 - 20, 680], [X1 + 20, 680], [X1 + 20, 720], [X0 - 20, 720]], '#b4b8aa', INK, 4); hat(c, [[X0 - 20, 700], [X1 + 20, 700], [X1 + 20, 720], [X0 - 20, 720]], 0, 5, al(INK, 0.5), 1.6);
  P(c, [[X0, 400], [X1, 400], [X1, 680], [X0, 680]], '#4a3a2c', INK, 4);
  // bumbung
  const rf = [[X0 - 70, 410], [X0 + 90, 236], [X1 - 90, 236], [X1 + 70, 410]]; P(c, rf, '#a8644a', INK, 5); clip(c, (q) => { rf.forEach((p, i) => (i ? q.lineTo(...p) : q.moveTo(...p))); }, () => { for (let j = 0; j < 8; j++) for (let i = -1; i < 46; i++) { const x = X0 - 80 + i * 22 + (j % 2) * 11, y = 244 + j * 22; c.beginPath(); c.arc(x, y, 12, 0, PI); pt(c, ['#b87456', '#a05a40', '#8f5a3c', '#7f8a4f'][(i * 7 + j * 5 + (i * j) % 3) % 9 > 7 ? 3 : (i * 7 + j * 5) % 3], al(INK, 0.8), 2); } }); [[X0 + 90, 236], [X1 - 90, 236]].forEach(([x, y], i) => { P(c, [[x - 9, y], [x - 5, y - 46], [x + 5, y - 46], [x + 9, y]], '#bcc0b2', INK, 3); if (i) { P(c, [[x - 8, y - 46], [x, y - 84], [x + 8, y - 46]], '#bcc0b2', INK, 3); } else C(c, x, y - 56, 13, '#bcc0b2', INK, 3); }); };
const FG = (c) => { grain(c, 0.35); };
const DRAW = (c, t) => {
  const X0 = 880, X1 = 1680;
  // jagung berayun di belakang bilah
  N(22, (i) => { const x = X0 + 30 + i * 35.5, a = 0.13 * wave(t, 2, i * 0.13), l = 60 + (i * 29) % 40; at(c, x, 412, a, 1, () => { L(c, 0, 0, 0, l, '#c9b58a', 4); N(2, (q) => at(c, q * 14 - 7, l, q * 0.24 - 0.12, 1, () => { M(c, [[-10, 0], [-15, 46], [-8, 100], [0, 112], [8, 100], [15, 46], [10, 0]], i % 4 ? '#e9b23c' : '#c9702f', INK, 2.5); N(7, (m) => L(c, -11, 18 + m * 12, 11, 18 + m * 12, al(INK, 0.35), 2)); M(c, [[-8, 2], [-20, -24], [0, -10], [18, -26], [8, 2]], '#e6d9b0', INK, 2); })); }); });
  N(25, (i) => { const x = X0 + 4 + i * 33; if (i % 8 === 0) { P(c, [[x - 14, 400], [x + 20, 400], [x + 20, 682], [x - 14, 682]], '#b4b8aa', INK, 3.5); hat(c, [[x + 4, 400], [x + 20, 400], [x + 20, 682], [x + 4, 682]], 0.2, 7, al(INK, 0.5), 1.6); } else { P(c, [[x - 5, 404], [x + 9, 404], [x + 9, 680], [x - 5, 680]], i % 2 ? '#a8865f' : '#98764f', INK, 2.4); } }); P(c, [[X0, 530], [X1, 530], [X1, 546], [X0, 546]], '#98764f', INK, 2.4);
  // hidrangea
  [[760, 930, 1.1], [1120, 960, 0.9], [1470, 950, 1], [1820, 940, 1.2], [60, 980, 1.2]].forEach(([x, y, s], n) => at(c, x, y, 0.015 * wave(t, 2, n * 0.2), s, () => { N(9, (i) => leaf(c, 0, 30, -PI + i * PI / 8, 105, 24, ['#5f8a52', '#4a7344', '#7aa065'][i % 3], al(INK, 0.6))); N(5, (k) => { const hx = (k - 2) * 46, hy = -40 - (k % 2) * 34; N(17, (i) => { const a = i * 2.4, d = sqrt(i / 17) * 34; C(c, hx + cos(a) * d, hy + sin(a) * d * 0.85, 9.5, [['#8f9fd0', '#a9b6e0', '#c4cdec'], ['#b98ab8', '#cfa6cc', '#e0c4de']][(n + k) % 2][i % 3], al(INK, 0.55), 1.5); }); }); }));
  // riak lopak
  [[520, 1000, 190, 24], [1700, 1030, 150, 18]].forEach(([x, y, a, b], n) => N(8, (i) => { const k = fr(t * 3 + i / 8), px = x + (fr(i * 0.618 + n * 0.3) - 0.5) * a * 1.5, py = y + (fr(i * 0.377) - 0.5) * b; E(c, px, py, 5 + 32 * k, (5 + 32 * k) * 0.25, null, al('#f4f8f4', 0.9 * (1 - k)), 2.4); }));
  // titis dari bumbung
  N(20, (i) => { const x = X0 - 60 + i * 47, k = fr(t * 3 + i * 0.618), y = 414 + 480 * k * k; if (k < 0.92) E(c, x, y, 3, 8 + 8 * k, al('#eef5f4', 0.9), al(INK, 0.5), 1.4); });
  // hujan
  N(240, (i) => { const s = i % 3, v = [5, 6, 7][s], k = fr(t * v + i * 0.7548), x = fr(i * 0.5698) * 2100 - 40 - 90 * k, y = -60 + 1180 * k; L(c, x, y, x - 4 - s * 1.5, y + 34 + s * 16, al(i % 2 ? '#f6faf8' : '#5f7674', 0.28 + s * 0.13), 1.5 + s * 0.6); });
};
export const G0539HorreoStilts = () => <Scene bg={BG} d={DRAW} fg={FG} />;
