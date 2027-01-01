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
const BG = (c) => { c.fillStyle = LG(c, 0, 0, 0, 640, '#f8b795', '#fbd9b0', '#fff1d4'); c.fillRect(0, 0, W, H); glow(c, 1330, 470, 420, '#fff6da', 0.9); C(c, 1330, 470, 74, '#fffbe9'); const r = mulberry32(6); N(200, () => E(c, r() * W, r() * 600, 60 + r() * 160, 5 + r() * 12, al(r() > 0.5 ? '#ffffff' : '#f29a7d', 0.05))); };
const cloud = (c, x, y, s, k) => { [[0, 0, 70], [75, 12, 54], [-78, 16, 50], [30, -36, 56], [-34, -26, 46], [135, 26, 30], [-136, 28, 28]].forEach(([a, b, d]) => C(c, x + a * s, y + b * s, d * s, k)); R(c, x - 165 * s, y + 20 * s, 330 * s, 38 * s, k, 19 * s); };
const DRAW = (c, t) => {
  [[200, 150, 0.9], [900, 90, 0.65], [1500, 190, 0.8]].forEach(([x, y, s], i) => { const X = fr((x + 2200 * t * (1)) / 2200) * 2200 - 180; cloud(c, X, y + 14, s, al('#e99a82', 0.35)); cloud(c, X, y, s, al('#fffaf0', 0.92)); });
  const wv = (y, a, n, k, ph) => (x) => y + a * sin(TAU * ((x * n) / W - k * t + ph)) + a * 0.35 * sin(TAU * ((x * n * 2) / W + k * t + ph * 2)); const fill = (f, k) => { c.beginPath(); c.moveTo(-10, H); for (let x = -10; x <= W + 20; x += 20) c.lineTo(x, f(x)); c.lineTo(W + 20, H); c.closePath(); pt(c, k); };
  fill(wv(560, 7, 4, 1, 0), '#6fc4bd');
  // pulau
  at(c, 1500, 566, 0, 1, () => { M(c, [[-190, 8], [-120, -24], [0, -40], [130, -22], [200, 10], [0, 22]], '#f2d8a1'); M(c, [[-120, -14], [-30, -58], [60, -50], [120, -14], [0, -6]], '#6fa05a'); [[-20, 190, 30], [40, 150, -26], [-70, 120, -34]].forEach(([x, h, b], i) => { const s = 8 * wave(t, 1, i / 3), tx = x + b + s, ty = -40 - h; c.beginPath(); c.moveTo(x - 8, -36); c.quadraticCurveTo(x, -36 - h * 0.6, tx, ty); c.lineTo(tx + 7, ty); c.quadraticCurveTo(x + 14, -36 - h * 0.5, x + 9, -36); pt(c, '#8a5a3c'); N(8, (j) => { const a = -PI / 2 + (j - 3.5) * 0.6 + s * 0.006; leaf(c, tx, ty, a, h * 0.55, h * 0.085, j % 2 ? '#3f8a58' : '#5ba765', null, (cos(a) > 0 ? 1 : -1) * h * 0.19); }); C(c, tx - 7, ty + 9, 9, '#7a4a2a'); C(c, tx + 9, ty + 9, 9, '#8d5a34'); }); });
  fill(wv(590, 12, 3, 1, 0.3), '#48aeb0'); fill(wv(632, 20, 2, 1, 0.1), '#2c95a0');
  const f = wv(700, 34, 1, 1, 0.55), X = 560, y = f(X), sl = (f(X + 40) - f(X - 40)) / 80;
  // bawah air
  fill(f, LG(c, 0, 660, 0, H, '#1f8796', '#12617a', '#0b3c57'));
  clip(c, (q) => { q.moveTo(-10, H); for (let x = -10; x <= W + 20; x += 20) q.lineTo(x, f(x)); q.lineTo(W + 20, H); }, () => { N(8, (i) => { const x = 100 + i * 260 + 30 * wave(t, 1, i * 0.3); P(c, [[x, 640], [x + 70, 640], [x - 90, H], [x - 260, H]], LG(c, 0, 680, 0, H, al('#bff2e6', 0.2), al('#bff2e6', 0))); }); const r = mulberry32(9); N(40, () => { const k = fr(r() + t), x = r() * W, s = 2 + r() * 5; C(c, x + 14 * sin(TAU * (k * 2 + r())), H - k * 330, s, null, al('#d5fff5', 0.5 * sin(PI * k)), 2); }); N(3, (i) => N(7, (j) => { const k = fr(t + i * 0.33 + 0.1), x = W + 200 - k * (W + 500) + j * 38 - (j % 2) * 20, yy = 860 + i * 66 + (j % 3) * 20 + 6 * wave(t, 4, j * 0.2); at(c, x, yy, PI, 0.9, () => { leaf(c, -22, 0, 0, 44, 11, '#7fd3cd'); P(c, [[-18, 0], [-36, -10 + 3 * wave(t, 8, j * 0.1)], [-36, 10 + 3 * wave(t, 8, j * 0.1)]], '#7fd3cd'); }); })); });
  // kelapa bertunas
  at(c, X, y + 8, sl * 0.8 + 0.07 * wave(t, 2), 1, () => { [[-2.15, 190, 20], [-1.0, 205, 21], [-1.62, 255, 24]].forEach(([a, l, w], i) => { const q = a + 0.09 * wave(t, 2, i * 0.2); leaf(c, 54, -66, q, l, w, ['#4f9a4d', '#67b556', '#8fd062'][i], '#d9f0a5', (cos(q) > 0 ? 1 : -1) * 26); }); M(c, [[-165, 0], [-120, -76], [0, -108], [108, -82], [150, -8], [110, 72], [0, 96], [-122, 66]], LG(c, 0, -110, 0, 95, '#c98b52', '#94582f', '#4f2c1b')); const r = mulberry32(2); N(46, () => { const u = r() * 2 - 1, v = (r() - 0.5) * 1.6; M(c, [[-150 * 1 + 0, v * 20], [0, v * 92 + u * 6], [140, v * 20]].map(([p, q]) => [p * (0.94 - abs(v) * 0.12), q]), null, al(r() > 0.5 ? '#e7b47c' : '#5b3219', 0.4), 2.2, true); }); N(6, (i) => M(c, [[-60 + i * 26, 78], [-64 + i * 26 + 7 * wave(t, 2, i * 0.1), 118], [-52 + i * 28 + 14 * wave(t, 2, i * 0.1 + 0.1), 158 + (i % 3) * 16]], null, '#f2e3c2', 5, true)); });
  c.beginPath(); c.moveTo(-10, H); for (let x = -10; x <= W + 20; x += 20) c.lineTo(x, f(x) + 26); c.lineTo(W + 20, H); c.closePath(); pt(c, al('#1b7389', 0.5)); c.beginPath(); for (let x = -10; x <= W + 20; x += 20) c.lineTo(x, f(x) + 24); pt(c, null, al('#d9fff2', 0.75), 7); N(9, (i) => { const x = X - 200 + i * 50; E(c, x, f(x) + 24, 30, 7, al('#ffffff', 0.6)); });
};
const FG = (c) => grain(c, 0.24);
export const G0419DriftingCoconut = () => <Scene bg={BG} d={DRAW} fg={FG} />;
