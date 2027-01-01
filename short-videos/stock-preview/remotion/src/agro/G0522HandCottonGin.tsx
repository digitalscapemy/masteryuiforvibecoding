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
const BG = (c) => { c.fillStyle = LG(c, 0, 0, W, H, '#f9e3d2', '#f6d3bd', '#e9b79c'); c.fillRect(0, 0, W, H); const r = mulberry32(4); N(700, () => { const x = r() * W, y = r() * H; L(c, x, y, x + 60 + r() * 120, y + 20 + r() * 30, al(r() > 0.5 ? '#fff4ea' : '#dc9f82', 0.09), 12 + r() * 16); }); E(c, 960, 965, 860, 60, al('#a8664a', 0.3)); };
const FG = (c) => grain(c, 0.45);
const PF = (() => { const r = mulberry32(17); return N(260, () => [r(), r(), r(), r(), r()]); })();
const puff = (c, x, y, s, o = 1) => { c.beginPath(); c.arc(x, y, s, 0, TAU); c.fillStyle = RG(c, x - s * 0.2, y - s * 0.25, s * 1.15, al('#ffffff', 0.95 * o), al('#fffaf4', 0.7 * o), al('#efe0d4', 0)); c.fill(); };
const DRAW = (c, t) => {
  const Y1 = 480, Y2 = 600, R1 = 56; const wood = (x, y, w, h, k = '#8a5a3a') => { R(c, x + 10, y + 12, w, h, al('#6a3a26', 0.22), 12); R(c, x, y, w, h, LG(c, x, 0, x + w, 0, sh(k, 0.28), k, sh(k, -0.35)), 12); for (let i = 1; i < 5; i++) M(c, N(7, (q) => [x + w * i / 5 + 4 * sin(q * 1.2 + i), y + 8 + q * (h - 16) / 6]), null, al('#4f2c1a', 0.3), 2.5, true); };
  // kapas masuk belakang-atas (menuju penggelek), dari atas
  const fl = (y0, y1, dir, den, sw) => PF.slice(0, den).forEach(([a, b, d, e, f], i) => { const k = fr(a + t * 1), u = k; const spread = dir > 0 ? lp(1.18, 0.9, u) : lp(0.9, 1.15, u), x = 960 + (b - 0.5) * 820 * spread + 14 * sin(TAU * (k + d)), y = lp(y0, y1, u) + (d - 0.5) * 60 * (dir > 0 ? 1 - u : u), s = (50 + e * 50) * (dir > 0 ? lp(1.15, 0.45, pow(u, 3)) : lp(0.4, 1.1, pow(u, 0.5))); puff(c, x, y, s, ss(0, 0.08, k) * (1 - ss(0.94, 1, k))); });
  fl(120, 510, 1, 120); // biji dalam kapas
  PF.slice(0, 46).forEach(([a, b, d], i) => { const k = fr(a + t), x = 960 + (b - 0.5) * 820 * lp(1.18, 0.9, k) + 14 * sin(TAU * (k + d)), y = lp(120, 445, k) + (d - 0.5) * 60 * (1 - k); at(c, x, y, i, 1, () => { E(c, 0, 0, 13, 9, al('#4a2f26', ss(0, 0.1, k) * (1 - ss(0.95, 1, k)))); E(c, -3, -3, 4, 2, al('#b98a72', 0.6)); }); });
  // penggelek dengan ulir
  const rol = (y, d, kk) => { R(c, 470, y - R1 + 10, 980, R1 * 2, al('#6a3a26', 0.25), 30); R(c, 470, y - R1, 980, R1 * 2, LG(c, 0, y - R1, 0, y + R1, sh(kk, 0.1), sh(kk, 0.5), kk, sh(kk, -0.5)), 30); N(30, (i) => { const u = fr(i / 30 + d * 2 * t), yy = y - cos(PI * u) * R1 * 0.98; L(c, 484, yy, 1436, yy, al('#4f2c1a', 0.2 * sin(PI * u)), 3.5); }); N(7, (i) => { const u = fr(i * 0.618 + d * 2 * t), yy = y - cos(PI * u) * R1 * 0.95, x = 560 + (i * 137) % 800; E(c, x, yy, 30, 5 * sin(PI * u), al('#4f2c1a', 0.35 * sin(PI * u))); }); }; rol(Y1, 1, '#c98a5c'); rol(Y2, -1, '#b9784a');
  // bulu keluar di bawah
  fl(590, 960, -1, 140); PF.slice(60, 150).forEach(([a, b, d, e], i) => { const k = fr(a + t), x0 = 960 + (b - 0.5) * 760, y = lp(610, 930, k); M(c, [[x0 - 40, y], [x0, y + 14 + 10 * sin(i)], [x0 + 44, y + 4]], null, al('#ffffff', 0.5 * sin(PI * k)), 2.5, true); });
  // biji terpental ke depan
  PF.slice(150, 190).forEach(([a, b, d, e, f], i) => { const k = fr(a + 2 * t), s = b > 0.5 ? 1 : -1, x = 960 + (b - 0.5) * 820 + s * (60 + 190 * e) * k, y = 450 - 200 * k * (1 - k) * (0.8 + e) + 500 * k * k; if (y > 950) return; at(c, x, y, i + k * 11, 1.25, () => { E(c, 2, 3, 15, 10, al('#6a3a26', 0.2)); E(c, 0, 0, 14, 9.5, '#4a2f26'); E(c, -4, -3, 5, 2.5, al('#c9a08a', 0.8)); N(4, (q) => L(c, -12 + q * 7, -8, -14 + q * 8, -14, al('#fff', 0.8), 2)); }); });
  // rangka
  wood(390, 300, 96, 650); wood(1434, 300, 96, 650); wood(350, 920, 1220, 54, '#7a4c30'); wood(430, 340, 1060, 40, '#9a6844'); [[438, Y1], [438, Y2], [1482, Y1], [1482, Y2]].forEach(([x, y]) => { C(c, x, y, 25, '#5f3a26'); C(c, x - 3, y - 4, 16, '#d9a27c'); }); const a = TAU * 2 * t; const hx = 1590 + cos(a) * 92, hy = Y1 + sin(a) * 92; R(c, 1500, Y1 - 13, 96, 26, LG(c, 0, Y1 - 13, 0, Y1 + 13, '#d9a27c', '#7a4c30'), 10); L(c, 1590, Y1, hx, hy, '#7a4c30', 32); L(c, 1590, Y1, hx, hy, '#c98a5c', 19); R(c, hx - 18, hy - 20, 110, 40, LG(c, 0, hy - 20, 0, hy + 20, '#f0c09c', '#c98a5c', '#7a4c30'), 19); C(c, 1590, Y1, 22, '#7a4c30'); [Y1, Y2].forEach((y, i) => { R(c, 486, y - 46, 24, 92, '#7a4c30', 6); N(5, (q) => { const u = fr(q / 5 + (i ? -1 : 1) * 2 * t); R(c, 484, y - 44 + u * 84, 28, 8, '#d9a27c', 3); }); });
};
export const G0522HandCottonGin = () => <Scene bg={BG} d={DRAW} fg={FG} />;
