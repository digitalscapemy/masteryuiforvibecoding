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
const IN = '#1f2f5c', BR = '#8a4a24', CR = '#f6e9cf', OC = '#d99a3c';
const BG = (c) => { c.fillStyle = CR; c.fillRect(0, 0, W, H); const r = mulberry32(3); for (let j = 0; j < 9; j++) for (let i = 0; i < 15; i++) { const x = i * 140 + (j % 2) * 70, y = j * 130; N(4, (q) => at(c, x, y, q * PI / 2 + PI / 4, 1, () => { M(c, [[0, 0], [24, -15], [50, 0], [24, 15]], al(OC, 0.16), al(BR, 0.2), 2); })); N(10, (q) => C(c, x + cos(q * 0.628) * 60, y + sin(q * 0.628) * 60, 2.5, al(IN, 0.16))); } [[0, 60], [H - 60, 60]].forEach(([y, h]) => { c.fillStyle = IN; c.fillRect(0, y, W, h); N(34, (i) => { P(c, [[i * 60 - 30, y ? y : h], [i * 60, y ? y + h : 0], [i * 60 + 30, y ? y : h]], BR); C(c, i * 60, y + (y ? 18 : h - 18), 5, CR); C(c, i * 60 + 30, y + (y ? h - 14 : 14), 5, OC); }); L(c, 0, y ? y : h, W, y ? y : h, OC, 6); }); };
const dotL = (c, p, k, r, gap) => { for (let i = 0; i < p.length - 1; i++) { const d = hypot(p[i + 1][0] - p[i][0], p[i + 1][1] - p[i][1]), n = max(1, floor(d / gap)); N(n, (q) => C(c, lp(p[i][0], p[i + 1][0], q / n), lp(p[i][1], p[i + 1][1], q / n), r, k)); } };
const pan = (c, x, y, a, s) => at(c, x, y, a, s, () => { const sp = N(9, (i) => { const u = i / 8; return [u * 150, -40 * sin(u * 2.2) + 78 * u * u]; }); M(c, sp, null, BR, 5, true); sp.slice(1).forEach(([px, py], i) => [-1, 1].forEach((m) => { const q = 0.5 + i * 0.13 + m * 0.5; at(c, px, py, q, 1, () => { M(c, [[0, 0], [13, -9], [34, 0], [13, 9]], i % 2 ? OC : '#e8b85a', BR, 2.5); N(3, (d) => C(c, 9 + d * 7, 0, 1.8, BR)); }); })); });
const DRAW = (c, t) => {
  // rumpun padi: 6 batang, dipotong bergilir dan tumbuh semula
  const n = 4, ph = t * n, k = floor(ph + 1e-9), f = ph - k, XS = [1000, 1180, 1360, 1540]; for (let b = 0; b < 9; b++) { const x = 900 + b * 110, h = 560 + 40 * sin(b * 2), sw = 10 * wave(t, 1, b * 0.13); const p = N(7, (i) => [x + sw * pow(i / 6, 2), 960 - h * i / 6]); M(c, p, null, al('#6f7f3a', 0.4), 7, true); pan(c, ...p[6], 0.1 + sw * 0.01, 0.8); }
  XS.forEach((x, i) => { const age = fr(t - (i + 0.42) / n), cut = age < 0.55, g = cut ? 0 : ss(0.55, 0.9, age), h = 560 + (i % 2) * 50, sw = 12 * wave(t, 1, i * 0.2), c0 = 300; const pt0 = (u) => [x + sw * u * u, 960 - h * u], N1 = 8, top = cut ? c0 / h : lp(c0 / h, 1, g); const p = N(N1, (m) => pt0(top * m / (N1 - 1))); M(c, p, null, IN, 13, true); M(c, p, null, '#7f9440', 8, true); dotL(c, p, CR, 1.8, 15); [[0.2, -1], [0.34, 1], [0.48, -1]].forEach(([u, s], q) => { if (u > top) return; const [lx, ly] = pt0(u), a = -PI / 2 + s * 0.62 + 0.05 * wave(t, 2, q * 0.2 + i * 0.3); leaf(c, lx, ly, a, 260, 20, '#5f7a34', IN, s * 90); at(c, lx, ly, a, 1, () => N(13, (d) => { const v = 0.1 + d * 0.065; C(c, 260 * v, s * 90 * v * v, 2, CR); })); }); if (!cut) { const e = pt0(top); pan(c, ...e, 0.12 + sw * 0.01, 0.3 + 0.85 * g); }
    if (age < 0.28) { const q = age / 0.28, e = pt0(c0 / h), ex = e[0] - 190 * q - 20, ey = e[1] - 120 * sin(PI * q * 0.8) + 330 * q * q; ga(c, 1 - ss(0.82, 1, q), () => at(c, ex, ey, -1.5 * q, 1, () => { M(c, [[0, 0], [3, -120], [sw, -(h - c0)]], null, IN, 11, true); M(c, [[0, 0], [3, -120], [sw, -(h - c0)]], null, '#7f9440', 7, true); pan(c, sw, -(h - c0), 0.12, 1.15); })); } });
  // ani-ani: bilah terbenam dalam papan, pemegang buluh melintang
  const i0 = k % 4, tx = XS[i0], ty = 660, nx = XS[(k + 1) % 4], mvx = ss(0.58, 0.98, f), x = lp(tx, nx, mvx) - 30, cutp = win(f, 0.2, 0.42, 0.48, 0.6), y = ty + 12 - 70 * sin(PI * mvx) * (i0 === 3 ? 2 : 1), a = -0.3 + 0.34 * cutp; at(c, x - 50 + 44 * cutp, y, a, 1.25, () => { c.save(); c.translate(8, 12); M(c, [[-150, -58], [10, -74], [26, 0], [10, 74], [-150, 58], [-178, 0]], al(IN, 0.25)); c.restore(); M(c, [[-150, -58], [10, -74], [26, 0], [10, 74], [-150, 58], [-178, 0]], BR, IN, 7); M(c, [[-138, -44], [0, -58], [12, 0], [0, 58], [-138, 44], [-160, 0]], null, OC, 3.5); N(4, (q) => at(c, -74, 0, q * PI / 2, 1, () => { M(c, [[8, 0], [22, -11], [42, 0], [22, 11]], OC, CR, 2); })); C(c, -74, 0, 7, CR); N(16, (q) => C(c, -74 + cos(q * 0.3927) * 52, sin(q * 0.3927) * 40, 2.5, CR)); P(c, [[6, -62], [40, -50], [40, 50], [6, 62]], '#dfe3ea', IN, 5); L(c, 36, -46, 36, 46, '#ffffff', 4); R(c, -22, -130, 26, 260, '#d9b56a', 12, IN, 6); [-96, -40, 40, 96].forEach((d) => R(c, -24, d - 4, 30, 8, BR, 3)); });
  const h2 = pulse(f, 0.44, 0.05); N(9, (i) => { const e = i * 0.7; C(c, tx + 10 + cos(e) * (40 + 50 * (1 - h2)), 664 + sin(e) * (40 + 50 * (1 - h2)), 6 * h2, OC); });
};
export const G0501AniAniKnife = () => <Scene bg={BG} d={DRAW} />;
