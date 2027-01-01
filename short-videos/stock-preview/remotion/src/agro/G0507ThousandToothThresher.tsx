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
const IN = '#23365c', PP = '#f2e6c9', ST = '#e0ad4c';
const BG = (c) => { c.fillStyle = LG(c, 0, 0, 0, 640, '#3f6f9c', '#a9c4bf', '#f2dfb5', PP); c.fillRect(0, 0, W, H); const hill = (y, a, f, k) => { const g = N(65, (i) => [i * 30, y + a * sin(i * 0.1 * f + y) + a * 0.4 * sin(i * 0.27 * f)]); P(c, [[-10, H], ...g, [W + 10, H]], k, IN, 5); return g; }; hill(430, 46, 1, '#7fa0a8'); const g2 = hill(530, 36, 1.3, '#c9683a'); N(48, (i) => { const p = g2[floor(i * 1.34)]; N(4, (q) => C(c, p[0] + (q - 1.5) * 15, p[1] + 20 + (q % 2) * 15 + (i * 7) % 26, 15, ['#d9502e', '#e98a3a', '#b8412a'][(i + q) % 3], IN, 2)); }); [[260, 640], [520, 655]].forEach(([x, y]) => { P(c, [[x - 92, y], [x - 92, y - 62], [x + 92, y - 62], [x + 92, y]], '#8a5a3a', IN, 5); P(c, [[x - 134, y - 52], [x - 56, y - 168], [x + 56, y - 168], [x + 134, y - 52]], '#b9924e', IN, 5); N(12, (i) => L(c, x - 50 + i * 9, y - 164, x - 122 + i * 22, y - 56, al(IN, 0.5), 2.5)); R(c, x - 62, y - 184, 124, 20, '#7a4e2c', 6, IN, 4); R(c, x - 20, y - 46, 40, 46, IN); }); c.fillStyle = '#dcc48a'; P(c, [[0, 650], ...N(50, (i) => [i * 40, 650 + 5 * sin(i * 1.1)]), [W, H], [0, H]], '#dcc48a', IN, 5); N(46, (i) => { const y = 680 + i * 8.7; L(c, (i * 331) % W, y, (i * 331) % W + 130 + (i * 53) % 200, y, al(IN, 0.16), 3); }); };
const FG = (c) => { for (let i = 0; i < 200; i++) L(c, 0, i * 5.5, W, i * 5.5 + 3 * sin(i), al('#4a3418', 0.05), 2); grain(c, 0.25); R(c, 12, 12, W - 24, H - 24, null, 0, IN, 8); };
const DRAW = (c, t) => {
  const n = 2, f = fr(t * n), X = 1180, Y = 560, pull = ss(0.3, 0.72, f), lower = ss(0.12, 0.28, f), rise = ss(0.78, 0.98, f); // ikat turun ke sikat, ditarik ke kiri bawah, naik semula penuh
  // tikar + longgokan padi
  P(c, [[760, 900], [1640, 900], [1740, 1020], [680, 1020]], '#cfae66', IN, 5); N(20, (i) => L(c, 776 + i * 44, 902, 702 + i * 52, 1018, al(IN, 0.25), 3)); P(c, [[900, 960], [1060, 880], [1240, 858], [1420, 886], [1560, 962], [1240, 990]], '#f0cf7a', IN, 5); N(70, (i) => { const u = fr(i * 0.618) * 2 - 1, x = 1235 + u * 290, y = 972 - (1 - u * u) * 92 * fr(i * 0.377); at(c, x, y, i, 1, () => E(c, 0, 0, 9, 4, i % 2 ? '#fff0c0' : '#dca94a', IN, 1.8)); });
  // kaki rangka belakang
  [[X + 250, 0], [X - 130, 1]].forEach(([x]) => P(c, [[x - 15, Y + 10], [x + 15, Y + 10], [x + 88, 930], [x + 56, 930]], '#7a4e2c', IN, 5));
  // ikat padi
  const hx = lp(lp(X - 30, X - 30, lower), X - 400, pull) + (rise * 370), hy = lp(lp(Y - 210, Y - 40, lower), Y + 150, pull) - rise * 360, a = lp(lp(-0.5, 0.15, lower), -0.18, pull) - rise * 0.32, full = f < 0.3 ? 1 : 1 - ss(0.32, 0.7, f) * 0.95, ff = rise > 0.5 ? 1 : full; at(c, hx, hy, a, 1, () => { N(15, (i) => { const q = (i - 7) / 7, ex = 320 - abs(q) * 22, ey = q * 84 + 26 * sin(i) + 40 * (0.5 - a); M(c, [[-270, q * 32], [0, q * 22], [170, q * 50], [ex, ey]], null, IN, 11, true); M(c, [[-270, q * 32], [0, q * 22], [170, q * 50], [ex, ey]], null, i % 2 ? ST : '#f0cd7c', 6, true); N(6, (m) => { const u = m / 5, gx = 176 + u * 150, gy = lp(q * 50, ey, u); if ((m + i * 0.3) / 7 > ff) return; [-1, 1].forEach((s) => at(c, gx, gy + s * 5, s * 0.5, 1, () => E(c, 9, 0, 11, 5, i % 2 ? '#fff0c0' : '#e8b85a', IN, 2))); }); }); R(c, -96, -38, 30, 76, '#a8402a', 6, IN, 5); });
  // sikat besi
  P(c, [[X - 200, Y + 20], [X + 320, Y + 20], [X + 320, Y + 64], [X - 200, Y + 64]], '#a8703c', IN, 6); N(5, (i) => L(c, X - 180 + i * 100, Y + 36, X - 110 + i * 100, Y + 36, al(IN, 0.5), 3)); N(21, (i) => { const x = X - 176 + i * 24; P(c, [[x - 6, Y + 22], [x + 6, Y + 22], [x + 2 - 16, Y - 92], [x - 2 - 16, Y - 92]], '#c9d3d6', IN, 3.5); }); [[X + 300, 0], [X - 180, 1]].forEach(([x, m]) => P(c, [[x - 18, Y + 60], [x + 16, Y + 60], [x + (m ? -46 : 56), 950], [x + (m ? -84 : 20), 950]], '#a8703c', IN, 6)); P(c, [[X - 214, Y + 250], [X + 330, Y + 250], [X + 338, Y + 276], [X - 222, Y + 276]], '#8a5a30', IN, 5);
  // bijirin jatuh
  const act = win(f, 0.3, 0.38, 0.68, 0.78); N(54, (i) => { const k = fr(t * 8 + i * 0.618), x = X - 150 + fr(i * 0.377) * 430 + 20 * k, y = Y + 70 + k * k * 320; ga(c, act * (k < 0.95 ? 1 : 0), () => at(c, x, y, i + k * 6, 1, () => E(c, 0, 0, 10, 4.5, i % 2 ? '#fff0c0' : '#e8b85a', IN, 2))); });
  N(6, (i) => { const k = fr(t + i / 6), x = 200 + i * 300 + 90 * sin(TAU * (k + i * 0.3)), y = -30 + k * 1150; at(c, x, y, TAU * k * 2 + i, [1, 0.4 + 0.6 * abs(cos(TAU * k * 2))], () => { P(c, N(10, (m) => { const r = m % 2 ? 9 : 24, e = m * 0.628; return [cos(e) * r, sin(e) * r]; }), i % 2 ? '#d9502e' : '#e98a3a', IN, 3); }); });
};
export const G0507ThousandToothThresher = () => <Scene bg={BG} d={DRAW} fg={FG} />;
