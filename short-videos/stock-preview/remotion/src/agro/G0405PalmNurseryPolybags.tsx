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
const BG = (c) => {
  c.fillStyle = LG(c, 0, 0, 0, 470, '#f7d9a6', '#fbe9c8', '#dfeedd'); c.fillRect(0, 0, W, H); const r = mulberry32(6);
  const hill = (y, a, k, f) => { P(c, [[0, H], ...N(50, (i) => [i * 40, y + a * sin(i * f + y) + a * 0.5 * sin(i * f * 2.3)]), [W + 40, H]], k); for (let i = 0; i < 260; i++) { const x = r() * W, yy = y + a * sin((x / 40) * f + y) + a * 0.5 * sin((x / 40) * f * 2.3) + 8 + r() * 60; E(c, x, yy, 10 + r() * 40, 3 + r() * 7, al(r() > 0.5 ? '#ffffff' : '#14402f', 0.05)); } };
  hill(330, 34, '#a9cdb6', 0.16); hill(385, 26, '#7db391', 0.23); hill(430, 14, '#4f9270', 0.3);
  N(70, (i) => { const x = i * 28 + r() * 10, y = 424 + 14 * sin((x / 40) * 0.3 + 430); N(7, (j) => leaf(c, x, y, -PI / 2 + (j - 3) * 0.5, 20, 3, '#2d6b4f')); });
  c.fillStyle = LG(c, 0, 450, 0, H, '#d08a5a', '#b5623a'); P(c, [[0, 452], [W, 446], [W, H], [0, H]], c.fillStyle); N(900, () => { const y = 460 + r() * 620; E(c, r() * W, y, 20 + r() * 60 * (y / H), 2 + r() * 5, al(r() > 0.5 ? '#f0b583' : '#8a3f22', 0.14)); }); grain(c, 0.3);
};
const ROW = N(7, (j) => { const z = j / 6, y = 505 + 545 * pow(z, 1.45), s = 0.3 + 0.95 * pow(z, 1.2); return {y, s, n: 9 + 2 * (6 - j) * 2, j}; });
const DRAW = (c, t) => {
  ROW.forEach(({y, s, n, j}) => {
    const sp = 215 * s, k0 = Math.ceil(W / sp / 2) + 1;
    for (let i = -k0; i <= k0; i++) {
      const x = W / 2 + (i + (j % 2) * 0.5) * sp, h = ((i * 37 + j * 91) % 17) / 17, kn = (i + 40) % 4 === 2 && j % 2 === 1;
      E(c, x + 20 * s, y + 4 * s, 66 * s, 14 * s, al('#5a2312', 0.4));
      if (kn) { // perenjis berputar
        L(c, x, y, x, y - 150 * s, '#37566a', 9 * s); C(c, x, y - 152 * s, 11 * s, '#e9a23b'); const a = TAU * (2 * t + h); [0, PI].forEach((o) => { const q = a + o, dx = cos(q), L1 = 205 * s * dx; N(13, (m) => { const u = fr(m / 13 + 4 * t); C(c, x + L1 * u + 4 * sin(m * 5) * s, y - 152 * s - 110 * s * u * (1 - u) * 2.2 + 130 * s * u * u + sin(q) * 40 * s * u, (2 + 5 * u) * s, al('#ffffff', 0.85 * (1 - u * 0.6))); }); }); continue;
      }
      P(c, [[x - 46 * s, y - 92 * s], [x + 46 * s, y - 92 * s], [x + 38 * s, y + 6 * s], [x - 38 * s, y + 6 * s]], '#2b2730'); P(c, [[x - 46 * s, y - 92 * s], [x - 20 * s, y - 92 * s], [x - 22 * s, y + 6 * s], [x - 38 * s, y + 6 * s]], '#5a5466'); E(c, x, y - 92 * s, 46 * s, 12 * s, '#7a3d22'); L(c, x + 14 * s, y - 70 * s, x + 20 * s, y - 20 * s, al('#8b86a0', 0.6), 3 * s);
      const w = wave(t, 2, -x / 1400 + j * 0.13) * 0.05;
      [[-2.75, 120], [-0.4, 118], [-2.45, 150], [-0.72, 146], [-2.1, 165], [-1.05, 170], [-1.57, 178]].forEach(([a, l], q) => { const L2 = l * s * (0.85 + 0.3 * h), a2 = a + w * (1 + q * 0.2) + (h - 0.5) * 0.3, k = ['#2c6b3d', '#3a8147', '#4c9a4b', '#6db356', '#86c65e', '#a5d86c', '#c4e67e'][q]; leaf(c, x, y - 92 * s, a2, L2, 17 * s, k, sh(k, 0.35), 24 * s * (cos(a2) > 0 ? 1 : -1)); N(3, (m) => { const u = 0.55 + m * 0.13, b = 24 * s * (cos(a2) > 0 ? 1 : -1) * u * u; at(c, x, y - 92 * s, a2, 1, () => L(c, L2 * u, b, L2 * (u + 0.07), b + (m % 2 ? 15 : -15) * s, sh(k, -0.35), 2.5 * s)); }); });
    }
  });
};
export const G0405PalmNurseryPolybags = () => <Scene bg={BG} d={DRAW} />;
