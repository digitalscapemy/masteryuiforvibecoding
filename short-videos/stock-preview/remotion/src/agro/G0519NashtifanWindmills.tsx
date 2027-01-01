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
const BG = (c) => { c.fillStyle = LG(c, 0, 0, 0, 720, '#6fb0d0', '#b9d9dd', '#f2dcb4'); c.fillRect(0, 0, W, H); const r = mulberry32(5); N(800, () => E(c, r() * W, r() * 700, 20 + r() * 70, 2 + r() * 5, al('#ffffff', 0.05))); [['#e0b98a', 640, 40, 0.1], ['#d3a272', 720, 28, 0.15]].forEach(([k, y, a, f]) => { const g = N(65, (i) => [i * 30, y - a * abs(sin(i * f + y)) + 7 * sin(i * 0.7)]); P(c, [[0, H], ...g, [W, H]], k); P(c, g, null, sh(k, 0.35), 5, true); N(60, () => { const i = floor(r() * 64), p = g[i]; L(c, p[0], p[1] + 10 + r() * 70, p[0] + 40 + r() * 60, p[1] + 20 + r() * 80, al('#8a5a38', 0.18), 5); }); }); };
const FG = (c) => grain(c, 0.5);
const DRAW = (c, t) => {
  const r = mulberry32(8), GY = 860; P(c, [[-10, H], ...N(50, (i) => [i * 40, GY + 10 * sin(i * 0.5)]), [W + 10, H]], LG(c, 0, GY, 0, H, '#d9a874', '#a87248')); N(130, () => { const x = r() * W, y = GY + 20 + r() * 200; E(c, x, y, 8 + r() * 24, 4 + r() * 7, al(r() > 0.5 ? '#f0cb9c' : '#7f5232', 0.35)); });
  const clay = '#c9925e', block = (x, y, w, h, sd) => { const q = mulberry32(sd); R(c, x + 14, y + 12, w, h, al('#5a3418', 0.3), 10); R(c, x, y, w, h, LG(c, x, 0, x + w, 0, sh(clay, 0.3), clay, sh(clay, -0.34)), 10); const rows = floor(h / 26); for (let j = 1; j < rows; j++) L(c, x + 4, y + j * 26 + q() * 4, x + w - 4, y + j * 26 + q() * 4, al('#7f5232', 0.28), 3); N(floor(w * h / 1500), () => { const a = x + 8 + q() * (w - 16), b = y + 8 + q() * (h - 16); L(c, a, b, a + 8 + q() * 16, b + 3, al(q() > 0.5 ? '#f0cb9c' : '#7f5232', 0.4), 3); }); };
  // tapak tembok
  block(120, 700, 1680, 180, 3); N(6, (i) => { const x = 210 + i * 285; c.beginPath(); c.moveTo(x, 880); c.lineTo(x, 790); c.arc(x + 48, 790, 48, PI, 0); c.lineTo(x + 96, 880); c.closePath(); pt(c, '#5a3418'); c.beginPath(); c.arc(x + 48, 790, 54, PI, 0); pt(c, null, '#e3b583', 7); });
  const M0 = 6, WD = 268; for (let m = 0; m < M0; m++) { const x = 140 + m * WD + 20, cx = x + WD / 2 - 6, a = TAU * (m % 2 ? 1 : 1) * t + m * 0.35, top = 260, bt = 700; R(c, x + 34, top + 20, WD - 60, bt - top - 20, '#4a2f20');
    // bilah buluh: 6 bilah mengelilingi paksi menegak -> lebar unjuran
    const BL = N(6, (i) => { const e = a + i * 1.047; return {x: cos(e) * 96, z: sin(e), e}; }).sort((p, q) => p.z - q.z); BL.forEach((b) => { const x1 = cx + b.x, x0 = cx + b.x * 0.16, lit = 0.5 + 0.5 * b.z; const k = mix('#7a5230', '#f0cf94', lit); P(c, [[x0, top + 46], [x1, top + 46], [x1, bt - 22], [x0, bt - 22]], k); N(7, (q) => L(c, lp(x0, x1, (q + 0.5) / 7), top + 48, lp(x0, x1, (q + 0.5) / 7), bt - 24, al('#5a3418', 0.35), 2.5)); N(5, (q) => L(c, x0, top + 70 + q * 86, x1, top + 70 + q * 86, mix('#5a3418', '#a8703c', lit), 8)); }); R(c, cx - 10, top - 46, 20, bt - top + 46, LG(c, cx - 10, 0, cx + 10, 0, '#c98f54', '#7a4a28', '#4a2c18'), 5);
    block(x - 22, top, 56, bt - top + 10, 10 + m); if (m === M0 - 1) block(x + WD - 26, top, 56, bt - top + 10, 30); }
  R(c, 120, top0(), 1680, 30, '#8a5a34', 6); for (let i = 0; i < 28; i++) { const x = 130 + i * 60; R(c, x, top0() - 16, 20, 26, '#6a4226', 5); } block(110, top0() - 54, 1700, 40, 50);
  // debu dan angin
  N(30, (i) => { const k = fr(t * (1 + (i % 2)) + i * 0.618), x = -300 + k * 2500, y = 300 + (i * 73) % 640 + 16 * sin(k * 9 + i), l = 120 + (i * 37) % 200; M(c, N(7, (q) => [x + q * l / 6, y + 9 * sin(q * 0.9 + i)]), null, al('#fff0d0', 0.42 * sin(PI * k)), 3 + (i % 3) * 2, true); }); N(8, (i) => { const k = fr(t + i / 8); E(c, -300 + k * 2500, GY + 40 + (i % 3) * 30, 220, 26, al('#f6ddb0', 0.3 * sin(PI * k))); });
};
const top0 = () => 236;
export const G0519NashtifanWindmills = () => <Scene bg={BG} d={DRAW} fg={FG} />;
