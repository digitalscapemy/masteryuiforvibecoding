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
const BG = (c) => { c.fillStyle = RG(c, 960, 540, 1150, '#33363b', '#212327', '#121315'); c.fillRect(0, 0, W, H); const r = mulberry32(8); N(46, () => { const x = r() * W, y = r() * H; const p = [[x, y]]; let a = r() * TAU, px = x, py = y; N(7, () => { a += (r() - 0.5) * 1; px += cos(a) * 60; py += sin(a) * 60; p.push([px, py]); }); P(c, p, null, al(r() > 0.5 ? '#4a4e55' : '#0c0d0f', 0.6), 1 + r() * 2.5, true); }); N(900, () => C(c, r() * W, r() * H, 0.6 + r() * 1.7, al(r() > 0.5 ? '#5f646c' : '#08090a', 0.5))); N(60, (i) => { const x = r() * W, y = r() * H; if (hypot(x - 960, y - 540) < 500) return; E(c, x + 2, y + 3, 6, 4, al('#000', 0.5)); E(c, x, y, 6, 4, ['#8a5a34', '#c9a06a', '#5f2f2a'][i % 3], null, 0, r() * 3); }); };
const FG = (c) => grain(c, 0.25);
const RG2 = [[46, 8, 0], [104, 12, 1], [168, 20, 2], [236, 24, 3], [306, 32, 0], [378, 36, 1], [452, 44, 2]];
const spr = (c, k, g, bd) => { const st = ['#e0509a', '#f4f7dc', '#c93f84', '#dff0b0'][k], L1 = [44, 50, 40, 58][k] * g; L(c, 3, 5, L1 + 4, 8, al('#000', 0.4), 8); M(c, [[0, 0], [L1 * 0.5, bd * 5], [L1, 0]], null, st, 6, true); M(c, [[0, -1.5], [L1 * 0.5, bd * 5 - 1.5], [L1, -1.5]], null, al('#fff', 0.5), 2, true); at(c, L1, 0, 0, g, () => { const K = [['#7fd04a', '#c4f27a'], ['#4fae4a', '#a5e070'], ['#8a3a7a', '#5fb84a'], ['#9be05a', '#e0faa0']][k]; if (k === 0 || k === 2) { [-1, 1].forEach((d) => at(c, 0, 0, d * 0.72, 1, () => { M(c, [[0, 0], [12, -14], [28, -16], [36, -5], [31, 3], [36, 9], [26, 17], [11, 12]], al('#000', 0.3)); M(c, [[-1, -2], [11, -16], [27, -18], [35, -7], [30, 1], [35, 7], [25, 15], [10, 10]], LG(c, 0, -14, 30, 12, K[1], K[0]), sh(K[0], -0.35), 1.6); L(c, 2, -1, 24, -1, al('#f4ffdc', 0.7), 2); })); } else if (k === 1) { N(3, (m) => at(c, 0, 0, (m - 1) * 0.85, 1, () => { M(c, [[0, 0], [12, -9], [30, -8], [42, 0], [30, 8], [12, 9]], LG(c, 0, -8, 0, 8, K[1], K[0]), sh(K[0], -0.35), 1.6); L(c, 3, 0, 36, 0, al('#f4ffdc', 0.6), 1.8); })); } else { [-1, 1].forEach((d) => { M(c, [[0, 0], [10, d * 15], [34, d * 25], [56, d * 19], [48, d * 6], [18, d * 1]], LG(c, 0, 0, 40, d * 20, K[0], K[1]), sh(K[0], -0.35), 1.6); M(c, [[6, d * 4], [26, d * 14], [46, d * 17]], null, al('#fff', 0.5), 2.4, true); }); } C(c, 0, 0, 3.5, K[1]); }); };
const DRAW = (c, t) => {
  glow(c, 960, 540, 620, '#8fe05a', 0.1); RG2.map((r, i) => [r, i]).reverse().forEach(([[r, n, k], i]) => { const q = fr(t + 0.62 - i * 0.045), g = (q < 0.3 ? 1.12 * ss(0, 0.2, q) - 0.12 * ss(0.2, 0.3, q) : 1) * (1 - ss(0.84, 0.97, q)), rot = (i % 2 ? -1 : 1) * TAU * t * ({8: 1 / 4, 12: 1 / 4, 20: 1 / 4, 24: 1 / 4, 32: 1 / 4, 36: 1 / 4, 44: 1 / 4})[n]; if (i % 2 === 0) { C(c, 960, 540, r - 8, null, al('#9fd86a', 0.14), 2); }
    N(n, (m) => at(c, 960, 540, rot + m * TAU / n, 1, () => { if (g < 0.06) { E(c, r - 8, 0, 6, 4.5, '#b98a52'); return; } E(c, r - 8, 0, 6, 4.5, '#8a5a34'); at(c, r - 10, 0, 0.06 * wave(t, 2, i * 0.13), 1, () => spr(c, k, g, m % 2 ? 1 : -1)); })); });
  const b = 1 + 0.06 * wave(t, 2); at(c, 960, 540, -TAU * t / 4 * 1, b, () => { N(8, (i) => at(c, 0, 0, i * TAU / 8, 1, () => leaf(c, 4, 0, 0, 40, 12, i % 2 ? '#c4f27a' : '#e0509a', al('#fff', 0.6)))); C(c, 0, 0, 11, '#f4f7dc'); });
};
export const G0584MicrogreenMandala = () => <Scene bg={BG} d={DRAW} fg={FG} />;
