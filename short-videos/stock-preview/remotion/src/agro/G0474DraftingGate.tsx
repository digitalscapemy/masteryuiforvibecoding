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
const CR = '#f6ecd6', RD = '#e0523f', BL = '#3f7fc4', IKK = '#3a3330';
const GX = 860, GY2 = 540;
const pathOf = (k, up) => { const L0 = GX + 260; const x = -140 + k * (W + 300); let y = GY2; if (x > GX) { const u = ss(GX, GX + 420, x); y = GY2 + (up ? -1 : 1) * 250 * u; } return [x, y]; };
const BG = (c) => { c.fillStyle = '#9fc98a'; c.fillRect(0, 0, W, H); const r = mulberry32(3); for (let j = 0; j < 9; j++) for (let i = 0; i < 16; i++) if ((i + j) % 2) { c.fillStyle = al('#ffffff', 0.07); c.fillRect(i * 120, j * 120, 120, 120); } N(150, () => { const x = r() * W, y = r() * H; N(3, (q) => leaf(c, x, y, -PI / 2 + (q - 1) * 0.5, 15, 3.5, '#7fb06d')); }); N(14, () => { const x = r() * W, y = r() > 0.5 ? r() * 170 : 920 + r() * 150; N(5, (i) => C(c, x + cos(i * 1.257) * 8, y + sin(i * 1.257) * 8, 6, '#fff')); C(c, x, y, 5, '#f2c33c'); });
  const ln = (up, k, w) => M(c, N(40, (i) => pathOf(i / 39, up)), null, k, w, true); shadow(c, 'rgba(40,60,30,0.4)', 16, 6, 10, () => { ln(true, CR, 186); ln(false, CR, 186); }); ln(true, IKK, 198); ln(false, IKK, 198); ln(true, CR, 180); ln(false, CR, 180); for (let q = 0; q < 2; q++) N(26, (i) => { const [x, y] = pathOf((i + 0.5) / 26, q); if (x < GX + 330) { if (q) return; if (x > GX - 40) return; R(c, x - 32, y - 66, 64, 132, i % 2 ? '#efdfbd' : '#f9f2e1', 10); return; } R(c, x - 32, y - 66, 64, 132, q ? (i % 2 ? '#f2a497' : '#f7c0b4') : i % 2 ? '#a4c4ea' : '#c1d8f2', 10); }); P(c, [[GX + 250, GY2], [GX + 470, GY2 - 130], [GX + 470, GY2 + 130]], '#9fc98a', IKK, 9); N(3, (i) => { C(c, GX + 395 + (i % 2) * 20, GY2 - 46 + i * 46, 22, '#5f9a58'); C(c, GX + 389 + (i % 2) * 20, GY2 - 52 + i * 46, 12, '#8fc47e'); }); };
const DRAW = (c, t) => {
  const n = 9, SPD = 2; const up = (id) => [1, 0, 0, 1, 1, 0, 1, 0, 0][((id % 9) + 9) % 9]; const sh2 = [];
  // n biri-biri setiap lebar; anjakan 9 slot setiap gelung
  for (let i = 0; i < n + 1; i++) { const k = (i + fr(t * n)) / n, id = i - floor(t * n + 1e-9); sh2.push({k, id, up: up(id)}); }
  // pintu: ikut haiwan yang paling hampir sebelum pintu
  const xG = (k) => pathOf(k, 1)[0]; let g = 0, ws = 0; sh2.forEach((o) => { const w = Math.exp(-(((xG(o.k) - (GX + 60)) / 110) ** 2)); g += w * (o.up ? 1 : -1); ws += w; }); g = ws ? g / ws : 0; const ga2 = max(-1, min(1, g * 1.6));
  sh2.sort((a, b) => a.k - b.k).forEach((o) => { const [x, y] = pathOf(o.k, o.up), [x2, y2] = pathOf(o.k + 0.004, o.up), a = atan2(y2 - y, x2 - x), stp = sin(TAU * 27 * t + o.id * 0.7); const tagged = ss(GX - 210, GX - 170, x); at(c, x, y, a + 0.05 * stp, 1.35, () => { E(c, 5, 12, 50, 32, al(IKK, 0.22)); [[24, -24], [24, 24], [-26, -24], [-26, 24]].forEach(([p, q], i) => L(c, p, q * 0.8, p + (i === 0 || i === 3 ? 1 : -1) * 9 * stp, q * 1.22, IKK, 9)); N(10, (i) => { const e = (i / 10) * TAU; C(c, cos(e) * 30, sin(e) * 18, 19, IKK); }); N(10, (i) => { const e = (i / 10) * TAU; C(c, cos(e) * 30, sin(e) * 18, 14, '#ffffff'); }); E(c, 0, 0, 36, 22, '#ffffff'); N(5, (i) => { c.beginPath(); c.arc(-22 + i * 11, (i % 2) * 14 - 7, 7, 0.4, 3.4); pt(c, null, '#d9d2c6', 3); }); E(c, 54, 0, 21, 15, IKK); E(c, 46, -17, 11, 5, IKK, null, 0, -0.5); E(c, 46, 17, 11, 5, IKK, null, 0, 0.5); C(c, 60, -7, 3.2, '#fff'); C(c, 60, 7, 3.2, '#fff'); const k = tagged > 0.5 ? (o.up ? RD : BL) : '#f2c33c'; C(c, 44, 19, 6.5, k, '#fff', 2.5); if (tagged > 0.5) C(c, -4, 0, 11 * tagged, k); }); });
  // gerbang pembaca
  const det = max(...sh2.map((o) => Math.exp(-(((xG(o.k) - (GX - 190)) / 60) ** 2)))); [-1, 1].forEach((s) => { R(c, GX - 226, GY2 + s * 122 - 26, 74, 52, IKK, 12); R(c, GX - 214, GY2 + s * 122 - 14, 50, 28, mix('#5a524c', '#f2c33c', det), 7); }); L(c, GX - 189, GY2 - 96, GX - 189, GY2 + 96, al('#f2c33c', 0.25 + 0.65 * det), 12); N(3, (i) => { const k = fr(6 * t + i / 3); c.beginPath(); c.arc(GX - 189, GY2 - 130, 26 + k * 50, -2.3, -0.85); pt(c, null, al('#f2c33c', det * (1 - k)), 7); });
  // daun pintu
  at(c, GX + 250, GY2, PI - ga2 * -0.36 * -1, 1, () => { R(c, -6, -11, 250, 30, al(IKK, 0.25), 8); R(c, -10, -15, 250, 30, IKK, 12); R(c, -2, -8, 234, 16, ga2 > 0 ? BL : RD, 7); N(5, (i) => R(c, 18 + i * 44, -8, 10, 16, '#fff', 3)); }); C(c, GX + 250, GY2, 27, IKK); C(c, GX + 250, GY2, 13, '#f2c33c');
  // petak pemain hujung
  [[1790, GY2 - 250, RD], [1790, GY2 + 250, BL]].forEach(([x, y, k], i) => { const b = 1 + 0.08 * max(0, wave(t, 4, i * 0.5)); at(c, x, y + (i ? 145 : -145), 0, b, () => { C(c, 5, 8, 40, al(IKK, 0.25)); C(c, 0, 0, 40, k, IKK, 8); P(c, [[-15, -12], [6, 0], [-15, 12]], '#fff', '#fff', 6); }); });
};
export const G0474DraftingGate = () => <Scene bg={BG} d={DRAW} />;
