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
const PL = '#35123f', GD = '#e9b44c';
const BG = (c) => { c.fillStyle = LG(c, 0, 0, 0, H, '#5a1f5e', '#a8406a', '#f08a5a'); c.fillRect(0, 0, W, H); N(28, (i) => { const a = PI + (i / 27) * PI; P(c, [[1180, 800], [1180 + cos(a) * 1900, 800 + sin(a) * 1900], [1180 + cos(a + 0.055) * 1900, 800 + sin(a + 0.055) * 1900]], al('#ffd58a', 0.07)); }); C(c, 1180, 800, 250, LG(c, 0, 550, 0, 800, '#ffe2a0', '#f5a84c')); N(4, (j) => { const y = 690 + j * 80; P(c, [[-10, H], ...N(50, (i) => [i * 40 - 10, y + 46 * sin(i * 0.11 + j * 1.9) + 14 * sin(i * 0.3 + j)]), [W + 10, H]], mix('#8a2f62', '#1f0a2b', j / 3)); for (let q = 1; q < 3; q++) P(c, N(50, (i) => [i * 40 - 10, y + q * 20 + 46 * sin(i * 0.11 + j * 1.9) + 14 * sin(i * 0.3 + j)]), null, al(GD, 0.45 - j * 0.07), 2.5, true); }); };
const TB = N(7, (i) => ({x: 190 + i * 104, l: 520 - i * 48, p: i * 0.137}));
const DRAW = (c, t) => {
  N(9, (i) => { const k = fr(t + i / 9), y = 120 + i * 72, x = -500 + k * 3000, l = 300 + (i % 3) * 110; M(c, N(9, (q) => [x + q * l / 8, y + 20 * sin(q * 0.8 + i)]), null, al('#ffe2b0', 0.28 * sin(PI * k)), 4, true); });
  const gust = (p) => wave(t, 2, -p) * 0.11 + wave(t, 1, -p) * 0.05;
  // gelang bunyi
  TB.forEach((b, i) => { const k = fr(2 * t - b.p), x = b.x + 30, y = 250 + b.l * 0.35; if (i % 2 === 0) N(3, (m) => { const q = fr(k + m / 3); C(c, x, y, 40 + q * 230, null, al(GD, 0.55 * pow(1 - q, 1.6)), 5 * (1 - q) + 1); }); });
  // rangka
  const pole = (x, y0, y1, w) => { R(c, x - w / 2, y0, w, y1 - y0, PL); R(c, x - w / 2 + w * 0.2, y0, w * 0.18, y1 - y0, al(GD, 0.8)); for (let y = y0 + 60; y < y1; y += 118) { R(c, x - w / 2 - 4, y, w + 8, 10, PL); L(c, x - w / 2, y - 2, x + w / 2, y - 2, GD, 2.5); } }; pole(80, 110, H + 20, 34); pole(930, 110, H + 20, 34); R(c, 20, 158, 980, 32, PL, 12); L(c, 30, 166, 990, 166, GD, 4); [[80, 174], [930, 174]].forEach(([x, y]) => { N(4, (i) => L(c, x - 26, y - 22 + i * 13, x + 26, y - 12 + i * 13, GD, 4)); });
  TB.forEach((b) => { const a = gust(b.p); at(c, b.x, 184, a, 1, () => { L(c, -12, 0, -12, 74, GD, 3); L(c, 12, 0, 12, 74, GD, 3); const w = 54; P(c, [[-w / 2, 70], [w / 2, 70], [w / 2, 70 + b.l], [-w / 2, 70 + b.l - 46]], PL); P(c, [[-w / 2 + 9, 80], [-w / 2 + 18, 80], [-w / 2 + 18, 64 + b.l - 34], [-w / 2 + 9, 64 + b.l - 42]], al(GD, 0.85)); R(c, -w / 2 - 4, 66, w + 8, 12, GD, 5); R(c, -w / 2 - 3, 70 + b.l * 0.45, w + 6, 9, GD, 4); E(c, 6, 70 + b.l * 0.28, 9, 30, '#16061f', GD, 2.5); E(c, 0, 70 + b.l - 23, 30, 13, '#16061f', GD, 3, 0.7); }); at(c, b.x, 184 + 0, a * 1.9, 1, () => {}); });
  // daun hiasan berkibar di hujung tiang
  [[80, 110], [930, 110]].forEach(([x, y], q) => N(6, (i) => { const a = -PI / 2 + (i - 2.5) * 0.42 + 0.14 * wave(t, 2, i * 0.09 + q * 0.3); leaf(c, x, y, a, 120, 16, PL, GD); }));
  N(6, (i) => { const k = fr(t + i / 6), x = W + 80 - k * (W + 200), y = 200 + i * 38 + 20 * wave(t, 1, i * 0.3), f = wave(t, 8, i * 0.27) * 15; M(c, [[x - 30, y - f - 5], [x - 12, y - 7], [x, y], [x + 12, y - 7], [x + 30, y - f - 5]], null, PL, 6, true); });
};
export const G0435WindLog = () => <Scene bg={BG} d={DRAW} />;
