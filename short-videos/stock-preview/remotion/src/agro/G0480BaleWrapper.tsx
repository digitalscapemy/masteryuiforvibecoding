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
const I = iso(1080, 560, 120);
const BG = (c) => { c.fillStyle = LG(c, 0, 0, W, H, '#e9f4cf', '#cfe6a8'); c.fillRect(0, 0, W, H); P(c, [I(-4.2, -3), I(4, -3), I(4, 3.6), I(-4.2, 3.6)], '#9fcf6a'); P(c, [I(-4.2, 3.6), I(4, 3.6), I(4, 3.6, -0.45), I(-4.2, 3.6, -0.45)], '#8a6a44'); P(c, [I(4, -3), I(4, 3.6), I(4, 3.6, -0.45), I(4, -3, -0.45)], '#6f5334'); for (let i = 0; i < 8; i++) P(c, [I(-4.2, -3 + i * 0.83), I(4, -3 + i * 0.83), I(4, -2.6 + i * 0.83), I(-4.2, -2.6 + i * 0.83)], i % 2 ? '#a9d873' : '#96c661'); const r = mulberry32(4); N(420, () => { const p = I(-4.1 + r() * 8, -2.9 + r() * 6.4); L(c, p[0], p[1], p[0] + 4, p[1] - 9 - r() * 8, ['#7fb34c', '#c4e88a', '#6a9c3f'][floor(r() * 3)], 2.5); }); };
const cylY = (c, x, y, z, r, l, rot, k, ke, st, n = 36) => { const q = (yy, a, rr = r) => I(x + cos(a) * rr, yy, z + sin(a) * rr); for (let j = 0; j < n; j++) { const a0 = (j / n) * TAU, a1 = ((j + 1.1) / n) * TAU, am = (a0 + a1) / 2; if (cos(am) + sin(am) < -0.3) continue; const lit = sin(am) * 0.4 - 0.08, kk = typeof k === 'function' ? k(fr((am - rot) / TAU)) : k; P(c, [q(y, a0), q(y + l, a0), q(y + l, a1), q(y, a1)], sh(kk, lit > 0 ? lit * 0.5 : lit)); } P(c, N(n, (i) => q(y + l, (i / n) * TAU)), ke, sh(ke, -0.25), 3); if (st) st(q); return q; };
const DRAW = (c, t) => {
  // fasa: 0-0.7 balut, 0.7-0.86 guling keluar, 0.86-1 bal baru masuk
  const wr = ss(0.04, 0.66, t), out = ss(0.7, 0.86, t), nw = ss(0.84, 0.97, t), rot = TAU * 3 * ss(0, 0.7, t), arm = TAU * 8 * t, r = mulberry32(3);
  const bale = (x, y, z, w, ro) => { const k = (u) => mix(['#d9b75a', '#c79f42', '#e8cb78'][floor(u * 30) % 3], '#ffffff', fr(u) < w || w >= 1 ? 0.94 : 0); E(c, ...(() => { const p = I(x, y + 0.85, 0); return [p[0], p[1]]; })(), 150, 66, al('#3f5f1f', 0.25)); cylY(c, x, y, z, 0.86, 1.7, ro, k, w > 0.5 ? '#f7f9fa' : '#e2c36a', (q) => { N(7, (i) => P(c, N(34, (m) => q(y + 1.7, (m / 34) * TAU, 0.11 + i * 0.115)), null, al(w > 0.5 ? '#b9c6cd' : '#a8802c', 0.55), 3)); [0, 1, 2].forEach((i) => L(c, ...q(y + 1.7, ro + i * 2.094, 0.1), ...q(y + 1.7, ro + i * 2.094, 0.74), al(w > 0.5 ? '#b9c6cd' : '#a8802c', 0.6), 4)); }); };
  // bal siap di belakang meninggalkan pelantar
  const done = (dx, a) => ga(c, a, () => bale(-2.9 + dx * 0, -2.4, 0.86, 1, 0)); bale(-3.0, -2.5, 0.86, 1, 0.4);
  // rangka
  box(c, I, -1.2, 2.2, 0.35, 2.4, 0.4, 0.3, '#c9352b'); box(c, I, -1.25, -0.75, 0.3, 0.35, 3.3, 0.32, '#c9352b'); box(c, I, 0.9, -0.75, 0.3, 0.35, 3.3, 0.32, '#d9443a'); 
  // penggelek
  cylY(c, -0.62, -0.5, 0.66, 0.2, 2.3, rot * -4, (u) => (floor(u * 8) % 2 ? '#4a545c' : '#5d6972'), '#8b98a1'); 
  const P0 = [0, -0.2, 1.52]; const inB = [lp(3.3, 0, nw), -0.2, lp(0.86, 1.52, ss(0.5, 1, nw))], outB = [0 - 0, -0.2, 1.52];
  cylY(c, 0.62, -0.5, 0.66, 0.2, 2.3, rot * -4, (u) => (floor(u * 8) % 2 ? '#4a545c' : '#5d6972'), '#8b98a1');
  const ARM = (front) => [0, PI].forEach((o) => { const a = arm + o, x = cos(a) * 1.62, y = 0.65 + sin(a) * 1.62; if ((x + y - 0.65 > 0) !== front) return; const on = 1 - ss(0.68, 0.72, t) + ss(0.97, 1, t); const top = I(0, 0.65, 3.25), q = I(x, y, 3.25), b = I(x, y, 1.0); L(c, top[0], top[1], q[0], q[1], '#8f231b', 30); L(c, top[0], top[1] - 5, q[0], q[1] - 5, '#e0503f', 18); L(c, q[0], q[1], b[0], b[1], '#8f231b', 24); L(c, q[0] - 4, q[1], b[0] - 4, b[1], '#e0503f', 13); const s1 = I(x, y, 1.9), s0 = I(x, y, 1.15); if (on > 0.5) { const tx = I(cos(a + 1.1) * 0.86, 0.65 + sin(a + 1.1) * 0.86, 1.55); P(c, [[s1[0], s1[1]], [s0[0], s0[1]], [tx[0], tx[1] + 36], [tx[0], tx[1] - 36]], al('#ffffff', 0.62)); } R(c, s1[0] - 30, s1[1], 60, s0[1] - s1[1], LG(c, s1[0] - 30, 0, s1[0] + 30, 0, '#ffffff', '#f4f7f8', '#b9c6cd'), 12); E(c, s1[0], s1[1] + 2, 30, 13, '#e3eaee'); E(c, s1[0], s1[1] + 2, 10, 5, '#6d7c86'); });
  ARM(false); if (out < 1) { const fall = ss(0.5, 1, out); ga(c, 1 - ss(0.8, 1, out), () => bale(lp(0, -2.4, out), -0.2, lp(1.52, 0.86, fall), wr * 1.02, rot - out * 3)); } if (nw > 0) ga(c, ss(0, 0.2, nw), () => bale(inB[0], inB[1], inB[2], 0, (1 - nw) * 4)); ARM(true);
  box(c, I, -0.28, 2.15, 0.6, 0.55, 0.5, 2.75, '#d9443a'); const tp = I(0, 2.4, 3.35), ct = I(0, 0.65, 3.35); L(c, tp[0], tp[1], ct[0], ct[1], '#8f231b', 44); L(c, tp[0], tp[1] - 7, ct[0], ct[1] - 7, '#e0503f', 26); C(c, ct[0], ct[1], 34, '#4a545c'); C(c, ct[0], ct[1] - 5, 22, '#aeb9c1');
  [[1.75, 2.45]].forEach(([x, y]) => { const p = I(x, y, 0.5); E(c, p[0], p[1], 52, 60, '#2a3137'); E(c, p[0] - 4, p[1], 26, 31, '#f2c33c'); }); { const p = I(-1.5, 2.6, 0.5); E(c, p[0], p[1], 52, 60, '#2a3137'); E(c, p[0] - 4, p[1], 26, 31, '#f2c33c'); }
};
export const G0480BaleWrapper = () => <Scene bg={BG} d={DRAW} />;
