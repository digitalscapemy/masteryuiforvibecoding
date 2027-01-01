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
const X = 620;
const past = (c, r, n, x0, y0, w, h, ks, a, l, lw, op) => N(n, () => { const x = x0 + r() * w, y = y0 + r() * h, q = a + (r() - 0.5) * 0.5, e = l * (0.5 + r()); L(c, x, y, x + cos(q) * e, y + sin(q) * e, al(ks[floor(r() * ks.length)], op), lw * (0.5 + r())); });
const BG = (c) => { const r = mulberry32(12); c.fillStyle = LG(c, 0, 0, 0, 720, '#b9a5d6', '#f2b7a8', '#ffe0a8'); c.fillRect(0, 0, W, H); past(c, r, 1500, -40, -20, W, 560, ['#c9b6e2', '#f6c6b6', '#a894cc', '#ffd9b8'], 0.1, 90, 9, 0.28); C(c, 1500, 470, 90, '#fff2c8'); glow(c, 1500, 470, 300, '#fff2c8', 0.6);
  P(c, [[0, 560], [400, 520], [900, 565], [1400, 510], [W, 560], [W, H], [0, H]], '#9c8fae'); past(c, r, 500, -40, 560, W, 90, ['#b3a6c4', '#82769c'], 0, 90, 8, 0.4); P(c, [[0, 640], [700, 610], [1300, 650], [W, 615], [W, H], [0, H]], '#c9a552'); past(c, r, 1900, -40, 630, W, 460, ['#e0bd66', '#a8863a', '#f2d78a', '#8f8a3c', '#c98f3c'], -0.15, 70, 9, 0.45);
  [[1180, 690, 0.5], [1420, 650, 0.34], [1660, 720, 0.62], [1010, 645, 0.28]].forEach(([x, y, s]) => { E(c, x + 60 * s, y + 6, 190 * s, 20 * s, al('#6b4a3a', 0.4)); P(c, [[x - 26 * s, y], [x - 16 * s, y - 190 * s], [x + 20 * s, y - 190 * s], [x + 30 * s, y]], '#a8492e'); P(c, [[x - 20 * s, y - 120 * s], [x - 90 * s, y - 250 * s], [x - 70 * s, y - 255 * s], [x + 4 * s, y - 150 * s], [x + 90 * s, y - 260 * s], [x + 106 * s, y - 250 * s], [x + 26 * s, y - 120 * s]], '#6b5444'); N(9, (i) => { const a = (i / 9) * TAU, cx = x + cos(a) * 110 * s, cy = y - 310 * s + sin(a) * 56 * s; E(c, cx, cy, 90 * s, 62 * s, ['#5f7a3c', '#7f9a4a', '#4a6334'][i % 3]); past(c, r, 34, cx - 80 * s, cy - 50 * s, 160 * s, 90 * s, ['#8fab55', '#3f5630', '#b3c46a'], 0.9, 26 * s, 8 * s, 0.6); }); });
};
const DRAW = (c, t) => {
  const r = mulberry32(5), op = 0.5 - 0.5 * cos(TAU * t), o = op * op * (3 - 2 * op);
  E(c, X + 120, 1030, 460, 46, al('#5b3a2c', 0.45));
  // batang merah (gabus dah dibuang)
  const tr = [[X - 190, 1060], [X - 160, 880], [X - 140, 560], [X - 150, 330], [X + 150, 330], [X + 146, 560], [X + 170, 880], [X + 210, 1060]]; M(c, tr, LG(c, X - 180, 0, X + 190, 0, '#d9683a', '#b8472a', '#7a2a1e')); clip(c, (q) => tr.forEach((p, i) => (i ? q.lineTo(...p) : q.moveTo(...p))), () => past(c, r, 420, X - 190, 330, 380, 740, ['#e98a54', '#8f3422', '#f2a873', '#a83e26'], PI / 2, 60, 9, 0.5));
  // dahan & gabus atas
  const up = [[X - 168, 360], [X - 190, 200], [X - 420, 40], [X - 460, -40], [X - 300, -40], [X - 60, 130], [X + 40, -40], [X + 190, -40], [X + 130, 130], [X + 400, 10], [X + 470, 60], [X + 210, 240], [X + 170, 360]]; P(c, up, '#7d6a58'); clip(c, (q) => up.forEach((p, i) => (i ? q.lineTo(...p) : q.moveTo(...p))), () => past(c, r, 620, X - 480, -60, 960, 430, ['#a8937c', '#54453a', '#c9b59a', '#6b5848'], 1.2, 46, 11, 0.6)); L(c, X - 166, 362, X + 168, 362, '#3d2f28', 12);
  // kepingan kulit melengkung terbuka di kanan
  const n = 14, B = (v, y) => { const w = 330, a = o * 1.9 * pow(v, 1.15), x = X + 168 - w * (1 - v) * 0 - w + w * v; const px = X - 150 + v * 310, off = o * (230 * v + 60 * v * v); return [px + off + o * 46 * sin(v * PI) * 1, y + o * 70 * v * v * (y / 900)]; };
  const L0 = (v) => [lp(X - 168, X + 176, v) + o * (150 + 330 * v - 60 * sin(PI * v)), 372 + o * 34 * v], L1 = (v) => [lp(X - 176, X + 196, v) + o * (110 + 420 * v - 90 * sin(PI * v)), 985 + o * 26 * v]; const pth = [...N(n, (i) => L0(i / (n - 1))), ...N(n, (i) => L1(1 - i / (n - 1)))];
  c.save(); c.translate(26 * o, 20 * o); P(c, pth, al('#3d1a12', 0.35 * o)); c.restore(); for (let i = 0; i < n - 1; i++) { const v = i / (n - 1), v2 = (i + 1.06) / (n - 1), s = sin(PI * v) * 0.24 - 0.1 - v * 0.15 * o; P(c, [L0(v), L0(min(1, v2)), L1(min(1, v2)), L1(v)], sh('#a08a70', s)); } const q2 = mulberry32(9); N(330, () => { const v = q2() * 0.98, u = q2(), a = L0(v), b = L1(v), l = 0.03 + q2() * 0.05, kk = ['#c9b59a', '#5f4f42', '#8a755f', '#e0cfb4'][floor(q2() * 4)], w = 4 + q2() * 9; L(c, lp(a[0], b[0], u), lp(a[1], b[1], u), lp(a[0], b[0], min(1, u + l)) + 5, lp(a[1], b[1], min(1, u + l)), al(kk, 0.6), w); });
  // tepi dalam kulit (jingga pucat)
  const e0 = L0(0), e1 = L1(0); P(c, [e0, e1, [e1[0] - 26 - 16 * o, e1[1] - 6], [e0[0] - 22 - 16 * o, e0[1] + 4]], '#f0b98a'); L(c, e0[0] - 12, e0[1] + 20, e1[0] - 16, e1[1] - 20, al('#c97a4c', 0.7), 6);
  // daun berkibar
  const q3 = mulberry32(3); N(190, (i) => { const a = q3() * TAU, d = sqrt(q3()), x = X + cos(a) * d * 620, y = 20 + sin(a) * d * 120 - 30, w = wave(t, 2, q3()) * 0.16; leaf(c, x, y, q3() * 6 + w, 42 + q3() * 30, 13 + q3() * 7, ['#5f7a3c', '#7f9a4a', '#4a6334', '#a3b562', '#3a5230'][floor(q3() * 5)], al('#dfe3a0', 0.35)); });
  N(5, (i) => { const k = fr(t + i / 5), x = X - 300 + i * 190 + 40 * sin(TAU * (k + i * 0.3)); leaf(c, x, 130 + k * 900, TAU * k + i, 44, 14, al('#8aa04e', sin(PI * k))); });
};
const FG = (c) => grain(c, 0.55);
export const G0445CorkOakStrip = () => <Scene bg={BG} d={DRAW} fg={FG} />;
