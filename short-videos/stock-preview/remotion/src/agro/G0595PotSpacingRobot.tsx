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
let PT;
const mkP2 = (k, sd) => { const c = mk(170, 170), r = mulberry32(sd); c.translate(85, 85); E(c, 6, 9, 62, 60, al('#1f2a38', 0.35)); C(c, 0, 0, 56, '#3a4450'); C(c, 0, 0, 50, '#5f4434'); N(3, (g) => { const n = 11 - g * 2, R1 = 78 - g * 20; N(n, (i) => at(c, 0, 0, i * TAU / n + g * 0.4 + r() * 0.2, 1, () => { M(c, [[2, 0], [R1 * 0.45, -R1 * 0.2], [R1, 0], [R1 * 0.45, R1 * 0.2]], ['#2f7f50', '#46a164', '#72c47f'][g], al('#1a4f34', 0.5), 1.5); L(c, 6, 0, R1 * 0.85, 0, al('#dff5dc', 0.6), 1.8); })); }); N(k === 2 ? 0 : 7, (i) => { const a = i * 2.4, d = i ? 24 + (i % 2) * 14 : 0, x = cos(a) * d, y = sin(a) * d; N(5, (m) => at(c, x, y, m * TAU / 5 + i, 1, () => E(c, 7.5, 0, 7, 5.2, k ? '#ffffff' : '#f27aa6', al('#8a2f5a', 0.35), 1))); C(c, x, y, 4, '#f7cf52'); }); return c.canvas; };
const BG = (c) => { c.fillStyle = '#dfe3e6'; c.fillRect(0, 0, W, H); const r = mulberry32(3); for (let i = 0; i < 9; i++) for (let j = 0; j < 5; j++) { R(c, i * 240 - 118, j * 240 - 58, 236, 236, ['#e2e6e9', '#dce0e4', '#e5e9eb'][floor(r() * 3)], 3); } N(700, () => C(c, r() * W, r() * H, 0.8 + r() * 1.5, al('#9aa4ae', 0.4))); for (let i = 0; i < 17; i++) for (let j = 0; j < 10; j++) { C(c, i * 120, j * 120 + 2, 4, al('#8f9aa5', 0.55)); } };
const DRAW = (c, t) => {
  PT ??= [mkP2(0, 1), mkP2(1, 2), mkP2(2, 3)];
  // dua susunan: rapat (jarak 170, blok 4x4) -> renggang (240). Setiap blok baris bergerak berjujukan
  const sp = (i, j) => { const d = (i + j) * 0.016, q = fr(t + 0.22 - d); return ss(0.04, 0.3, q) * (1 - ss(0.54, 0.8, q)); };
  const pots = [], ro = []; for (let j = -2; j < 8; j++) for (let i = -3; i < 12; i++) { const k = sp(i + 3, j + 2), cx = 960, cy = 540, bi = floor((i + 30) / 3) - 10, bj = floor((j + 30) / 3) - 10; const tx = cx + (bi * 3 - 3 + 1 - 0) * 240 + (i - bi * 3 - 1) * 158, ty = cy + (bj * 3 - 1 * 1) * 240 - 120 * 0 + (j - bj * 3 - 1) * 158, wx = cx + (i - 3) * 240, wy = cy + (j - 2) * 240; // gerakan L: x dahulu kemudian y
    const kx = cl(k * 2), ky = cl(k * 2 - 1), x = lp(tx, wx, ss(0, 1, kx)), y = lp(ty, wy, ss(0, 1, ky)); pots.push({x, y, v: (((i * 2 + j * 3) % 3) + 3) % 3, i, j, mv: k > 0.001 && k < 0.999, ax: kx < 1}); }
  // laluan bercahaya robot
  pots.forEach((p) => { if (p.x < -140 || p.x > W + 140 || p.y < -140 || p.y > H + 140) return; const s = 70, m = p.mv ? 1 : 0; // robot di bawah pasu
    at(c, p.x, p.y, 0, 1, () => { R(c, -s + 7, -s + 10, s * 2, s * 2, al('#3a4656', 0.34), 24); R(c, -s, -s, s * 2, s * 2, LG(c, -s, -s, s, s, '#ffffff', '#c6ced6'), 24, '#8792a0', 3); [[-1, -1], [1, -1], [-1, 1], [1, 1]].forEach(([a, b]) => { C(c, a * 54, b * 54, 8.5, '#5a6675'); C(c, a * 54, b * 54, 4, p.mv ? '#ffc23a' : '#58d08a'); if (p.mv) glow(c, a * 54, b * 54, 24, '#ffc23a', 0.4 + 0.3 * wave(t, 10, 0)); }); (p.ax ? [[-1, 0], [1, 0]] : [[0, -1], [0, 1]]).forEach(([a, b]) => R(c, a * 66 - (a ? 5 : 20), b * 66 - (b ? 5 : 20), a ? 10 : 40, b ? 10 : 40, '#2f3a48', 4)); }); });
  pots.forEach((p) => { if (p.x < -140 || p.x > W + 140 || p.y < -140 || p.y > H + 140) return; at(c, p.x, p.y, (p.i * 1.7 + p.j) + 0.05 * wave(t, 2, (p.i + p.j) * 0.11), 1, () => c.drawImage(PT[p.v], -85, -85, 170, 170)); });
};
export const G0595PotSpacingRobot = () => <Scene bg={BG} d={DRAW} />;
