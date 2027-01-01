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
const GY = 420, KG = '#5dffa0'; const OB = [[620, 690, 1], [980, 820, 0.8], [1330, 650, 1.1], [1650, 860, 0.7]];
const BG = (c) => { c.fillStyle = '#020806'; c.fillRect(0, 0, W, H); c.fillStyle = RG(c, 960, 640, 1200, al('#0c3a24', 0.7), al('#020806', 0)); c.fillRect(0, 0, W, H); for (let i = 0; i < 33; i++) L(c, i * 60, 0, i * 60, H, al(KG, i % 4 ? 0.05 : 0.11), 1.2); for (let i = 0; i < 19; i++) L(c, 0, i * 60, W, i * 60, al(KG, i % 4 ? 0.05 : 0.11), 1.2); N(97, (i) => L(c, i * 20, GY - 5, i * 20, GY + (i % 5 ? 5 : 12), al(KG, 0.4), 1.5)); };
const gl = (c, p, w, a) => { P(c, p, null, al(KG, 0.14 * a), w * 5, true); P(c, p, null, al(KG, a), w, true); };
const DRAW = (c, t) => {
  t = fr(t + 0.42); const X = lp(-160, W + 160, t); // troli mengimbas
  const env = (x, y) => { let v = 0.28 * sin(y / 9 + 1.5 * sin(x / 260)) * Math.exp(-(y - GY) / 130) + 0.16 * sin(y / 13 + x / 190) * Math.exp(-(((y - 590 - 24 * sin(x / 230)) / 26) ** 2)) + 0.2 * sin(y / 11 - x / 300) * Math.exp(-(((y - 940 - 18 * sin(x / 170)) / 24) ** 2)); OB.forEach(([ox, oy, s]) => { const d = sqrt((oy - GY) ** 2 + ((x - ox) * 1.15) ** 2) + GY - 0, q = y - d; v += s * Math.exp(-((q / 22) ** 2)) * cos(q / 6.5) * Math.exp(-(((x - ox) / 190) ** 2)); v += 0.45 * s * Math.exp(-(((q - 62) / 20) ** 2)) * cos(q / 6.5) * Math.exp(-(((x - ox) / 130) ** 2)); }); return v; };
  // surih menegak (wiggle trace) selepas troli lalu, pudar perlahan
  for (let x = 20; x < W; x += 20) { const u = (x + 160) / (W + 320), age = fr(t - u), a = pow(1 - age, 1.15) * 0.95 + 0.05; const fresh = 1 - ss(0, 0.05, age), pts = []; for (let y = GY + 14; y < H - 20; y += 5) pts.push([x + env(x, y) * 24 * (1 + fresh * 0.8 * sin(y / 10 + t * 300)), y]); P(c, pts, null, al(mix(KG, '#ffffff', fresh * 0.7), a * 0.8), 2 + fresh * 2, true); c.beginPath(); let on = 0; pts.forEach(([px, py]) => { const v = px - x; if (v > 1.6) { c.rect(x, py - 2.5, v, 5); } }); c.fillStyle = al(KG, a * 0.75); c.fill(); }
  // objek terungkap
  OB.forEach(([ox, oy, s], i) => { const age = fr(t - (ox + 160) / (W + 320)), a = ss(0.02, 0.07, age) * (1 - ss(0.55, 0.95, age)); if (a < 0.02) return; C(c, ox, oy, 30 * s, null, al('#eafff2', a), 4); C(c, ox, oy, 18 * s, null, al('#eafff2', a * 0.6), 2.5); const b = 54 * s + 30 * (1 - ss(0.02, 0.12, age)); [[-1, -1], [1, -1], [1, 1], [-1, 1]].forEach(([m, n]) => P(c, [[ox + m * b, oy + n * b * 0.55], [ox + m * b, oy + n * b], [ox + m * b * 0.55, oy + n * b]], null, al('#eafff2', a), 4, true)); });
  // gelombang dipancar
  N(5, (i) => { const k = fr(8 * t + i / 5); c.beginPath(); c.arc(X, GY, 30 + k * 420, 0.35, PI - 0.35); pt(c, null, al(KG, 0.6 * (1 - k)), 4 * (1 - k) + 1); });
  P(c, [[X, GY], [X - 150, H], [X + 150, H]], LG(c, 0, GY, 0, H, al(KG, 0.22), al(KG, 0)));
  // tanah dan rumput
  gl(c, [[0, GY], [W, GY]], 3.5, 1); N(64, (i) => { const x = i * 30 + 8; N(3, (q) => L(c, x, GY, x + (q - 1) * 10 + 4 * wave(t, 2, i * 0.1), GY - 20 - (i * 7 + q * 5) % 22, al(KG, 0.55), 2)); });
  // troli
  const ln = (p, w = 4) => gl(c, p, w, 1); ln([[X - 92, GY - 44], [X + 92, GY - 44], [X + 92, GY - 120], [X + 60, GY - 150], [X - 92, GY - 150], [X - 92, GY - 44]]); R(c, X - 70, GY - 40, 140, 26, al(KG, 0.25), 5, KG, 4); ln([[X - 92, GY - 110], [X - 190, GY - 260], [X - 232, GY - 262]]); R(c, X - 62, GY - 232, 120, 74, al('#04140c', 1), 8, KG, 4); P(c, N(24, (i) => [X - 54 + i * 4.5, GY - 195 + 20 * sin(i * 0.9 - t * 80) * Math.exp(-(((i - 12) / 6) ** 2))]), null, '#eafff2', 3, true); [[X - 78], [X + 78]].forEach(([x]) => { C(c, x, GY - 30, 30, '#020806', KG, 4); N(6, (i) => { const a = (X / 30) + i * 1.047; L(c, x, GY - 30, x + cos(a) * 26, GY - 30 + sin(a) * 26, al(KG, 0.8), 2.5); }); });
};
export const G0471GroundRadar = () => <Scene bg={BG} d={DRAW} />;
