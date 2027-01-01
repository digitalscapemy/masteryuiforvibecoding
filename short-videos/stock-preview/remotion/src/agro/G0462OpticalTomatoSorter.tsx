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
const r0 = mulberry32(23), TM = N(44, (i) => ({y: r0(), p: (i + r0() * 0.6) / 44, g: i % 7 === 3, s: 40 + r0() * 14, a: r0() * 6, v: r0(), z: r0()}));
const tom = (c, x, y, s, a, g) => { const k = g ? '#6faa3c' : '#e0301e'; C(c, x, y, s, (() => { const q = c.createRadialGradient(x - s * 0.35, y - s * 0.45, s * 0.05, x, y, s * 1.08); q.addColorStop(0, sh(k, 0.6)); q.addColorStop(0.35, k); q.addColorStop(0.85, sh(k, -0.5)); q.addColorStop(1, sh(k, -0.2)); return q; })()); at(c, x + cos(a) * s * 0.55, y + sin(a) * s * 0.5, a, 1, () => { N(5, (i) => leaf(c, 0, 0, i * 1.257, s * 0.42, s * 0.09, '#2f6b2f')); }); E(c, x - s * 0.36, y - s * 0.42, s * 0.2, s * 0.11, al('#fff', 0.75), null, 0, -0.6); };
const BG = (c) => { c.fillStyle = LG(c, 0, 0, W, 0, '#14181f', '#1e2630', '#0c0f14'); c.fillRect(0, 0, W, H); N(7, (i) => { c.fillStyle = al('#8fb4cc', 0.03); c.fillRect(i * 280, 0, 4, H); }); glow(c, 1250, 420, 620, '#6fb4e0', 0.14); };
const BX = 960, BY = 330; // hujung tali sawat
const DRAW = (c, t) => {
  const pos = (o) => { const k = fr(o.p + t), T1 = 0.42; if (k < T1) return {x: lp(-140, BX, k / T1), y: BY - o.s + 4 - o.v * 16 * abs(sin(k * 60)), k, roll: k * 30}; const u = (k - T1) / (1 - T1), x = BX + 880 * u * 0.86, y = BY - o.s + 4 + (o.v - 0.5) * 70 * min(1, u * 6) + 90 * u + 800 * u * u; if (!o.g || u < 0.3) return {x, y, k, u, roll: k * 30}; const w = u - 0.3, x3 = BX + 880 * 0.3 * 0.86, y3 = BY - o.s + 4 + (o.v - 0.5) * 70 + 27 + 72; return {x: x3 + 300 * w, y: y3 + 1350 * w * 0.95 + 900 * w * w, k, u, jet: 1, roll: k * 30 + w * 30}; };
  // imbasan
  const sx = BX + 120; c.fillStyle = LG(c, sx - 60, 0, sx + 60, 0, al('#5fd0ff', 0), al('#5fd0ff', 0.35), al('#5fd0ff', 0)); P(c, [[sx - 26, 120], [sx + 26, 120], [sx + 70, 660], [sx - 50, 660]], c.fillStyle); L(c, sx, 120, sx + 12, 640, al('#dff6ff', 0.55 + 0.3 * wave(t, 12)), 3);
  // pemisah
  P(c, [[1330, 760], [1352, 760], [1400, H], [1282, H]], LG(c, 1282, 0, 1400, 0, '#3c4a57', '#9fb2c0', '#2c3742'));
  const all = TM.map((o) => ({o, ...pos(o)})); all.forEach((q) => { if (q.y > H + 80) return; tom(c, q.x, q.y, q.o.s, q.roll + q.o.a, q.o.g); if (!q.u && q.k < 0.42) E(c, q.x + 6, BY + 4, q.o.s * 0.8, 6, al('#000', 0.3)); });
  // kotak pengesanan dan jet
  all.forEach((q) => { if (q.u > 0.08 && q.u < 0.44) { const a = ss(0.08, 0.12, q.u) * (1 - ss(0.36, 0.44, q.u)), b = q.o.s * 1.25, k = q.o.g ? '#ffd24a' : '#5fd0ff'; if (q.o.g || q.o.z > 0.72) [[-1, -1], [1, -1], [1, 1], [-1, 1]].forEach(([m, n]) => P(c, [[q.x + m * b, q.y + n * b * 0.55], [q.x + m * b, q.y + n * b], [q.x + m * b * 0.55, q.y + n * b]], null, al(k, a), 4, true)); } });
  const JX = 1152, JY = 168; R(c, JX - 20, JY - 86, 250, 78, LG(c, 0, JY - 86, 0, JY - 8, '#dfe8ee', '#8799a6', '#4b5a66'), 12); N(5, (i) => { R(c, JX + 4 + i * 42, JY - 10, 24, 26, '#2c3742', 4); C(c, JX + 16 + i * 42, JY - 48, 7, '#5fd07a'); });
  all.forEach((q) => { if (!q.o.g || q.u === undefined) return; const f = ss(0.255, 0.29, q.u) * (1 - ss(0.36, 0.44, q.u)); if (f < 0.02) return; const jx = JX + 96; P(c, [[jx - 7, JY + 16], [jx + 7, JY + 16], [q.x + 62, q.y - q.o.s * 0.4], [q.x - 50, q.y - q.o.s * 0.4]], LG(c, 0, JY + 16, 0, q.y, al('#ffffff', 0.85 * f), al('#bfe6ff', 0.1 * f))); N(18, (i) => { const k = fr(8 * t + i * 0.618); C(c, lp(jx, q.x + (fr(i * 0.377) - 0.5) * 150, k), lp(JY + 16, q.y, k), 3 + k * 6, al('#ffffff', f * 0.6 * (1 - k))); }); });
  // tali sawat
  R(c, -60, BY + 2, BX + 84, 26, LG(c, 0, BY, 0, BY + 28, '#4a5866', '#1d242c'), 13); N(26, (i) => { const x = -60 + fr(i / 26 + t * 4 * (1000 / (1044 * 0.42 * 1)) * 0 + t * 6) * (BX + 60); R(c, x, BY + 5, 5, 8, al('#9fb2c0', 0.5), 2); }); C(c, BX - 20, BY + 46, 46, LG(c, 0, BY, 0, BY + 92, '#aebfcb', '#4b5a66')); C(c, BX - 20, BY + 46, 14, '#1d242c'); N(4, (i) => { const a = TAU * 3 * t + i * 1.57; C(c, BX - 20 + cos(a) * 29, BY + 46 + sin(a) * 29, 5, '#1d242c'); }); R(c, -60, BY + 72, BX + 30, 18, '#2c3742', 9); R(c, sx - 74, 40, 150, 84, LG(c, 0, 40, 0, 124, '#dfe8ee', '#6d7f8c'), 14); C(c, sx, 110, 19, '#10151b', '#5fd0ff', 5);
};
export const G0462OpticalTomatoSorter = () => <Scene bg={BG} d={DRAW} />;
