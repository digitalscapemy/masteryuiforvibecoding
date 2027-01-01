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
const TRX = [240, 720, 1200, 1680], TRY = [200, 880], MID = 540;
const yOf = (x) => MID - 236 * sin((x / 960) * TAU * 1 + PI * 0.5 * 0 - 0.0);
const curl = (c, x, y, r, a, k, w, turns = 2.4, s = 1) => { c.beginPath(); const n = floor(turns * 15); for (let i = 0; i <= n; i++) { const u = i / n, q = a + s * u * turns * TAU, d = r * (1 - u * 0.86); c[i ? 'lineTo' : 'moveTo'](x + cos(q) * d, y + sin(q) * d); } pt(c, null, k, w); };
const BG = (c) => { c.fillStyle = '#7fb86a'; c.fillRect(0, 0, W, H); const r = mulberry32(4); for (let j = 0; j < 15; j++) for (let i = 0; i < 26; i++) { const x = i * 78 + (j % 2) * 39, y = j * 78, k = ['#8fc878', '#6fa85c', '#9fd486', '#79b466'][floor(r() * 4)], a = r() * 6, R0 = 30 + r() * 8; c.save(); c.translate(3, 5); curl(c, x, y, R0, a, al('#2f5f2c', 0.35), 5); c.restore(); curl(c, x, y, R0, a, k, 5, 2.2, r() > 0.5 ? 1 : -1); } };
const DRAW = (c, t) => {
  const X = fr(t) * 1920, P0 = N(97, (i) => i * 20);
  // jalur dipotong: dua nada, lebih baru = lebih cerah
  const band = (off, k, w) => { for (let i = 0; i < 96; i++) { const x = P0[i], age = fr(t - (x + 10) / 1920), o = 1 - ss(0.5, 0.98, age), y0 = yOf(x), y1 = yOf(x + 20), a = atan2(y1 - y0, 20), nx = -sin(a), ny = cos(a); L(c, x + nx * off, y0 + ny * off, x + 20 + nx * off, y1 + ny * off, al(k, o), w); } }; band(3, '#2f5f2c', 150); band(0, '#c4ec9a', 136); [-52, -18, 18, 52].forEach((o, i) => band(o, i % 2 ? '#a9dc80' : '#e0f9be', 11));
  for (let i = 0; i < 48; i++) { const x = i * 40 + 20, age = fr(t - x / 1920), o = 1 - ss(0.45, 0.9, age), a = atan2(yOf(x + 5) - yOf(x - 5), 10); if (o > 0.02) [-36, 36].forEach((d) => curl(c, x - sin(a) * d, yOf(x) + cos(a) * d, 13 * o, a, al('#6fae55', o), 4, 1.6, d > 0 ? 1 : -1)); }
  // mesin
  [0, -1920, 1920].forEach((ox) => { const x = X + ox; if (x < -150 || x > W + 150) return; const y = yOf(x), a = atan2(yOf(x + 6) - yOf(x - 6), 12); N(12, (i) => { const k = fr(8 * t + i / 12), e = a + PI + (i % 2 ? 1 : -1) * (0.3 + 0.5 * fr(i * 0.37)); curl(c, x + cos(e) * (70 + 90 * k), y + sin(e) * (70 + 90 * k), 11 * (1 - k), i + k * 6, al('#e0f9be', 1 - k), 3.5, 1.4); }); at(c, x + 7, y + 12, a, 1, () => R(c, -76, -60, 152, 120, al('#24441f', 0.4), 50)); at(c, x, y, a, 1, () => { R(c, -76, -60, 152, 120, '#f6f1e6', 50, '#d9cfb9', 6); [[-44, -62], [-44, 62], [40, -58], [40, 58]].forEach(([p, q]) => R(c, p - 20, q - 11, 40, 22, '#4a4f57', 9)); R(c, -60, -46, 120, 92, '#ff7f6a', 38); curl(c, -8, 0, 36, TAU * 4 * t, '#fff3e2', 6, 2.6); C(c, 50, -18, 8, '#4a4f57'); C(c, 50, 18, 8, '#4a4f57'); }); });
  // pokok bunga quilling
  TRX.forEach((x, i) => { const up = i % 2, y = TRY[up ? 1 : 0] + (up ? -60 : 60) * 0; [[x, up ? 250 : 830], [x, up ? 1040 : 40]].forEach(([tx, ty], q) => { const r = mulberry32(i * 5 + q), sw = 4 * wave(t, 1, i * 0.25 + q * 0.4), big = q ? 0.8 : 1.08; c.save(); c.translate(16, 24); C(c, tx, ty, 128 * big, al('#24441f', 0.35)); c.restore(); C(c, tx, ty, 112 * big, '#8a5a6a'); N(21, (m) => { const e = m * 2.4, d = sqrt((m + 0.5) / 21) * 108 * big, px = tx + cos(e) * d + sw, py = ty + sin(e) * d, R0 = (34 + r() * 12) * big, k = ['#ffb3c7', '#ff8fae', '#ffd3de', '#f96f98', '#fff0f3'][floor(r() * 5)]; c.save(); c.translate(3, 5); C(c, px, py, R0, al('#5a2438', 0.35)); c.restore(); C(c, px, py, R0, sh(k, -0.1)); curl(c, px, py, R0 - 2, e + 0.5 * wave(t, 1, r()), k, 6, 3, r() > 0.5 ? 1 : -1); C(c, px, py, 5, '#ffe27a'); }); }); });
};
export const G0498MowerSlalom = () => <Scene bg={BG} d={DRAW} />;
