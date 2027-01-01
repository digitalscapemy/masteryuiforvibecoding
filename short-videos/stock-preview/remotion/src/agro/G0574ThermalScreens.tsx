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
const X = 960, Y = 930, F = 800; const pj = (x, y, z) => [X + x * F / z, Y - y * F / z];
const DRAW = (c, t) => {
  c.fillStyle = LG(c, 0, 0, 0, H, '#2f8fd6', '#7cc4ee', '#dff2f4'); c.fillRect(0, 0, W, H);
  N(5, (i) => { const x = fr(t + i * 0.2) * 2700 - 400, y = 110 + (i * 73) % 300; N(5, (m) => E(c, x + m * 74, y + 10 * sin(m * 2), 92 - abs(m - 2) * 15, 42 - abs(m - 2) * 7, al('#ffffff', 0.5))); });
  // kekuda bumbung berbentuk M, melihat ke atas: y = tinggi, z = jauh
  const RY = (x) => 1.0 + 0.36 * (1 - abs(fr(x / 1.2 + 0.5) * 2 - 1)), ZS = N(10, (i) => 0.62 * pow(1.36, i)), XS = N(19, (i) => -2.7 + i * 0.3 * 1); const sun = -1.6 + 3.2 * (0.5 - 0.5 * cos(TAU * t));
  for (let j = ZS.length - 2; j >= 0; j--) { const z0 = ZS[j], z1 = ZS[j + 1]; for (let i = 0; i < 26; i++) { const x0 = -3.9 + i * 0.3, x1 = x0 + 0.3, q = [pj(x0, RY(x0), z0), pj(x1, RY(x1), z0), pj(x1, RY(x1), z1), pj(x0, RY(x0), z1)]; if (max(...q.map((p) => p[0])) < 0 || min(...q.map((p) => p[0])) > W) continue; const g = 0.5 + 0.5 * sin(x0 * 2.4 - TAU * t + j * 0.7), up = RY(x1) > RY(x0); P(c, q, al(up ? '#bfe9dd' : '#9fd4ee', 0.3 + 0.34 * g), '#f2f7f9', max(1.6, 7 / z0)); if (g > 0.86) P(c, [q[0], [lp(q[0][0], q[1][0], 0.5), lp(q[0][1], q[1][1], 0.5)], [lp(q[3][0], q[2][0], 0.2), lp(q[3][1], q[2][1], 0.2)]], al('#fff', (g - 0.86) * 4.5)); } }
  // skrin lipat: tiap petak antara kekuda, dibuka dari satu sisi; lipatan pleat
  for (let j = ZS.length - 2; j >= 0; j--) { const z0 = ZS[j], z1 = ZS[j + 1], op = ss(0.12, 0.88, 0.5 + 0.5 * wave(t, 1, -j * 0.055)), cov = 1 - 0.84 * op, NP = 9; for (let b = -4; b < 4; b++) { const xa = b * 1.2, xb = xa + 1.2, d = (b + 40) % 2 ? 1 : -1, s0 = d > 0 ? xa : xb; for (let p = 0; p < NP; p++) { const u0 = p / NP * cov, u1 = (p + 1) / NP * cov, pl = 0.02 + 0.085 * op, y0 = 0.96 - (p % 2) * pl, y1 = 0.96 - ((p + 1) % 2) * pl, x0 = s0 + d * 1.2 * u0, x1 = s0 + d * 1.2 * u1, q = [pj(x0, y0, z0), pj(x1, y1, z0), pj(x1, y1, z1), pj(x0, y0, z1)]; if (max(...q.map((v) => v[0])) < -5 || min(...q.map((v) => v[0])) > W + 5) continue; const sl = (p % 2) ? 1 : -1, gl = Math.exp(-pow((x0 + x1) / 2 / 1 - sun, 2) * 1.1), k = mix(sl > 0 ? '#aeb9c4' : '#dfe6ec', '#ffffff', gl * 0.85); P(c, q, k, al('#7f8f9f', 0.5), max(0.8, 2.2 / z0)); } const e = s0 + d * 1.2 * cov; const a = pj(e, 0.93, z0), g = pj(e, 0.93, z1); P(c, [[a[0] - 7 / z0, a[1]], [a[0] + 7 / z0, a[1]], [g[0] + 7 / z1, g[1]], [g[0] - 7 / z1, g[1]]], '#2f8a5a'); } 
    // kekuda melintang
    const yb = 0.9, l = pj(-3.9, yb, z0), r = pj(3.9, yb, z0), w = 15 / z0; R(c, l[0], l[1] - w, r[0] - l[0], w * 2, '#3f9a68'); R(c, l[0], l[1] - w, r[0] - l[0], w * 0.6, '#8fd6a4'); const pt2 = []; for (let m = 0; m <= 52; m++) pt2.push(pj(-3.9 + m * 0.15, m % 2 ? yb : yb - 0.13, z0)); P(c, pt2, null, '#3f9a68', max(2, 7 / z0), true); const lb = pj(-3.9, yb - 0.13, z0), rb = pj(3.9, yb - 0.13, z0); L(c, ...lb, ...rb, '#2f7a50', max(2, 11 / z0)); }
  // tiang dan tanaman di hujung bawah (melihat ke atas): daun besar di tepi bawah
  N(34, (i) => { const x = i * 60 - 30, h = 130 + 90 * abs(sin(i * 1.7)) + 90 * pow(abs(x - 960) / 960, 2), s = 0.07 * wave(t, 2, i * 0.07); N(5, (m) => leaf(c, x, H + 30, -PI / 2 + (m - 2) * 0.34 + s, h * (1 - abs(m - 2) * 0.1), 27, ['#1f6f4a', '#2f8a56', '#4faa66', '#17583c'][(i + m) % 4], al('#b9e6a9', 0.5))); });
};
export const G0574ThermalScreens = () => <Scene d={DRAW} />;
