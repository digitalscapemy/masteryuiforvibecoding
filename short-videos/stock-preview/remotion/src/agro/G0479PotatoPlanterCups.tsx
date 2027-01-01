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
const BG = (c) => { c.fillStyle = LG(c, 0, 0, 0, 760, '#8fc9c4', '#d9ead2', '#f7ecc4'); c.fillRect(0, 0, W, H); const r = mulberry32(4); N(300, () => E(c, r() * W, r() * 620, 40 + r() * 140, 5 + r() * 14, al(r() > 0.5 ? '#ffffff' : '#6fb0ae', 0.05))); [['#9cc08a', 610, 26, 0.16], ['#7fa868', 670, 18, 0.24]].forEach(([k, y, a, f]) => { P(c, [[0, H], ...N(50, (i) => [i * 40, y + a * sin(i * f + y)]), [W + 40, H]], k); N(160, () => { const x = r() * W; E(c, x, y + a * sin((x / 40) * f + y) + 12 + r() * 50, 12 + r() * 40, 3 + r() * 5, al(r() > 0.5 ? '#ffffff' : '#2f5f3a', 0.07)); }); }); };
const FG = (c) => grain(c, 0.3);
const pot = (c, x, y, a, s, k) => at(c, x, y, a, s, () => { M(c, [[-36, 0], [-24, -24], [6, -28], [32, -14], [36, 8], [16, 26], [-16, 25]], RG(c, -8, -10, 56, sh(k, 0.35), k, sh(k, -0.35))); [[-14, -8], [10, -14], [18, 8], [-6, 12]].forEach(([p, q]) => E(c, p, q, 4, 2.5, sh(k, -0.45))); E(c, -12, -15, 9, 4, al('#fff', 0.35), null, 0, -0.3); });
const KP = ['#e3b75c', '#d19f46', '#ecc878', '#c98f4a'];
const DRAW = (c, t) => {
  const SP = 220, BX = 900; // tanah bergerak ke kiri? mesin ke kanan: tanah ke kiri
  const mv = fr(t * 4) * SP, base = 780; c.fillStyle = '#7a4a2c'; c.fillRect(0, base, W, 400); P(c, [[0, base - 92], ...N(39, (i) => { const x = i * 20; return [x, base - 92 + 5 * sin((x + mv * 1) / SP * TAU * 2)]; }), [BX - 130, base - 84], [BX - 60, base], [BX - 60, H], [0, H]], LG(c, 0, base - 90, 0, H, '#8f5a36', '#6b3f24', '#4f2c18'));
  const r = mulberry32(8); N(150, () => { const x = fr(r() - t) * 880 - 40, y = base + 12 + r() * 290, s = 4 + r() * 16, k = al(r() > 0.5 ? '#a8714a' : '#4a2a18', 0.6); [0, 880, 1760].forEach((o) => E(c, x + o, y, s, s * 0.6, k)); }); N(60, (i) => { const x = fr(i / 60 - t * 0.4) * 2200 - 100; if (x > BX - 160) return; E(c, x, base - 86 + (i % 4) * 4, 14 + (i % 3) * 7, 8, ['#a8714a', '#6b3f24', '#8f5a36'][i % 3]); });
  // ubi yang dah ditanam
  N(6, (i) => { const x = BX - 20 - i * SP - mv + 110 - 110; if (x < BX - 60) { E(c, x, base + 30, 50, 34, al('#3a2012', 0.5)); pot(c, x, base + 28, i * 1.7 * 0 + 0.3, 1, KP[1]); [-1, 1].forEach((s) => M(c, [[x + s * 8, base + 4], [x + s * 12, base - 10 - (i + mv / SP) * 11], [x + s * 6, base - 20 - (i + mv / SP) * 17]], null, '#cfe39a', 5 * ss(0.2, 1, i + mv / SP), true)); } });
  // alur terbuka + pembuka
  P(c, [[BX - 60, base + 64], [BX + 190, base + 64], [BX + 260, base], [W, base], [W, base - 6], [BX - 70, base - 6]], '#5b3520'); P(c, [[BX - 60, base + 64], [BX + 190, base + 64], [BX + 260, base - 4], [BX - 60, base - 4]], LG(c, 0, base, 0, base + 64, '#d9ead2', '#b7cfae'));
  // corong ubi
  R(c, BX + 180, 190, 20, 240, '#a8442c', 6); P(c, [[BX + 190, 210], [BX + 700, 210], [BX + 640, 470], [BX + 190, 470]], '#d9644a'); P(c, [[BX + 205, 225], [BX + 680, 225], [BX + 628, 455], [BX + 205, 455]], '#7a2f20'); N(34, (i) => { const row = floor(i / 7), x = BX + 236 + (i % 7) * 62 + (row % 2) * 28, y = 436 - row * 42 + 4 * wave(t, 4, i * 0.17); if (x < BX + 660 - row * -6) pot(c, x, y, i * 1.3 + 0.1 * wave(t, 2, i * 0.3), 0.92, KP[i % 4]); }); P(c, [[BX + 190, 210], [BX + 700, 210], [BX + 694, 236], [BX + 190, 236]], '#f08a6a');
  // tali cawan: naik di kanan (dalam corong), turun di kiri melalui tiub
  const y0 = 120, y1 = 690, xL = BX + 10, xR = BX + 130, hh = y1 - y0, rr = 60, LN2 = hh * 2 + TAU * rr; const bp = (s) => { s = ((s % LN2) + LN2) % LN2; if (s < hh) return [xR, y1 - s, -PI / 2]; s -= hh; if (s < PI * rr) { const a = -s / rr; return [xR - rr + cos(a) * rr, y0 + sin(a) * rr, a - PI / 2]; } s -= PI * rr; if (s < hh) return [xL, y0 + s, PI / 2]; s -= hh; const a = PI - s / rr; return [xL + rr + cos(a) * rr, y1 + sin(a) * rr, a - PI / 2]; };
  R(c, xL - 62, y0 + 10, 46, hh - 30, al('#3f6b78', 0.5), 10); c.beginPath(); c.roundRect(xL - 7, y0 - 67, 134, hh + 134, 67); pt(c, null, '#2f4750', 15); [[BX + 70, y0], [BX + 70, y1]].forEach(([x, y]) => { C(c, x, y, 50, '#5f8794'); C(c, x, y, 18, '#2f4750'); N(6, (i) => { const a = -TAU * 4 * t * (LN2 / 12) / (TAU * 60) + i * 1.047; L(c, x + cos(a) * 20, y + sin(a) * 20, x + cos(a) * 46, y + sin(a) * 46, '#2f4750', 6); }); });
  const nC = 12; N(nC, (i) => { const s = ((i + fr(4 * t)) / nC) * LN2, [x, y, a] = bp(s), nx = cos(a + PI / 2), ny = sin(a + PI / 2); const up = s < hh, arc = s >= hh && s < hh + PI * rr, dn = s >= hh + PI * rr && s < hh * 2 + PI * rr; at(c, x, y, a, 1, () => { M(c, [[-6, 6], [-26, 14], [-30, 46], [0, 58], [30, 46], [26, 14], [6, 6]], '#f2c33c', '#a8801c', 4); }); if (up && y < 600) pot(c, x + 38, y - 22, 0.3, 0.9, KP[(i) % 1]); if (arc) pot(c, x + nx * 38 * 1 + 0, y + ny * 38 - 10 * cos((s - hh) / rr), 0.3 + (s - hh) / rr, 0.9, KP[0]); if (dn && y < 660) pot(c, x - 36, y - 24, 2.4, 0.9, KP[0]); });
  { const k = fr(4 * t + 0.62), y = lp(668, base + 30, k * k); pot(c, lp(xL - 36, BX - 20, k), y, 2.4 + k * 2, lp(0.9, 1, k), KP[1]); }
  // cakera penutup + roda
  const dx = BX - 190; at(c, dx, base - 70, 0, 1, () => { E(c, 0, 0, 52, 110, LG(c, -50, 0, 50, 0, '#dfe8ea', '#8fa3aa', '#5f757e'), '#2f4750', 5); N(7, (i) => { const a = -TAU * 3 * t + i * 0.9; L(c, 0, 0, cos(a) * 46, sin(a) * 98, al('#2f4750', 0.25), 4); }); C(c, 0, 0, 14, '#2f4750'); }); P(c, [[dx - 4, base - 80], [dx + 20, base - 240], [BX + 190, base - 260], [BX + 190, base - 224], [dx + 44, base - 206]], '#d9644a', '#a8442c', 4); N(14, (i) => { const k = fr(5 * t + i * 0.618); E(c, dx + 10 - k * 90, base - 60 - 130 * k * (1 - k) * 1.6 - 20 * k, 11 - 5 * k, 7 - 3 * k, al(i % 2 ? '#8f5a36' : '#6b3f24', 1 - k * 0.5)); });
  const wx = BX + 560; C(c, wx, base - 130, 132, '#2b3236'); N(20, (i) => at(c, wx, base - 130, TAU * 1 * t * -1 * 1 + (i / 20) * TAU, 1, () => R(c, 118, -9, 20, 18, '#2b3236', 4))); C(c, wx, base - 130, 76, '#f2c33c'); N(6, (i) => C(c, wx + cos(-TAU * t + i * 1.047) * 50, base - 130 + sin(-TAU * t + i * 1.047) * 50, 10, '#a8801c')); C(c, wx, base - 130, 20, '#2b3236');
};
export const G0479PotatoPlanterCups = () => <Scene bg={BG} d={DRAW} fg={FG} />;
