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
const GY = 890;
const BG = (c) => { c.fillStyle = '#f4f7f2'; c.fillRect(0, 0, W, H); for (let i = 0; i < 25; i++) for (let j = 0; j < 9; j++) C(c, 40 + i * 80, 40 + j * 70, 2.5, '#d8e2d6'); c.fillStyle = '#7a5138'; c.fillRect(0, GY, W, 200); c.fillStyle = '#5f3c28'; c.fillRect(0, GY + 70, W, 200); R(c, 0, GY, W, 10, '#8f6247'); };
const crop = (c, x, g) => { N(5, (i) => { const a = -PI / 2 + (i - 2) * 0.52; leaf(c, x, GY, a + g * 0.04, 120 - abs(i - 2) * 16, 21, i % 2 ? '#4fae5a' : '#6cc66a', '#b9eab0'); }); };
const weed = (c, x, w, k) => at(c, x, GY, 0, [1 - 0.25 * w, 1 - 0.55 * w], () => { N(7, (i) => { const a = -PI / 2 + (i - 3) * (0.42 + 0.14 * w); const col = mix(k, '#b59a86', w); M(c, [[0, 0], [cos(a) * 44, sin(a) * 50], [cos(a) * 82 + w * 10 * (i - 3), sin(a) * 78 + w * 30]], null, sh(col, -0.2), 7, true); leaf(c, cos(a) * 30, sin(a) * 34, a - 0.5, 40, 12, col); leaf(c, cos(a) * 48, sin(a) * 52, a + 0.5, 40, 12, col); }); });
const DRAW = (c, t) => {
  const SP = 320, NZ = N(7, (i) => 160 + i * 267), mv = t * 2 * SP; // tumbuhan bergerak ke kiri
  const items = N(16, (i) => ({x: (i - 1) * SP / 2 - mv % SP, w: i % 2})).map((o, i) => ({...o, id: i}));
  const fire = NZ.map((n) => { let f = 0; items.forEach((o) => { if (o.w) f = max(f, 1 - ss(30, 62, abs(o.x + 0 - n))); }); return f; });
  items.forEach((o) => { if (!o.w) crop(c, o.x, wave(t, 2, o.x / 900)); else { const passed = NZ.reduce((a, n) => max(a, ss(n + 10, n - 90, o.x)), 0); const first = ss(NZ[6] + 10, NZ[6] - 200, o.x); weed(c, o.x, first, '#d94a8c'); const det = 1 - first; if (o.x > NZ[6] - 150) { } 
    const ins = NZ.some((n) => abs(o.x - n) < 110); const s = ins ? 1 : 0.55, b = 66; ga(c, s, () => { [[-1, -1], [1, -1], [1, 1], [-1, 1]].forEach(([a, d]) => P(c, [[o.x + a * b, GY - 56 + d * 56 - d * 22], [o.x + a * b, GY - 56 + d * 56], [o.x + a * b - a * 22, GY - 56 + d * 56]], null, '#d94a8c', 5, true)); }); } });
  // but + muncung
  R(c, -20, 470, W + 40, 46, '#2f4752', 10); R(c, -20, 476, W + 40, 9, '#5f7f8d', 4); N(15, (i) => P(c, [[i * 134 - 20, 470], [i * 134 + 47, 410], [i * 134 + 114, 470]], null, '#2f4752', 9, true)); R(c, -20, 398, W + 40, 16, '#2f4752', 8); const fl = fr(t * 4); N(24, (i) => { const x = (i - fl * -1) * 84 - 60; R(c, x, 489, 40, 12, '#8fe0d0', 6); });
  NZ.forEach((n, i) => { const f = fire[i]; // kamera
    P(c, [[n + 56, 556], [n + 56 - 70, GY], [n + 56 + 60, GY]], LG(c, 0, 556, 0, GY, al('#35b8a6', 0.22), al('#35b8a6', 0.02))); R(c, n + 32, 512, 48, 40, '#16303a', 9); C(c, n + 56, 548, 15, '#8fe0d0', '#16303a', 6); C(c, n + 56, 548, 5, '#ffffff');
    R(c, n - 15, 512, 30, 34, '#35b8a6', 6); P(c, [[n - 19, 546], [n + 19, 546], [n + 9, 578], [n - 9, 578]], '#16303a'); C(c, n, 529, 7, f > 0.3 ? '#ff5aa2' : '#d5f4ee');
    if (f > 0.02) { P(c, [[n - 5, 580], [n + 5, 580], [n + 74, GY - 20], [n - 74, GY - 20]], LG(c, 0, 580, 0, GY, al('#4ab7f0', 0.75 * f), al('#4ab7f0', 0.12 * f))); N(26, (q) => { const k = fr(t * 9 + q * 0.618), u = fr(q * 0.377) * 2 - 1; C(c, n + u * 72 * k, 584 + k * (GY - 604), 3 + k * 3, al('#2f9fe0', f * (1 - k * 0.4))); }); } });
};
export const G0453SpotSprayBoom = () => <Scene bg={BG} d={DRAW} />;
