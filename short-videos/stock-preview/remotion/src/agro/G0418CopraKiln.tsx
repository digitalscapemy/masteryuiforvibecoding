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
const sP = (c, f, d = 10) => shadow(c, 'rgba(50,16,6,0.55)', 14, 5, d, f);
const BG = (c) => { c.fillStyle = '#f2c98e'; c.fillRect(0, 0, W, H); const r = mulberry32(3);
  sP(c, () => C(c, 1480, 250, 150, '#f7e1b5')); [['#e7a763', 560, 60], ['#d48a4c', 640, 44], ['#b96b3a', 720, 30]].forEach(([k, y, a], j) => sP(c, () => P(c, [[-20, H], ...N(60, (i) => [i * 33, y + a * sin(i * 0.16 + j * 2) + a * 0.4 * sin(i * 0.43 + j)]), [W + 20, H]], k)));
  const palm = (x, y, s, k) => sP(c, () => { M(c, [[x - 13 * s, y], [x + 4 * s, y - 150 * s], [x + 34 * s, y - 300 * s], [x + 48 * s, y - 296 * s], [x + 24 * s, y - 150 * s], [x + 15 * s, y]], k); N(9, (i) => { const a = -PI / 2 + (i - 4) * 0.52; leaf(c, x + 40 * s, y - 298 * s, a, 190 * s, 26 * s, k, null, (cos(a) > 0 ? 1 : -1) * 66 * s); }); }); palm(210, 800, 1.25, '#8a4526'); palm(1730, 820, 1.05, '#8a4526'); palm(1610, 800, 0.8, '#a2572f');
  sP(c, () => { c.fillStyle = '#6d3019'; c.fillRect(0, 860, W, 220); });
  // badan relau
  sP(c, () => P(c, [[470, 470], [1450, 470], [1450, 1020], [470, 1020]], '#8f3b20'), 16); for (let j = 0; j < 14; j++) for (let i = 0; i < 9; i++) { const x = 478 + i * 110 + (j % 2) * 55, y = 478 + j * 39; if (x + 100 < 1450) R(c, x, y, 102, 32, ['#a8492a', '#b85635', '#9d4124'][floor(r() * 3)], 4); }
  P(c, [[560, 540], [1360, 540], [1360, 990], [560, 990]], '#2a0f0a'); c.save(); c.beginPath(); c.rect(560, 540, 800, 450); c.clip(); shadow(c, '#000', 40, 0, 20, () => { c.beginPath(); c.rect(400, 380, 1200, 800); c.rect(560, 540, 800, 450); pt(c, null); c.fillStyle = '#8f3b20'; c.fill('evenodd'); }); c.restore(); };
const fl = (c, x, y, h, w, k, t, ph) => { const s = 22 * wave(t, 3, ph) + 10 * wave(t, 5, ph * 2), hh = h * (1 + 0.16 * wave(t, 4, ph)); c.beginPath(); c.moveTo(x - w, y); c.bezierCurveTo(x - w * 1.1, y - hh * 0.4, x - w * 0.2 + s * 0.4, y - hh * 0.55, x + s, y - hh); c.bezierCurveTo(x + w * 0.5 + s * 0.6, y - hh * 0.5, x + w * 1.1, y - hh * 0.35, x + w, y); c.closePath(); pt(c, k); };
const two = (c, f, o = 7) => { c.save(); c.translate(3, o); ga(c, 0.35, () => f('#1a0603')); c.restore(); f(null); };
const DRAW = (c, t) => {
  glow(c, 960, 960, 520, '#ff8a2a', 0.55 + 0.12 * wave(t, 3)); 
  [['#c9341a', 190, 84, 0], ['#f06a1f', 150, 66, 0.3], ['#ffad2e', 108, 48, 0.55], ['#fff0a8', 62, 28, 0.8]].forEach(([k, h, w, o], l) => N(7 - l, (i) => two(c, (z) => fl(c, 690 + l * 42 + i * 90, 962, h * (0.75 + 0.35 * fr(i * 0.618 + o)), w, z ?? k, t, i * 0.23 + o))));
  N(7, (i) => two(c, (k) => at(c, 640 + i * 106, 962, (i % 2 ? 0.16 : -0.14), 1, () => { E(c, 0, 0, 74, 26, k ?? ['#7d4422', '#94552b', '#6a3719'][i % 3]); if (!k) N(5, (j) => L(c, -50 + j * 22, -12, -44 + j * 22, 13, '#4b2310', 4)); })));
  // haba + rak kelapa
  N(7, (i) => { const x = 630 + i * 110, k = (q) => 24 * sin(TAU * (q * 1.5 - 2 * t + i * 0.2)); M(c, N(7, (q) => [x + k(q / 6) * sin(PI * (q / 6)), 850 - q * 24]), null, al('#ffb45a', 0.32), 8, true); });
  two(c, (k) => R(c, 560, 690, 800, 20, k ?? '#c98a4b', 4)); N(20, (i) => R(c, 566 + i * 40, 684, 10, 32, '#8d5526', 3));
  N(9, (i) => two(c, (k) => at(c, 612 + i * 87, 684, 0.05 * wave(t, 1, i * 0.2), 1, () => { c.beginPath(); c.arc(0, -4, 44, PI, 0); c.closePath(); pt(c, k ?? '#6b3a1c'); if (!k) { N(4, (j) => { c.beginPath(); c.arc(0, -4, 36 - j * 8, PI + 0.3, PI + 1.2); pt(c, null, '#93562c', 3); }); } })));
  N(8, (i) => two(c, (k) => at(c, 655 + i * 87, 606, 0, 1, () => { c.beginPath(); c.arc(0, 0, 40, 0, PI); c.closePath(); pt(c, k ?? '#6b3a1c'); if (!k) { E(c, 0, 0, 40, 14, '#fff8e4'); E(c, 0, 2, 27, 8, mix('#e9d9b2', '#d9a962', 0.5 + 0.5 * wave(t, 1, i / 8))); } }))); two(c, (k) => R(c, 560, 648, 800, 14, k ?? '#c98a4b', 4));
  // bumbung dan asap kertas
  N(7, (i) => { const k = fr(i / 7 + t), s = sin(PI * k); two(c, (z) => ga(c, s, () => { const x = 1120 + 90 * sin(TAU * (k + i * 0.3)) * k + k * 240, y = 250 - k * 260, q = 0.5 + k * 0.9; [[0, 0, 60], [55, 14, 46], [-52, 16, 44], [20, -34, 44]].forEach(([a, b, d]) => C(c, x + a * q, y + b * q, d * q, z ?? '#fbeed3')); })); });
  two(c, (k) => P(c, [[1080, 250], [1160, 250], [1160, 400], [1080, 400]], k ?? '#7a3320')); two(c, (k) => P(c, [[380, 478], [960, 300], [1540, 478], [1500, 500], [420, 500]], k ?? '#e07a3f'), 12); N(22, (i) => { const u = i / 21, x = 420 + u * 1080; L(c, lp(960, x, 0.18), 312 + 0, x, 484, al('#b9552a', 0.9), 5); });
};
export const G0418CopraKiln = () => <Scene bg={BG} d={DRAW} />;
