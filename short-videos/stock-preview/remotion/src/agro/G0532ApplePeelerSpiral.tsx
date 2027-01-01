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
const X = 1120, Y = 430, R0 = 150;
const BG = (c) => { c.fillStyle = RG(c, 1000, 380, 1250, '#5a4638', '#33261f', '#15100d'); c.fillRect(0, 0, W, H); P(c, [[0, 800], [W, 800], [W, H], [0, H]], LG(c, 0, 800, 0, H, '#8a5a36', '#5a3820', '#38210f')); const r = mulberry32(5); N(120, () => { const y = 806 + pow(r(), 1.5) * 270, x = r() * W; L(c, x, y, x + 120 + r() * 400, y + (r() - 0.5) * 4, al(r() > 0.5 ? '#c98f5a' : '#2f1a0c', 0.25), 1.5 + r() * 3.5); }); L(c, 0, 801, W, 801, al('#e0ad78', 0.5), 4);
  const ap = (x, y, s, k) => { E(c, x + 20, y + s * 0.86, s * 1.1, s * 0.18, al('#000', 0.5)); M(c, [[x, y - s * 0.78], [x + s * 0.55, y - s * 0.98], [x + s, y - s * 0.3], [x + s * 0.78, y + s * 0.62], [x + s * 0.25, y + s * 0.92], [x, y + s * 0.84], [x - s * 0.25, y + s * 0.92], [x - s * 0.78, y + s * 0.62], [x - s, y - s * 0.3], [x - s * 0.55, y - s * 0.98]], RG(c, x - s * 0.4, y - s * 0.5, s * 1.9, sh(k, 0.55), k, sh(k, -0.45), sh(k, -0.75))); E(c, x, y - s * 0.76, s * 0.3, s * 0.1, al('#1f0a06', 0.6)); M(c, [[x, y - s * 0.76], [x + 5, y - s * 1.05], [x + 14, y - s * 1.24]], null, '#4a3018', s * 0.08, true); E(c, x - s * 0.42, y - s * 0.44, s * 0.15, s * 0.26, al('#fff', 0.55), null, 0, 0.4); }; ap(300, 780, 118, '#c9281f'); ap(520, 830, 104, '#d9a02a'); ap(150, 850, 110, '#b8231d'); leaf(c, 314, 636, 0.4, 92, 24, '#5f8a3a', '#a9c97a', 16); };
const DRAW = (c, t) => {
  const a = TAU * 4 * t; // pusingan epal
  E(c, 1230, 912, 520, 44, al('#000', 0.45));
  // rangka besi
  const IR = (p, w = 30) => { M(c, p, null, '#0f0f11', w, true); M(c, p.map(([x, y]) => [x - w * 0.12, y - w * 0.18]), null, '#4f5459', w * 0.5, true); M(c, p.map(([x, y]) => [x - w * 0.2, y - w * 0.28]), null, al('#c9d2d8', 0.6), w * 0.12, true); }; IR([[1560, 880], [1550, 700], [1500, 560], [1440, 470]], 46); IR([[1160, 890], [1370, 884], [1590, 890]], 44); IR([[1250, 886], [1260, 760], [1330, 690], [1440, 660], [1530, 640]], 34);
  // gear
  const gear = (x, y, r, n, d) => { const p = []; N(n * 4, (i) => { const q = d + i * TAU / (n * 4), e = i % 4 < 2 ? r : r * 0.86; p.push([x + cos(q) * e, y + sin(q) * e]); }); P(c, p, LG(c, x - r, y - r, x + r, y + r, '#70777d', '#33373b', '#141517'), '#0a0a0b', 3); C(c, x, y, r * 0.66, '#1c1e20'); N(5, (i) => at(c, x, y, d + i * 1.257, 1, () => R(c, 0, -r * 0.08, r * 0.72, r * 0.16, '#4f5459', 4))); C(c, x, y, r * 0.2, '#70777d'); }; gear(1490, 610, 96, 24, a * 0.5); gear(1470, 462, 54, 12, -a + 0.13);
  // gandar + garpu
  L(c, 1260, Y, 1500, Y, '#0f0f11', 28); L(c, 1260, Y - 4, 1500, Y - 4, '#70777d', 14); N(11, (i) => { const x = 1276 + fr(i / 11 + 3 * t) * 200; L(c, x - 5, Y - 12, x + 5, Y + 12, '#1c1e20', 4); });
  // kulit spiral jatuh: heliks memanjang dari pisau
  const kx = X - 30, ky = Y + R0 - 6, L2 = 400, n = 190, tw = 5.5; const hel = (u) => { const q = u * tw * TAU - a * 1, r = 60 - 6 * sin(u * 9), x = kx - 24 * u + cos(q) * r * ss(0, 0.12, u) + 14 * sin(TAU * (u * 1.5 + t)) * u, y = ky + u * L2 + sin(q) * 17 * ss(0, 0.1, u); return [x, min(y, 890 + sin(q) * 13), sin(q), q]; }; const seg = (fr2) => { for (let i = 0; i < n; i++) { const u0 = i / n, u1 = (i + 1.3) / n, p = hel(u0), q = hel(u1); if ((p[2] > 0) !== fr2) continue; const w = 20, lit = 0.5 + 0.5 * cos(p[3] + 0.6); P(c, [[p[0], p[1] - w], [q[0], q[1] - w], [q[0], q[1] + w], [p[0], p[1] + w]], fr2 ? mix('#8a1510', '#f2483a', lit) : mix('#c9b98a', '#fbf2cf', 1 - lit)); } }; seg(false); seg(true); N(3, (i) => { c.beginPath(); c.ellipse(kx - 30, 894 - i * 12, 84 - i * 9, 20 - i * 2, 0, a * 0 + i, a * 0 + i + 5.2); pt(c, null, '#a81f16', 15); c.beginPath(); c.ellipse(kx - 30, 890 - i * 12, 84 - i * 9, 20 - i * 2, 0, 3.4, 4.9); pt(c, null, '#f2685a', 5); });
  // epal: separuh kiri dikupas (krim), kanan merah; kulit berputar pada paksi mendatar
  const prof = (u) => R0 * pow(sin(PI * cl(u, 0.02, 0.98)), 0.62) * (1 + 0.06 * sin(u * PI * 2)); const N2 = 46; for (let i = 0; i < N2; i++) { const u0 = i / N2, u1 = (i + 1.15) / N2, x0 = X - 150 + u0 * 300, x1 = X - 150 + u1 * 300, r0 = prof(u0), r1 = prof(u1), cut = u0 < 0.5, k = cut ? '#f9efcb' : '#cf2a20'; P(c, [[x0, Y - r0], [x1, Y - r1], [x1, Y + r1], [x0, Y + r0]], LG(c, 0, Y - R0, 0, Y + R0, sh(k, 0.35), sh(k, 0.12), k, sh(k, cut ? -0.3 : -0.5), sh(k, cut ? -0.55 : -0.75))); } N(40, (i) => { const q = fr(i * 0.618 + 3 * t), u = 0.54 + fr(i * 0.377) * 0.4, y = Y - cos(PI * q) * prof(u) * 0.94; if (i % 2) L(c, X - 150 + u * 300 - 10, y, X - 150 + u * 300 + 14, y, al('#ffb04a', 0.5 * sin(PI * q)), 4); else C(c, X - 150 + u * 300, y, 2.6, al('#ffe6c0', 0.8 * sin(PI * q))); }); N(7, (i) => { const u = 0.1 + i * 0.06, r = prof(u) * 0.97; c.beginPath(); c.ellipse(X - 150 + u * 300, Y, 9, r, 0, -PI / 2, PI / 2); pt(c, null, al('#d9c48a', 0.45), 3); }); c.beginPath(); c.ellipse(X, Y, 12, prof(0.5), 0, -PI / 2, PI / 2); pt(c, null, '#8a1510', 6); E(c, X - 40, Y - R0 * 0.62, 84, 12, al('#ffffff', 0.45), null, 0, -0.03); E(c, X - 146, Y, 10, 20, '#a8945a'); E(c, X + 150, Y, 14, 26, '#2a0a06'); N(3, (i) => L(c, X + 142, Y - 13 + i * 13, 1276, Y - 13 + i * 13, '#70777d', 7)); R(c, 1262, Y - 30, 20, 60, '#4f5459', 6);
  // pisau dan lengan
  IR([[1330, 700], [1240, 690], [1150, 650], [kx + 20, ky + 26]], 24); P(c, [[kx - 30, ky + 2], [kx + 30, ky - 2], [kx + 34, ky + 26], [kx - 26, ky + 30]], LG(c, kx - 30, ky, kx + 30, ky + 30, '#ffffff', '#aab4ba', '#5f686e'), '#1c1e20', 2.5);
  // engkol
  const ca = a * 0.5, hx = 1490 + cos(ca) * 190, hy = 610 + sin(ca) * 190; L(c, 1490, 610, hx, hy, '#0f0f11', 32); L(c, 1490, 606, hx, hy - 4, '#70777d', 15); R(c, hx - 24, hy - 27, 120, 54, LG(c, 0, hy - 27, 0, hy + 27, '#e0a86a', '#a86a34', '#5a3418'), 24); C(c, hx, hy, 15, '#70777d'); C(c, 1490, 610, 21, '#8f979d');
};
export const G0532ApplePeelerSpiral = () => <Scene bg={BG} d={DRAW} />;
