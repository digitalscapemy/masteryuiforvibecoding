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
const BG = (c) => { c.fillStyle = '#efe2c2'; c.fillRect(0, 0, W, H); c.fillStyle = RG(c, 960, 540, 1200, al('#fff8e2', 0.9), al('#e3cf9f', 0.1), al('#a87f45', 0.5)); c.fillRect(0, 0, W, H); const r = mulberry32(4); N(70, () => { const x = r() * W, y = r() * H; C(c, x, y, r() * 9, al('#a5793c', 0.08 + r() * 0.1)); }); N(6, () => { const x = r() * W, y = r() * H; C(c, x, y, 50 + r() * 60, null, al('#a5793c', 0.07), 8); }); R(c, 46, 46, W - 92, H - 92, null, 0, al('#6b4f28', 0.5), 2.5); R(c, 58, 58, W - 116, H - 116, null, 0, al('#6b4f28', 0.35), 1.2); N(4, (i) => R(c, 140, 850 + i * 34, [330, 260, 300, 180][i], 7, al('#6b4f28', 0.28), 3));
  // rajah kecil
  [[250, 300, 66], [420, 420, 48]].forEach(([x, y, s]) => { C(c, x, y, s * 1.7, al('#fff8e2', 0.5), al('#6b4f28', 0.45), 2); N(3, (i) => { leaf(c, x, y + s * 0.9, -PI / 2 + (i - 1) * 0.45, s * 1.8, s * 0.3, al('#a9b35e', 0.8), al('#4f5b25', 0.7)); }); C(c, x, y + s * 0.2, s * 0.24, '#e6c95a', al('#6b4f28', 0.7), 2); }); L(c, 560, 420, 980, 520, al('#6b4f28', 0.3), 1.5); L(c, 330, 380, 380, 395, al('#6b4f28', 0.3), 1.5); };
const ink = '#4a4a22';
const DRAW = (c, t) => {
  const sw = 7 * wave(t, 1); // batang utama
  const ST = [[1290, 1060], [1284, 840], [1276, 610], [1262, 380], [1240, 110]].map(([x, y]) => [x + sw * (1060 - y) / 900, y]);
  for (let i = 0; i < 4; i++) { const [x0, y0] = ST[i], [x1, y1] = ST[i + 1], w = 25 - i * 4; P(c, [[x0 - w, y0], [x0 + w, y0], [x1 + w - 3, y1], [x1 - w + 3, y1]], LG(c, x0 - w, 0, x0 + w, 0, '#7d9440', '#c3cf7c', '#93a84e', '#566b28'), ink, 2); N(5, (k) => L(c, x0 - w + 8 + k * w * 0.36, y0 - 8, x1 - w + 9 + k * w * 0.3, y1 + 14, al(ink, 0.18), 1.2)); R(c, x1 - w - 4, y1 - 6, w * 2 + 8, 13, '#dfe0a4', 6, ink, 2); }
  const spike = (x, y, a, l, ph) => { const aa = a + 0.045 * wave(t, 2, ph); at(c, x, y, aa, 1, () => { for (let i = 8; i >= 0; i--) { const s = i % 2 ? 1 : -1, u = i / 8, px = l * (0.1 + u * 0.72), k = ['#c5bf6a', '#aab458', '#d8cd84', '#96a548'][i % 4]; leaf(c, px, s * 3, s * 0.3, l * 0.36 * (1 - u * 0.25), l * 0.09, k, al(ink, 0.5)); L(c, px + 4, s * 4, px + l * 0.2, s * (4 + l * 0.05), al(ink, 0.5), 1.3); } });
    N(6, (i) => { const u = 0.3 + i * 0.11, bx = x + cos(aa) * l * u, by = y + sin(aa) * l * u, h = 44 + (i * 17) % 30, an = 0.35 * wave(t, 3, ph + i * 0.13) + (i % 2 ? 0.25 : -0.22), ex = bx + sin(an) * h, ey = by + cos(an) * h; M(c, [[bx, by], [lp(bx, ex, 0.5) + 3, lp(by, ey, 0.45)], [ex, ey]], null, '#8a8240', 1.8, true); at(c, ex, ey, -an, 1, () => { R(c, -6, 0, 5, 30, '#f0cf4f', 3, '#8a6a1e', 1.5); R(c, 1, 0, 5, 30, '#e2b93a', 3, '#8a6a1e', 1.5); }); const k = fr(2 * t + i * 0.17 + ph), p = k * 190; N(2, (m) => C(c, ex + 12 * sin(k * 7 + m * 2 + i) + p * 0.25, ey + 30 + p * (0.7 + m * 0.25), 2.6, al('#d9a92c', 0.9 * sin(PI * k)))); }); };
  const branch = (i, s, a, L1, ph) => { const [x, y] = ST[i], b = [[x, y], [x + s * L1 * 0.45, y - L1 * 0.16 + a * 20], [x + s * L1, y + a * L1 * 0.5 + 9 * wave(t, 1, ph)]]; M(c, b, null, ink, 9, true); M(c, b, null, '#a9b860', 6, true); [[0.35, -0.9], [0.6, 0.55], [0.8, -0.5], [1, 0.15], [0.5, 1.0]].forEach(([u, q], j) => { const bx = lp(lp(b[0][0], b[1][0], u), lp(b[1][0], b[2][0], u), u), by = lp(lp(b[0][1], b[1][1], u), lp(b[1][1], b[2][1], u), u); spike(bx, by, (s > 0 ? 0 : PI) + s * (q + a * 0.5), 165 - j * 12, ph + j * 0.21); }); };
  const lf = (i, s, a, l, ph) => { const [x, y] = ST[i]; const q = a + 0.05 * wave(t, 1, ph); leaf(c, x, y, q, l + 5, l * 0.115, ink, null, s * 26); leaf(c, x + cos(q) * 2, y + sin(q) * 2, q, l, l * 0.1, LG(c, 0, 0, l, 0, '#6e8a3c', '#a5b964', '#8a9f48'), '#e6e6a8', s * 26); };
  lf(1, 1, -0.5, 420, 0.1); lf(1, -1, PI + 0.55, 360, 0.3); lf(3, 1, -0.35, 430, 0.5); lf(3, -1, PI + 0.5, 380, 0.7); lf(2, 1, 0.5, 330, 0.9);
  branch(3, -1, 0.5, 300, 0.05); branch(3, 1, 0.45, 310, 0.4); branch(2, -1, 0.35, 330, 0.7); branch(2, 1, 0.5, 300, 0.25); branch(1, 1, 0.2, 300, 0.55);
};
export const G0432BambooInBloom = () => <Scene bg={BG} d={DRAW} />;
