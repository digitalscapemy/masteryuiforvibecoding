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
const BK = '#2b2a2c', CR = '#f8edd6', MT = '#a5d6c3', TM = '#dc4a32', OC = '#eeb244';
const BG = (c) => { c.fillStyle = CR; c.fillRect(0, 0, W, H); [[260, 250, 230, MT], [1330, 300, 300, '#f6d28e'], [1760, 560, 190, '#f2b8a0']].forEach(([x, y, r, k]) => M(c, N(8, (i) => { const a = i * TAU / 8, d = r * (1 + 0.16 * sin(i * 2.6 + x)); return [x + cos(a) * d * 1.2, y + sin(a) * d]; }), k)); N(6, (i) => { const x = i * 350 - 50, h = 190 + (i * 97) % 210; R(c, x + 14, 880 - h, 240, h, '#e9dcc0'); N(floor(h / 52), (j) => N(4, (m) => R(c, x + 40 + m * 52, 900 - h + j * 52, 26, 30, '#d8c8a6'))); }); R(c, -10, 0, W + 20, 54, BK); R(c, -10, 54, W + 20, 13, OC); // pagar + lantai
  R(c, -10, 930, W + 20, 160, '#d9b98a'); N(13, (i) => L(c, i * 170 - 60, 930, i * 190 - 220, H, '#bf9c6a', 4)); R(c, -10, 734, W + 20, 17, BK, 8); R(c, -10, 916, W + 20, 12, BK); N(39, (i) => { const x = i * 50 + 10; L(c, x, 750, x, 920, BK, 5); if (i % 3 === 1) { c.beginPath(); c.ellipse(x, 834, 15, 36, 0, 0, TAU); pt(c, i % 2 ? TM : OC); } }); [[1680, 930], [120, 930]].forEach(([x, y], i) => { P(c, [[x - 60, y - 96], [x + 60, y - 96], [x + 44, y + 40], [x - 44, y + 40]], i ? MT : TM); N(4, (m) => P(c, [[x - 52 + m * 28, y - 50], [x - 38 + m * 28, y - 70], [x - 24 + m * 28, y - 50], [x - 38 + m * 28, y - 30]], CR)); N(9, (m) => leaf(c, x, y - 94, -PI / 2 + (m - 4) * 0.33, 190 - abs(m - 4) * 13, 17, m % 2 ? '#4f8a68' : '#2f6a54')); }); };
const FG = (c) => { const r = mulberry32(4); N(900, () => C(c, r() * W, r() * H, 0.8 + r() * 1.7, al(r() > 0.5 ? '#fff' : BK, 0.11))); grain(c, 0.35); };
const DRAW = (c, t) => {
  const PL = [[400, 0.95, 0.0, MT], [830, 1.1, 0.3, OC], [1260, 1, 0.6, TM]]; const wn = (p) => 0.07 * wave(t, 2, p) + 0.022 * wave(t, 5, p * 2);
  PL.forEach(([x, s, p, k], n) => { const a = wn(p); at(c, x, 54, a, s, () => { c.beginPath(); c.arc(0, 16, 15, 0, TAU); pt(c, null, BK, 7); L(c, 0, 30, 0, 64, BK, 6); M(c, [[-92, 150], [-62, 84], [0, 62], [62, 84], [92, 150]], null, BK, 7, true); // baldi
      P(c, [[-104, 146], [104, 146], [82, 300], [-82, 300]], k); P(c, [[36, 146], [104, 146], [82, 300], [26, 300]], sh(k, -0.14)); R(c, -112, 136, 224, 22, BK, 9); N(6, (i) => { const u = (i - 2.5) / 2.5; P(c, [[u * 82 - 9, 224], [u * 82, 196], [u * 82 + 9, 224], [u * 82, 252]], n === 1 ? TM : CR); }); E(c, 0, 145, 88, 9, '#7a4a2e'); N(7, (i) => leaf(c, -60 + i * 20, 144, -PI / 2 + (i - 3) * 0.24, 42 + 8 * sin(i * 2), 9, i % 2 ? '#4f8a68' : '#2f6a54')); R(c, -26, 296, 52, 14, BK, 6); });
    // pokok ke bawah: rantai tangguh dengan lengah
    const ox = x - sin(a) * 308 * s, oy = 54 + cos(a) * 308 * s; const br = [[-0.52, 300, -1], [0.06, 372, 1], [0.56, 290, 1]]; br.forEach(([b0, ln, cv], bi) => { const pt3 = N(10, (i) => { const u = i / 9, b = b0 * (1 - u * 0.95) - wn(p - 0.06 - u * 0.09) * (0.6 + u * 1.7) ; return [ox + (sin(b0) * ln * (u - u * u * 0.4) - sin(-b + b0 * (1 - u * 0.95)) * ln * u) * s, oy + ln * s * u * (1 - 0.12 * abs(b0))]; }); M(c, pt3, null, BK, 13 * s, true); M(c, pt3, null, '#4f8a68', 7.5 * s, true);
      N(7, (i) => { const [px, py] = pt3[i + 2] ?? pt3[9], d = (i + bi) % 2 ? 1 : -1, lo = 0.11 * wave(t, 2, p - 0.18 - i * 0.03); at(c, px, py, (d > 0 ? 0.5 : PI - 0.5) + lo, s * (1 - i * 0.03), () => { M(c, [[0, 0], [20, -22], [40, -16], [58, -30], [74, -12], [98, 0], [74, 13], [56, 28], [38, 15], [18, 20]], i % 2 ? '#4f8a68' : '#2f6a54'); L(c, 5, 0, 80, 0, CR, 3); N(3, (m) => { L(c, 24 + m * 18, 0, 34 + m * 18, -11, CR, 2.2); L(c, 24 + m * 18, 0, 34 + m * 18, 11, CR, 2.2); }); }); });
      N(4, (i) => { const [px, py] = pt3[4 + i], d = (i + bi) % 2 ? -1 : 1, rp = ss(0.05, 0.6, fr(t + 0.3 + bi * 0.11 + i * 0.07 + n * 0.13)) * (1 - ss(0.84, 0.99, fr(t + 0.3 + bi * 0.11 + i * 0.07 + n * 0.13))), r = (21 + 7 * rp) * s, hx = px + d * 27 * s - wn(p - 0.2) * 40, hy = py + 44 * s; M(c, [[px, py], [px + d * 17 * s, py + 8], [hx, hy - r]], null, BK, 4, true); C(c, hx, hy, r, pal(['#9fc46a', '#e6bf4a', '#ea7f38', TM], rp)); c.beginPath(); c.arc(hx, hy, r, -PI * 0.1, PI * 0.72); c.arc(hx - r * 0.3, hy - r * 0.2, r * 0.96, PI * 0.55, 0, true); c.closePath(); pt(c, al(BK, 0.14)); E(c, hx - r * 0.35, hy - r * 0.38, r * 0.2, r * 0.12, CR, null, 0, -0.6); N(5, (m) => leaf(c, hx, hy - r + 2, PI / 2 + (m - 2) * 0.72, 13 * s, 3.5, '#2f6a54')); }); }); });
  // rama-rama & daun jatuh
  N(3, (i) => { const a = TAU * (t + i / 3), x = 1560 + cos(a) * 230 - i * 40, y = 330 + sin(2 * a) * 90 + i * 40, f = 0.3 + 0.7 * abs(wave(t, 16, i * 0.3)); at(c, x, y, 0.3 * sin(a), 1, () => { [-1, 1].forEach((d) => at(c, 0, 0, 0, [d * f, 1], () => { M(c, [[0, 0], [18, -30], [46, -26], [36, 0]], [TM, OC, MT][i]); M(c, [[0, 0], [30, 4], [30, 24], [10, 22]], BK); })); R(c, -2.5, -14, 5, 32, BK, 3); }); });
};
export const G0592UpsideDownTomatoes = () => <Scene bg={BG} d={DRAW} fg={FG} />;
