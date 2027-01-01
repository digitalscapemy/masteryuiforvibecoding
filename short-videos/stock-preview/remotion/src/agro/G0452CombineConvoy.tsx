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
const I = iso(960, 120, 62);
const TXW = (() => { let o; return () => (o ??= (() => { const c = mk(700, 700, 1), r = mulberry32(5); c.fillStyle = '#e2b347'; c.fillRect(0, 0, 700, 700); N(9000, () => { const x = r() * 700, y = r() * 700; L(c, x, y, x + 5, y - 9, ['#f6d476', '#c8922c', '#eec35c', '#b27c22'][floor(r() * 4)], 1.8); }); return c.canvas; })()); })();
const BG = (c) => { c.fillStyle = '#c99a4c'; c.fillRect(0, 0, W, H); const r = mulberry32(8); N(5200, () => { const x = -14 + r() * 40, y = -14 + r() * 40, p = I(x, y); if (p[0] < -30 || p[0] > W + 30 || p[1] < -20 || p[1] > H + 20) return; const q = I(x + 0.5, y); L(c, p[0], p[1], q[0], q[1], al(r() > 0.5 ? '#e6c583' : '#9c7030', 0.5), 2.4); }); };
const comb = (c, x, y, t, k, ph) => { const B = (a, b, z, w, d, h, kk) => box(c, I, x + a, y + b, z, w, d, h, kk), wh = (a, b, r) => { const p = I(x + a, y + b, r); E(c, p[0], p[1], r * 54, r * 62, '#23262a', null, 0, 0); E(c, p[0], p[1], r * 26, r * 30, '#f0c23c'); N(4, (i) => { const q = i * 1.57 - t * TAU * 6; C(c, p[0] + cos(q) * r * 16, p[1] + sin(q) * r * 19, 2.5, '#7a5f14'); }); };
  P(c, [I(x - 0.3, y - 0.2), I(x + 5.4, y - 0.9), I(x + 5.7, y + 3.5), I(x - 0.1, y + 2.6)], al('#5a3a10', 0.28)); wh(3.4, 0.0, 0.62); wh(0.5, 0.1, 0.42); B(0, 0.25, 0.7, 3.9, 1.9, 1.15, k); B(0.1, 0.35, 1.85, 2.2, 1.7, 0.5, sh(k, -0.06)); const gp = [I(x + 0.25, y + 0.5, 2.36), I(x + 2.15, y + 0.5, 2.36), I(x + 2.15, y + 1.9, 2.36), I(x + 0.25, y + 1.9, 2.36)]; P(c, gp, '#f3cf6a'); B(2.9, 0.5, 1.85, 1.0, 1.4, 0.95, '#9fd4e8'); B(2.85, 0.45, 2.8, 1.1, 1.5, 0.12, '#f4f4ee'); B(0.4, 0.25, 1.2, 3.1, 1.91, 0.14, '#f6f2e6'); wh(3.4, 2.25, 0.66); wh(0.5, 2.2, 0.44);
  B(3.9, 0.9, 0.5, 0.8, 0.7, 0.6, sh(k, -0.2)); B(4.6, -1.0, 0.1, 0.5, 4.6, 0.55, k); for (let i = 0; i < 6; i++) { const a = t * TAU * 5 + i * 1.047, z = 0.85 + sin(a) * 0.5, xx = x + 5.35 + cos(a) * 0.5; L(c, ...I(xx, y - 0.95, z), ...I(xx, y + 3.55, z), sh('#ffd44a', sin(a) * 0.3), 4.5); } N(5, (i) => { const p = I(x + 5.35, y - 0.9 + i * 1.1, 0.85); C(c, p[0], p[1], 5, '#3a3c3a'); });
  N(12, (i) => { const u = fr(3 * t + i / 12 + ph), p = I(x - 0.2 - u * 2.6, y + 1.2 + sin(i * 5) * 0.9 * u, 1.3 - u * 1.2); C(c, p[0], p[1], 7 + u * 26, al('#f6dc9a', 0.5 * (1 - u))); }); };
const DRAW = (c, t) => {
  const D = 8, s = t * D; // tanah bergerak -x: gandum belum dituai
  const edge = (y) => y < -14 ? 99 : 0; const tx = TXW();
  const wheat = (x0, x1, y0, y1, z) => { const q = I(0, 0, z); c.save(); c.beginPath(); [I(x0, y0, z), I(x1, y0, z), I(x1, y1, z), I(x0, y1, z)].forEach((p, i) => (i ? c.lineTo(...p) : c.moveTo(...p))); c.clip(); const ux = 62 * 0.866 * 8 / 700, uy = 62 * 0.5 * 8 / 700; c.transform(ux, uy, -ux, uy, q[0], q[1]); const ox = fr(-t) * 700; for (let a = floor(x0 / 8) - 1; a <= x1 / 8 + 1; a++) for (let b = floor(y0 / 8); b <= y1 / 8; b++) c.drawImage(tx, a * 700 + ox - 0, b * 700); c.restore(); N(3, (i) => { const k = fr(i / 3 + t), xx = lp(x1, x0, k); P(c, [I(xx, y0, z), I(xx + 1.5, y0, z), I(xx + 1.1, y1, z), I(xx - 0.4, y1, z)], al('#fff0b0', 0.13 * sin(PI * k))); }); };
  const face = (x0, x1, y, z) => P(c, [I(x0, y, 0), I(x1, y, 0), I(x1, y, z), I(x0, y, z)], LG(c, 0, I(x0, y, z)[1], 0, I(x0, y, 0)[1], '#c08a28', '#6f4a14')); const faceX = (x, y0, y1, z) => P(c, [I(x, y0, 0), I(x, y1, 0), I(x, y1, z), I(x, y0, z)], '#8a5f1c');
  const Z = 0.75, M = [[10.6, -1.2], [6.6, 3.3], [2.6, 7.8]]; // kedudukan kepala (x+5.3)
  // jejak pada tunggul
  N(3, (i) => { const [mx, my] = M[i]; [0.35, 2.2].forEach((d) => P(c, [I(-16, my + d), I(mx, my + d), I(mx, my + d + 0.28), I(-16, my + d + 0.28)], al('#7a5526', 0.3))); });
  wheat(-16, 32, -16, M[0][1] - 1, Z); face(-16, 32, M[0][1] - 1, Z);
  wheat(M[0][0] + 5.2, 32, M[0][1] - 1, M[0][1] + 3.5, Z); face(M[0][0] + 5.2, 32, M[0][1] + 3.5, Z); comb(c, M[0][0], M[0][1], t, '#d63a2c', 0);
  wheat(M[1][0] + 5.2, 32, M[1][1] - 1, M[1][1] + 3.5, Z); comb(c, M[1][0], M[1][1], t, '#d63a2c', 0.3);
  wheat(M[2][0] + 5.2, 32, M[2][1] - 1, M[2][1] + 3.5, Z); comb(c, M[2][0], M[2][1], t, '#d63a2c', 0.6);
  // troli bijirin di sisi
  const gx = -2.6 + 0.5 * wave(t, 1), gy = 3.4; 
  c.fillStyle = LG(c, 0, 0, 0, H, al('#fff6dc', 0.5), al('#fff6dc', 0), al('#fff6dc', 0), al('#8a5a1a', 0.25)); c.fillRect(0, 0, W, H);
};
export const G0452CombineConvoy = () => <Scene bg={BG} d={DRAW} />;
