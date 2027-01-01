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
const BG = (c) => { c.fillStyle = '#12141f'; c.fillRect(0, 0, W, H); const r = mulberry32(31); N(210, () => { const x = r() * W, y = r() * 720, s = r(); if (s > 0.93) { P(c, [[x, y - 9], [x + 2, y - 2], [x + 9, y], [x + 2, y + 2], [x, y + 9], [x - 2, y + 2], [x - 9, y], [x - 2, y - 2]], '#f4ead2'); } else C(c, x, y, 0.8 + s * 2, '#f4ead2'); }); };
const FG = (c) => grain(c, 0.55);
const dots = (c, pts, k, g, f) => clip(c, (p) => { pts.forEach((q, i) => (i ? p.lineTo(...q) : p.moveTo(...q))); p.closePath(); }, () => { const xs = pts.map((p) => p[0]), ys = pts.map((p) => p[1]), x0 = min(...xs), x1 = max(...xs), y0 = min(...ys), y1 = max(...ys); c.fillStyle = k; c.beginPath(); for (let y = y0, j = 0; y < y1; y += g, j++) for (let x = x0 + (j % 2) * g / 2; x < x1; x += g) { const r = f((x - x0) / (x1 - x0), (y - y0) / (y1 - y0)) * g * 0.66; if (r > 0.5) { c.moveTo(x + r, y); c.arc(x, y, r, 0, TAU); } } c.fill(); });
const DRAW = (c, t) => {
  // bumi terbit dan terbenam dalam lengkung
  const k = fr(t + 0.5), ex = lp(200, 1760, k), ey = 900 - 690 * sin(PI * k), er = 120; if (ey < 860) { glow(c, ex, ey, er * 1.9, '#4fb8c9', 0.28); C(c, ex, ey, er, '#3f9fb5'); clip(c, (p) => p.arc(ex, ey, er, 0, TAU), () => { const o = fr(t * 2) * 320; [-320, 0, 320].forEach((d) => { M(c, [[ex - 110 + d + o, ey - 60], [ex - 40 + d + o, ey - 84], [ex + 6 + d + o, ey - 38], [ex - 30 + d + o, ey + 10], [ex - 80 + d + o, ey - 4]], '#9fd8a4'); M(c, [[ex + 30 + d + o, ey + 20], [ex + 84 + d + o, ey + 6], [ex + 96 + d + o, ey + 54], [ex + 50 + d + o, ey + 92]], '#9fd8a4'); M(c, [[ex - 130 + d + o, ey + 46], [ex - 30 + d + o, ey + 36], [ex + 60 + d + o, ey + 50], [ex - 30 + d + o, ey + 57]], '#f4ead2'); }); C(c, ex + 64, ey + 40, er * 1.24, null, al('#12141f', 0.55), 92); }); }
  // gunung bulan
  const m1 = [[-20, 760], [180, 640], [330, 690], [520, 590], [760, 700], [1010, 630], [1260, 720], [1500, 600], [1700, 680], [1940, 620], [1940, 1100], [-20, 1100]]; P(c, m1, '#6a6b74'); [[520, 590, 760, 700, 560, 740], [1500, 600, 1700, 680, 1540, 740], [180, 640, 330, 690, 220, 740], [1010, 630, 1260, 720, 1050, 750]].forEach(([a, b, d, e, f, g]) => P(c, [[a, b], [d, e], [d, 800], [f, g]], '#4a4b55'));
  const gr = [[-20, 760], [500, 745], [1100, 765], [1940, 742], [1940, 1100], [-20, 1100]]; P(c, gr, '#b9b6ad'); dots(c, [[-20, 740], [1940, 740], [1940, 1100], [-20, 1100]], '#85837f', 15, (u, v) => 0.85 - v * 1.05 + 0.1 * sin(u * 20));
  [[170, 850, 120, 22], [470, 1010, 190, 36], [1000, 1030, 130, 23], [1760, 860, 110, 19], [1540, 1030, 210, 35], [860, 830, 60, 10]].forEach(([x, y, a, b]) => { E(c, x, y, a, b, '#dcd8cc'); E(c, x + 5, y + 4, a * 0.87, b * 0.8, '#5a5a62'); E(c, x + 14, y + 9, a * 0.66, b * 0.5, '#85837f'); });
  // tiub rumah hijau
  const tube = (x, y, w, h, n, p) => { const br = 0.86 + 0.14 * wave(t, 1, p); E(c, x + w / 2 + 30, y + 8, w * 0.57, 23, al('#2a2b36', 0.55)); glow(c, x + w / 2, y - h * 0.3, w * 0.62, '#8fe0b0', 0.24 * br); const sh1 = (q) => { q.moveTo(x, y); q.lineTo(x, y - h * 0.5); q.bezierCurveTo(x, y - h * 1.12, x + h * 0.5, y - h, x + h * 0.6, y - h); q.lineTo(x + w - h * 0.6, y - h); q.bezierCurveTo(x + w - h * 0.5, y - h, x + w, y - h * 1.12, x + w, y - h * 0.5); q.lineTo(x + w, y); q.closePath(); }; c.beginPath(); sh1(c); pt(c, mix('#5fb890', '#c9f5d0', br)); clip(c, sh1, () => { dots(c, [[x, y - h], [x + w, y - h], [x + w, y], [x, y]], '#3f8f74', 12, (u, v) => cl(v * 0.9 - 0.25 + (u - 0.5) * 0.3)); const np = floor(w / 44); N(np, (i) => { const px = x + 26 + i * (w - 50) / (np - 1), hh = h * (0.42 + 0.18 * sin(i * 2.1)), s = 0.05 * wave(t, 2, i * 0.13); N(5, (m) => leaf(c, px, y - 22, -PI / 2 + (m - 2) * 0.5 + s, hh, 12, m % 2 ? '#1f5f4a' : '#2f7f5a')); if (i % 3 === 0) { C(c, px + 9, y - 22 - hh * 0.5, 9, '#ef7a3a'); C(c, px - 11, y - 22 - hh * 0.34, 8, '#ef7a3a'); } }); R(c, x, y - 24, w, 26, '#8a4a2a'); M(c, [[x + 24, y - h * 0.5], [x + 40, y - h * 0.82], [x + h * 0.7, y - h * 0.9]], null, '#f4ead2', 9, true); }); const q = Math.round(w / 92); N(q + 1, (i) => { const xx = x + i * w / q; if (i === 0 || i === q) return; L(c, xx, y, xx, y - h - 2, '#f4ead2', 9); L(c, xx + 5, y, xx + 5, y - h, '#3a3b46', 3); }); c.beginPath(); sh1(c); pt(c, null, '#f4ead2', 8); R(c, x - 14, y - 12, w + 28, 22, '#ef7a3a', 9); R(c, x - 14, y + 2, w + 28, 9, '#b9502a', 4); };
  tube(260, 800, 480, 118, 1, 0.1); tube(1210, 812, 420, 110, 1, 0.5); // koridor + kubah tengah
  R(c, 740, 752, 480, 52, '#d9d5c8', 10); R(c, 740, 786, 480, 18, '#85837f', 6); tube(620, 930, 640, 158, 1, 0.3); c.beginPath(); c.arc(980, 760, 86, PI, 0); c.closePath(); pt(c, '#f4ead2'); N(3, (i) => { c.beginPath(); c.arc(980, 760, 86 - i * 27, PI, 0); pt(c, null, '#85837f', 4); }); P(c, [[1000, 676], [1066, 760], [1020, 760]], '#c4bfb2'); L(c, 980, 674, 980, 590, '#f4ead2', 6); C(c, 980, 586, 8, mix('#7a2a1a', '#ff5a3a', 0.5 + 0.5 * wave(t, 6)));
  at(c, 1450, 700, 0.35 * wave(t, 1), 1, () => { M(c, [[-50, -54], [0, -28], [50, -54], [30, -12], [-30, -12]], '#f4ead2', '#3a3b46', 4); L(c, 0, -28, 0, -66, '#3a3b46', 4); C(c, 0, -68, 6, '#ef7a3a'); }); L(c, 1450, 700, 1450, 688, '#f4ead2', 9);
  // rover merentas
  const rx = lp(-320, 2240, t), ry = 985 + 5 * sin(t * TAU * 9) + 3 * sin(t * TAU * 14); E(c, rx + 20, 1034, 170, 13, al('#2a2b36', 0.55)); N(20, (i) => { const u = fr(t * 10 + i * 0.618), dx = rx - 120 - 110 * u; C(c, dx, 1024 - 46 * u * (1 - u) * 3 * fr(i * 0.377), 4 + 7 * u, al('#dcd8cc', 0.7 * (1 - u))); });
  P(c, [[rx - 130, ry - 20], [rx + 130, ry - 20], [rx + 112, ry + 14], [rx - 112, ry + 14]], '#ef7a3a', '#2a2b36', 6); P(c, [[rx + 10, ry - 20], [rx + 22, ry - 84], [rx + 92, ry - 84], [rx + 122, ry - 20]], '#a9dccb', '#2a2b36', 6); P(c, [[rx - 120, ry - 22], [rx - 10, ry - 22], [rx - 20, ry - 58], [rx - 110, ry - 58]], '#f4ead2', '#2a2b36', 6); N(4, (i) => N(3, (m) => leaf(c, rx - 98 + i * 24, ry - 58, -PI / 2 + (m - 1) * 0.6 + 0.08 * wave(t, 6, i * 0.2), 30, 8, m % 2 ? '#3f9f6a' : '#2f7f5a'))); L(c, rx - 60, ry - 58, rx - 66, ry - 128, '#2a2b36', 5); C(c, rx - 66, ry - 132, 7, '#ef7a3a'); [-88, 0, 88].forEach((d) => { const wy = 1006 + 2.5 * sin(t * TAU * 9 + d); C(c, rx + d, wy, 29, '#2a2b36'); C(c, rx + d, wy, 20, '#85837f'); N(4, (i) => at(c, rx + d, wy, TAU * 14 * t + i * PI / 2, 1, () => L(c, 4, 0, 19, 0, '#2a2b36', 5))); C(c, rx + d, wy, 6, '#ef7a3a'); });
};
export const G0567LunarGreenhouse = () => <Scene bg={BG} d={DRAW} fg={FG} />;
