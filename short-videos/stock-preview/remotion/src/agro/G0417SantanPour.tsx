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
const X = 1260, BY = 690;
const BG = (c) => { c.fillStyle = LG(c, 0, 0, 0, H, '#cfd8c3', '#dfe5d3', '#b6c2a6'); c.fillRect(0, 0, W, H); c.fillStyle = LG(c, 0, 830, 0, H, '#a9b797', '#8fa07c'); c.fillRect(0, 830, W, 250); c.fillStyle = LG(c, 0, 800, 0, 860, al('#dfe5d3', 0), al('#a9b797', 1)); c.fillRect(0, 800, W, 60); shadow(c, '#4a5738', 60, 40, 50, () => E(c, X, 1000, 380, 34, '#6d7c58'));
  // separuh kelapa + daun
  at(c, 330, 905, 0, 1, () => { shadow(c, '#4a5738', 30, 20, 20, () => C(c, 0, 0, 150, '#6b4024')); C(c, 0, 0, 150, RG(c, -40, -50, 220, '#a06a3e', '#6b4024', '#3e2212')); E(c, 6, -6, 132, 128, '#fbfaf3'); E(c, 10, -2, 96, 92, RG(c, 20, 20, 110, '#ffffff', '#e9ecdd', '#c9d0b8')); const r = mulberry32(4); N(70, () => { const a = r() * TAU; L(c, cos(a) * 138, sin(a) * 138, cos(a + 0.1) * (150 + r() * 14), sin(a + 0.1) * (150 + r() * 14), al('#c08a56', 0.7), 2); }); });
  E(c, X, BY, 372, 104, '#5f6f4c'); };
const DRAW = (c, t) => {
  const top = BY + 22, rx = 340, ry = 88; clip(c, (q) => q.ellipse(X, BY, 360, 98, 0, 0, TAU), () => { c.fillStyle = '#54633f'; c.fillRect(X - 400, BY - 120, 800, 260); E(c, X, top, rx, ry, LG(c, X - rx, 0, X + rx, 0, '#fffdf6', '#f6f2e4', '#d9d8c2'));
    N(6, (i) => { const k = fr(i / 6 + 2 * t); c.beginPath(); c.ellipse(X, top, rx * k * 1.02, ry * k * 1.02, 0, 0, TAU); pt(c, null, al('#b9b99d', 0.55 * (1 - k)), 9 * (1 - k) + 2); c.beginPath(); c.ellipse(X, top - 4, rx * k * 1.02, ry * k * 1.02, 0, 0, TAU); pt(c, null, al('#ffffff', 0.9 * (1 - k)), 6 * (1 - k) + 1); }); });
  // gegelung terlipat
  const coil = N(7, (i) => i); coil.forEach((i) => { const k = (i + 1 - fr(4 * t)) / 7, y = top + 8 - 74 * k, w = 118 * (1 - k * 0.62), g = LG(c, X - w, 0, X + w, 0, '#ffffff', '#fbf7ea', '#c8c6ab'); E(c, X + 4, y + 11, w * 1.03, w * 0.24, al('#a3a384', 0.45 * (1 - k) * (i === 0 ? 1 - fr(4 * t) : 1))); ga(c, i === 0 ? 1 - ss(0.2, 1, fr(4 * t)) : i === 6 ? ss(0, 0.8, fr(4 * t)) : 1, () => E(c, X, y, w, w * 0.25, g)); });
  // reben jatuh, berayun lipat
  const sw = (y) => { const u = cl((y + 20) / (top - 50)); return 44 * pow(u, 3) * sin(TAU * (4 * t + u * 0.25)); }, A = [], B = []; N(26, (i) => { const y = -30 + (i / 25) * (top - 30), u = i / 25, w = lp(86, 30, pow(u, 0.6)); A.push([X + sw(y) - w / 2, y]); B.push([X + sw(y) + w / 2, y]); });
  M(c, [...A, ...B.slice().reverse()], LG(c, X - 50, 0, X + 50, 0, '#d9d7c0', '#ffffff', '#fdfaf0', '#bcbb9f')); M(c, A.map(([x, y], i) => [lp(x, B[i][0], 0.3), y]), null, al('#ffffff', 0.9), 7, true); N(5, (i) => { const k = fr(i / 5 + 2 * t), y = k * (top - 60), j = floor(k * 25); E(c, lp(A[j][0], B[j][0], 0.72), y, 3, 34, al('#a9a889', 0.35 * sin(PI * k))); });
  // badan mangkuk
  c.beginPath(); c.ellipse(X, BY, 372, 104, 0, 0, PI); c.bezierCurveTo(X - 360, BY + 190, X - 190, 1000, X - 130, 1004); c.lineTo(X + 130, 1004); c.bezierCurveTo(X + 190, 1000, X + 360, BY + 190, X + 372, BY); c.closePath(); pt(c, LG(c, X - 372, 0, X + 372, 0, '#a3b488', '#8b9d6e', '#6d7f52', '#4d5d38'));
  c.beginPath(); c.ellipse(X, BY, 366, 101, 0, 0, TAU); pt(c, null, '#b9c8a0', 12); c.beginPath(); c.ellipse(X - 6, BY - 3, 366, 101, 0, 2.3, 4.4); pt(c, null, al('#f4f8e6', 0.8), 6); c.beginPath(); c.ellipse(X - 210, BY + 150, 26, 92, 0.42, 0, TAU); pt(c, al('#e9f1d6', 0.28)); N(22, (i) => C(c, X - 260 + i * 25, BY + 190 + 26 * sin((i / 21) * PI), 3.5, al('#3d4b2b', 0.35)));
};
export const G0417SantanPour = () => <Scene bg={BG} d={DRAW} />;
