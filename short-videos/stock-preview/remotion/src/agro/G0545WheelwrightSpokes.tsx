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
const WD = ['#d9ae78', '#cf9f66', '#e2ba88', '#c99560'];
const BG = (c) => { c.fillStyle = RG(c, 960, 500, 1200, '#b9c7ac', '#9db091', '#7a9072'); c.fillRect(0, 0, W, H); N(9, (i) => C(c, 960, 530, 120 + i * 120, null, al('#eef3e4', 0.16), 2)); N(24, (i) => at(c, 960, 530, i * TAU / 24, 1, () => L(c, 560, 0, 1300, 0, al('#eef3e4', 0.1), 2))); };
const FG = (c) => grain(c, 0.22);
const DRAW = (c, t) => {
  const q = fr(t + 0.36), ex = 1 - ss(0.04, 0.3, q) + ss(0.72, 0.98, q), rot = TAU * (ss(0.3, 0.72, q)), X = 960, Y = 530; // pusing penuh semasa bercantum
  const e = (a) => cl(ex * 1.3 - a * 0.3); const NS = 12, a0 = rot;
  const tone = (a) => 0.5 + 0.5 * cos(a + 2.3);
  // bayang
  at(c, X + 26, Y + 34, a0, 1, () => { c.globalAlpha = 0.22; C(c, 0, 0, 380 + 110 * e(1), null, '#1f2a1a', 30); C(c, 0, 0, 74, '#1f2a1a'); N(NS, (i) => at(c, 0, 0, i * TAU / NS, 1, () => R(c, 66 + 60 * e(0), -17, 232, 34, '#1f2a1a', 8))); N(6, (i) => at(c, 0, 0, i * TAU / 6, 1, () => { c.beginPath(); c.arc(100 * e(0.5), 0, 322, -0.5, 0.5); pt(c, null, '#1f2a1a', 58); })); c.globalAlpha = 1; });
  // cincin besi luar
  { const r = 376 + 120 * e(1), g = LG(c, X - 400, Y - 400, X + 400, Y + 400, '#aab2b8', '#5f686f', '#33393e', '#7a848b'); C(c, X, Y, r, null, '#24292d', 32); C(c, X, Y, r, null, g, 26); C(c, X, Y, r + 8, null, al('#fff', 0.25), 2.5); N(12, (i) => { const a = a0 + (i + 0.5) * TAU / 12; C(c, X + cos(a) * r, Y + sin(a) * r, 6, '#24292d'); C(c, X + cos(a) * r - 1, Y + sin(a) * r - 1.5, 3.4, '#aab2b8'); }); }
  // pasak pemandu (garis putus dari hab) hanya bila terbuka
  N(6, (i) => { const a = a0 + i * TAU / 6, o = e(0.5); ga(c, o * 0.8, () => { c.setLineDash([12, 12]); L(c, X + cos(a) * 90, Y + sin(a) * 90, X + cos(a) * 500, Y + sin(a) * 500, '#fffdf2', 3); c.setLineDash([]); }); });
  // felo
  N(6, (i) => { const a = a0 + i * TAU / 6, d = 78 * e(0.5), k = WD[i % 4]; at(c, X + cos(a) * d, Y + sin(a) * d, a, 1, () => { const hw = TAU / 12 - 0.008; c.beginPath(); c.arc(0, 0, 360, -hw, hw); c.arc(0, 0, 290, hw, -hw, true); c.closePath(); pt(c, sh(k, lp(-0.28, 0.14, tone(a))), '#5a3a1c', 4); N(4, (m) => { c.beginPath(); c.arc(0, 0, 302 + m * 15, -hw + 0.04 + (m % 2) * 0.05, hw - 0.05); pt(c, null, al('#7a4f26', 0.4), 2.2); }); [-1, 1].forEach((s) => { const aa = s * TAU / 24; R2(c, aa, 312, e(0.5)); }); const aa = hw; at(c, 0, 0, aa, 1, () => { if (e(0.5) > 0.02) R(c, 318, -2, 16, 26, '#b9854c', 4, '#5a3a1c', 2.5); }); }); });
  // jejari
  N(NS, (i) => { const a = a0 + (i + 0.5) * TAU / NS, d = 40 * e(0.2); at(c, X + cos(a) * d, Y + sin(a) * d, a, 1, () => { const k = sh(WD[(i * 3) % 4], lp(-0.26, 0.16, tone(a + 1.57))); P(c, [[58, -11], [92, -18], [120, -19], [180, -13], [272, -12], [272, -8], [318, -7], [318, 7], [272, 8], [272, 12], [180, 13], [120, 19], [92, 18], [58, 11]], k, '#5a3a1c', 3.5); L(c, 96, -7, 264, -5, al('#fff', 0.35), 3.5); L(c, 110, 6, 250, 5, al('#7a4f26', 0.45), 2.2); }); });
  // hab
  at(c, X, Y, a0, 1 + 0.06 * e(0), () => { C(c, 0, 0, 82, '#5a3a1c'); C(c, 0, 0, 78, RG(c, -20, -24, 110, '#e9c594', '#c9975e', '#8a5c30')); N(5, (i) => C(c, 0, 0, 30 + i * 9, null, al('#7a4f26', 0.35), 2)); C(c, 0, 0, 74, null, '#3a4146', 9); C(c, 0, 0, 27, '#24292d'); C(c, 0, 0, 27, null, '#8b959c', 6); N(4, (i) => at(c, 0, 0, i * PI / 2, 1, () => R(c, 46, -4, 14, 8, '#3a4146', 2))); }); glow(c, X - 24, Y - 30, 70, '#fff6e0', 0.3);
  // serpihan kayu bila tercantum
  N(24, (i) => { const k = (q - 0.28) / 0.16; if (k < 0 || k > 1) return; const a = i * TAU / 24 + 0.1, r = 380 + 150 * sqrt(k) * (0.6 + fr(i * 0.618)); ga(c, 1 - k, () => at(c, X + cos(a) * r, Y + sin(a) * r + 60 * k * k, i + k * 5, 1, () => M(c, [[-12, 0], [0, -6], [13, 2], [0, 3]], '#efd3a5', '#7a4f26', 1.5))); });
};
const R2 = (c, aa, r, o) => at(c, 0, 0, aa, 1, () => { R(c, 284, -7, 12, 14, '#3a2412', 2); });
export const G0545WheelwrightSpokes = () => <Scene bg={BG} d={DRAW} fg={FG} />;
