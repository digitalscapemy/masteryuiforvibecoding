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
const GDD = '#e3b457', BU = '#5a1230', DB = '#2a0a1c', CR = '#f7e8c8'; const VX = 960, VY = 470;
const BG = (c) => { c.fillStyle = LG(c, 0, 0, 0, 480, '#3b0d28', '#7a1c38', '#c9553f'); c.fillRect(0, 0, W, H); N(30, (i) => { const a = PI + (i / 30) * PI; P(c, [[VX, VY], [VX + cos(a) * 1400, VY + sin(a) * 1400], [VX + cos(a + 0.052) * 1400, VY + sin(a + 0.052) * 1400]], al(GDD, i % 2 ? 0.4 : 0.18)); }); N(3, (i) => C(c, VX, VY, 260 - i * 56, [GDD, '#f2cf7c', CR][i])); N(6, (i) => { c.beginPath(); c.arc(VX, VY, 330 + i * 26, PI, 0); pt(c, null, al(GDD, 0.55 - i * 0.07), 3); }); P(c, [[0, 470], [260, 400], [520, 462], [760, 430], [960, 470], [1170, 425], [1420, 462], [1680, 396], [W, 470], [W, 520], [0, 520]], DB); P(c, [[260, 400], [520, 462], [380, 470], [300, 440]], al(GDD, 0.35)); P(c, [[1680, 396], [W, 470], [1780, 470], [1710, 432]], al(GDD, 0.35)); c.fillStyle = LG(c, 0, 470, 0, H, '#8a3a2c', '#4a1420'); c.fillRect(0, 470, W, 620); };
const pj = (x, h, z) => { const s = 1 / z; return [VX + x * s * 1000, VY + (1.15 - h) * s * 560, s]; };
const DRAW = (c, t) => {
  const lanes = [-3.3, -2.2, -1.1, 0, 1.1, 2.2, 3.3], n = 22, ZS = 0.55, zf = (k) => 0.92 + k * 0.52 - 0;
  lanes.forEach((x) => { const a = pj(x - 0.16, 0, 0.7), b = pj(x + 0.16, 0, 0.7), d = pj(x + 0.16, 0, 14), e = pj(x - 0.16, 0, 14); P(c, [a, b, d, e], al(DB, 0.6)); });
  const items = []; lanes.forEach((x, l) => N(n, (i) => { const z = 0.62 + (i + 1 - fr(t * 3)) * ZS; items.push({x, z, i, l}); })); const MZ = 2.15 + 0.06 * wave(t, 1);
  items.push({m: 1, z: MZ}); items.sort((a, b) => b.z - a.z).forEach((o) => {
    if (o.m) return machine(c, t, MZ); const id = o.i + floor(t * 3 + 1e-9), fade = ss(13, 9, o.z) * ss(0.62, 0.8, o.z); const [px, py, s] = pj(o.x, 0, o.z), h = 540 * s, harv = o.x === 0 && o.z < MZ + 0.1; if (px < -400 || px > W + 400) return; ga(c, fade, () => { const k = cl((s - 0.08) * 1.2); R(c, px - 9 * s, py - h * 1.02, 18 * s, h * 1.02, mix('#8a4a3c', DB, k)); const g = mix('#a8483c', '#2f4a2c', k); N(5, (q) => { const a = -PI / 2 + (q - 2) * 0.62 + 0.03 * wave(t, 2, q * 0.2); leaf(c, px, py - h * 0.62, a, 190 * s, 62 * s, q % 2 ? g : sh(g, 0.14), al(GDD, 0.7)); leaf(c, px, py - h * 0.78, a * 0.8 - 0.3, 150 * s, 50 * s, sh(g, 0.07), al(GDD, 0.5)); }); if (!harv) [-1, 1].forEach((d) => N(8, (q) => { const row = [3, 2, 2, 1][0]; const rr = q < 3 ? 0 : q < 5 ? 1 : q < 7 ? 1 : 2, xx = q < 3 ? q - 1 : q < 5 ? q - 3.5 : q < 7 ? (q - 5) * 0.2 : 0; C(c, px + d * 84 * s + xx * 30 * s, py - h * 0.52 + rr * 32 * s, 18 * s, mix('#8a2a4a', '#6a1644', k), al(GDD, 0.8), 2.5 * s); })); }); });
};
const machine = (c, t, z) => { const s0 = 1 / z, S0 = s0 * 1000, by = VY + 1.15 * s0 * 560, b = 2 * wave(t, 10); at(c, VX, by + b, 0, S0 / 465, () => { const u = 1;
  [-1, 1].forEach((d) => { R(c, d * 300 - 48, -190, 96, 200, DB, 20); N(9, (i) => R(c, d * 300 - 46, -190 + fr(i / 9 - t * 8) * 190, 92, 8, al(GDD, 0.55), 4)); P(c, [[d * 190, -560], [d * 360, -560], [d * 372, -120], [d * 236, -120]], BU, GDD, 6); P(c, [[d * 214, -530], [d * 250, -530], [d * 268, -150], [d * 250, -150]], al(GDD, 0.8)); N(4, (i) => L(c, d * 282, -500 + i * 70, d * 346, -500 + i * 70, GDD, 6)); });
  P(c, [[-360, -560], [-300, -700], [300, -700], [360, -560], [360, -520], [190, -520], [150, -440], [-150, -440], [-190, -520], [-360, -520]], BU, GDD, 7); P(c, [[-170, -700], [-130, -880], [130, -880], [170, -700]], DB, GDD, 7); P(c, [[-120, -716], [-94, -850], [94, -850], [120, -716]], '#f2cf7c'); P(c, [[-60, -716], [-20, -850], [30, -850], [-10, -716]], al('#ffffff', 0.6)); R(c, -150, -902, 300, 24, GDD, 8); N(3, (i) => { c.beginPath(); c.arc(0, -560, 50 + i * 26, PI, 0); pt(c, null, GDD, 6); }); [-1, 1].forEach((d) => { C(c, d * 250, -620, 30, CR, GDD, 6); glow(c, d * 250, -620, 110, '#fff0b8', 0.5 + 0.2 * wave(t, 3)); C(c, d * 92, -920, 12, '#ffb04a'); glow(c, d * 92, -920, 60, '#ffb04a', max(0, wave(t, 6, d * 0.25))); N(4, (i) => { const y = -400 + i * 84, a = d * (0.28 + 0.2 * sin(TAU * (8 * t + i * 0.25))); at(c, d * 200, y, a, 1, () => R(c, d > 0 ? -120 : 0, -7, 120, 14, GDD, 7)); }); }); }); };
export const G0466GrapeStraddler = () => <Scene bg={BG} d={DRAW} />;
