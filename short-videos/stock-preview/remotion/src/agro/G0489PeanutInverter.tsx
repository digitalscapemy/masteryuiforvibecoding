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
const sP = (c, f, b = 12, y = 7) => shadow(c, 'rgba(50,30,14,0.4)', b, 3, y, f);
const fuzz = (c, r, n, x0, y0, w, h, ks, o = 0.25) => N(n, () => { const x = x0 + r() * w, y = y0 + r() * h, a = r() * 6; L(c, x, y, x + cos(a) * 9, y + sin(a) * 6, al(ks[floor(r() * ks.length)], o), 1.5); });
const BG = (c) => { const r = mulberry32(5); c.fillStyle = '#a9d5e4'; c.fillRect(0, 0, W, H); fuzz(c, r, 2600, 0, 0, W, 640, ['#ffffff', '#7fb8cc'], 0.25); sP(c, () => C(c, 1560, 210, 100, '#ffd877')); c.setLineDash([16, 12]); C(c, 1560, 210, 84, null, '#e9a93a', 5); c.setLineDash([]); [[420, 180, 1], [1010, 120, 0.75]].forEach(([x, y, s]) => { sP(c, () => { [[0, 0, 70], [75, 16, 52], [-78, 18, 50], [24, -34, 54]].forEach(([a, b, d]) => C(c, x + a * s, y + b * s, d * s, '#ffffff')); }); }); [['#8fc07a', 520, 34, 0.14], ['#6fa862', 600, 24, 0.2]].forEach(([k, y, a, f], j) => { const p = N(50, (i) => [i * 40 - 20, y + a * sin(i * f + j * 2)]); sP(c, () => P(c, [[-20, H], ...p, [W + 20, H]], k), 14, -4); c.setLineDash([18, 13]); P(c, p.map(([x, yy]) => [x, yy + 18]), null, al('#ffffff', 0.55), 4, true); c.setLineDash([]); fuzz(c, r, 1100, 0, y, W, 130, ['#ffffff', '#3f6f3a']); }); };
const FG = (c) => grain(c, 0.3);
const plant = (c, x, y, a, s, t, ph) => at(c, x, y, a, s, () => { // akar dan kacang di bawah (y+), daun di atas
  N(5, (i) => { const q = PI / 2 + (i - 2) * 0.42, l = 64 + (i % 2) * 20, sw = 0.08 * wave(t, 3, ph + i * 0.2), ex = cos(q + sw) * l, ey = sin(q + sw) * l; M(c, [[0, 0], [ex * 0.5 + 4, ey * 0.5], [ex, ey]], null, '#c9a46a', 4, true); at(c, ex, ey, q + sw, 1, () => { c.save(); c.translate(2, 3); M(c, [[0, -11], [14, -12], [22, -8], [30, -12], [44, 0], [30, 12], [22, 8], [14, 12], [0, 11]], al('#3a2412', 0.35)); c.restore(); M(c, [[0, -11], [14, -12], [22, -8], [30, -12], [44, 0], [30, 12], [22, 8], [14, 12], [0, 11]], '#e9c48a', '#b98a4c', 2.5); [[10, -3], [33, 3], [12, 5], [31, -4]].forEach(([p, r]) => C(c, p, r, 2, '#b98a4c')); }); });
  N(7, (i) => { const q = -PI / 2 + (i - 3) * 0.42, l = 74 - abs(i - 3) * 6; [[0, 1], [0.5, 0.72], [-0.5, 0.72]].forEach(([d, k]) => { const ex = cos(q) * l * 0.66, ey = sin(q) * l * 0.66; E(c, ex + cos(q + d) * 26 * k + 2, ey + sin(q + d) * 26 * k + 3, 24, 14, al('#16301a', 0.25), null, 0, q + d); E(c, ex + cos(q + d) * 26 * k, ey + sin(q + d) * 26 * k, 24, 14, i % 2 ? '#4f9a50' : '#6fb85c', null, 0, q + d); }); L(c, 0, 0, cos(q) * l * 0.7, sin(q) * l * 0.7, '#3f7a42', 4); }); });
const DRAW = (c, t) => {
  const GY = 850, SP = 190, n = 4, mv = fr(t * n) * SP; // mesin diam, tanah ke kiri, mesin menghadap kanan
  const soil = (y, k, a, ph) => { const p = N(98, (i) => [i * 20, y + a * sin((i * 20 + t * n * SP) / (n * SP) * TAU * 2 + ph)]); c.save(); c.translate(0, -5); P(c, [[0, H], ...p, [W, H]], al('#3a2412', 0.25)); c.restore(); P(c, [[0, H], ...p, [W, H]], k); c.setLineDash([16, 12]); c.lineDashOffset = fr(t) * 28 * 27; P(c, p.map(([x, yy]) => [x, yy + 16]), null, al('#fff3d6', 0.55), 4, true); c.setLineDash([]); }; soil(GY, '#e3bd84', 6, 0);
  // tanaman berdiri di kanan
  for (let i = -1; i < 6; i++) { const x = 1180 + i * SP - mv + SP; if (i >= 0) plant(c, x, GY - 4, 0, 1, t, 0.3); }
  // laluan angkat: (1160,GY) -> naik -> puncak (760, 430) -> terbalik -> baris windrow (420, GY-40)
  const path = (u) => { const p = [[1180, GY - 4, 0], [1030, GY - 110, -0.25], [880, GY - 250, -0.5], [730, GY - 385, -0.9], [590, GY - 395, -1.9], [500, GY - 260, -2.8], [470, GY - 92, -PI]]; const q = cl(u, 0, 0.9999) * (p.length - 1), i = floor(q), f = q - i; return [0, 1, 2].map((k) => lp(p[i][k], p[i + 1][k], f)); };
  // longgokan windrow ke kiri
  for (let i = 0; i < 4; i++) { const x = 470 - (i + fr(t * n)) * SP; plant(c, x, GY - 92, PI, 1, t, 0.3); }
  // penghantar
  const A = [1120, GY - 20], B = [690, GY - 440], an = atan2(B[1] - A[1], B[0] - A[0]), ln = hypot(B[0] - A[0], B[1] - A[1]); at(c, A[0], A[1], an, 1, () => { c.save(); c.translate(-6, 10); R(c, -40, -26, ln + 80, 52, al('#3a2412', 0.3), 26); c.restore(); R(c, -40, -26, ln + 80, 52, '#c8453a', 26); R(c, -28, -14, ln + 56, 28, '#7f2620', 14); N(19, (i) => { const x = fr(i / 19 + t * n) * (ln + 30) - 15; L(c, x, -26, x, -48, '#f2c65a', 7); }); c.setLineDash([14, 11]); R(c, -34, -20, ln + 68, 40, null, 20, '#fff0dc', 3); c.setLineDash([]); [0, ln].forEach((x) => { C(c, x, 0, 24, '#f2c65a'); C(c, x, 0, 9, '#7f2620'); N(4, (i) => C(c, x + cos(TAU * n * t + i * 1.57) * 16, sin(TAU * n * t + i * 1.57) * 16, 3.5, '#7f2620')); }); });
  const K = 5; N(K, (i) => { const u = (i + fr(t * n)) / K, [x, y, a] = path(u); plant(c, x, y - 34 * ss(0, 0.15, u) * (1 - ss(0.85, 1, u)), a, 1, t, 0.3); N(3, (q) => { const k = fr(2 * n * t + q / 3); if (u < 0.75) C(c, x + (q - 1) * 22, y + 50 + k * k * 260, 7 * (1 - k * 0.4), al('#c99a5c', 1 - k)); }); });
  // mata penggali
  P(c, [[1130, GY + 34], [1270, GY + 50], [1275, GY + 62], [1110, GY + 60]], '#8fa3ad'); L(c, 1140, GY + 44, 1090, GY - 170, '#7f2620', 20); 
  sPp(c, t, GY); soil(GY + 70, '#cf9f62', 7, 1.4); soil(GY + 140, '#b07f48', 6, 3);
};
const sPp = (c, t, GY) => { // bingkai + roda
  const W1 = (x, r) => { C(c, x + 5, GY - r + 14, r, al('#3a2412', 0.3)); C(c, x, GY - r + 6, r, '#3f3a3c'); C(c, x, GY - r + 6, r * 0.6, '#f2c65a'); N(6, (i) => C(c, x + cos(TAU * 2 * t + i * 1.047) * r * 0.4, GY - r + 6 + sin(TAU * 2 * t + i * 1.047) * r * 0.4, r * 0.08, '#7f2620')); c.setLineDash([10, 9]); C(c, x, GY - r + 6, r * 0.84, null, al('#fff', 0.5), 3); c.setLineDash([]); }; L(c, 980, GY - 90, 960, GY - 210, '#7f2620', 18); W1(985, 62); R(c, 1080, GY - 210, 360, 26, '#c8453a', 12); };
export const G0489PeanutInverter = () => <Scene bg={BG} d={DRAW} fg={FG} />;
