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
const I = iso(960, 570, 128), NA = 8;
const BG = (c) => { c.fillStyle = LG(c, 0, 0, W, H, '#f3f7f6', '#dfeae6'); c.fillRect(0, 0, W, H); const el = (r, z) => N(60, (i) => I(cos((i / 60) * TAU) * r, sin((i / 60) * TAU) * r, z)); P(c, el(4.2, -0.6).map(([x, y]) => [x, y + 30]), al('#a9c0b8', 0.35)); P(c, el(4.1, -0.5), '#c3d3cd'); P(c, el(4.1, -0.3), '#ecf3f0'); P(c, el(3.5, -0.3), null, '#cfddd8', 5); };
const plant = (c, x, y, z, top, rt, s = 1) => { const b = I(x, y, z); if (rt) { box(c, I, x - 0.2, y - 0.2, z, 0.4, 0.4, 0.36, '#5b4636'); const q = I(x, y, z + 0.36); L(c, q[0], q[1], q[0], q[1] - 58 * s, '#5f9a3a', 9); L(c, q[0] - 2, q[1], q[0] - 2, q[1] - 58 * s, '#9fd06a', 3); } if (top !== null) { const q = I(x, y, z + 0.36 + 0.58 + top); L(c, q[0], q[1], q[0], q[1] - 52, '#7cc44f', 8); [[-2.5, 46], [-0.6, 46], [-2.0, 40], [-1.15, 42], [-1.57, 36]].forEach(([a, l], i) => leaf(c, q[0], q[1] - 44, a, l, 12, i % 2 ? '#57b04a' : '#7ed05a', '#c9f0a5')); } };
const DRAW = (c, t) => {
  t = fr(t + 0.012); const st = t * NA, idx = floor(st + 1e-9), f = st - idx, rot = (idx + ss(0.55, 1, f)) * (TAU / NA), R0 = 2.7, dip = win(f, 0.04, 0.2, 0.34, 0.5);
  // silinder tengah
  const el = (r, z, n = 48) => N(n, (i) => I(cos((i / n) * TAU) * r, sin((i / n) * TAU) * r, z)); const drum = (r, z0, z1, k) => { const A = el(r, z0), B = el(r, z1); c.beginPath(); N(25, (i) => { const p = A[(i + 42) % 48]; c[i ? 'lineTo' : 'moveTo'](...p); }); N(25, (i) => c.lineTo(...B[(66 - i) % 48])); c.closePath(); pt(c, LG(c, A[18][0], 0, A[42][0], 0, sh(k, -0.1), sh(k, 0.3), sh(k, -0.28))); P(c, B, sh(k, 0.25)); }; drum(3.2, -0.3, -0.05, '#dbe7e2'); P(c, el(3.05, -0.05), null, '#8fd0b0', 6);
  const arms = N(NA, (i) => { const a = (i / NA) * TAU + rot; return {i, a, x: cos(a) * R0, y: sin(a) * R0}; }); const stA = TAU * 0.125, ord = arms.slice().sort((a, b) => a.x + a.y - b.x - b.y);
  // slot: kedudukan stesen: kerja di sudut pi/4 (paling dekat), memuat di belakang
  const slotAge = (o) => { const d = fr((o.a - stA) / TAU); return d; }; // 0 = di stesen, bertambah selepasnya
  const dr = (o) => { const d = slotAge(o), pad = el(0.42, 0.02, 24).map(() => 0); const q = N(24, (i) => I(o.x + cos((i / 24) * TAU) * 0.45, o.y + sin((i / 24) * TAU) * 0.45, 0.02)); P(c, q, '#bcd0c8'); P(c, q.map(([x, y]) => [x, y - 8]), '#f4f8f6', '#a9c0b8', 2); const load = ss(0.5, 0.58, d) ; const gone = d > 0.34 && d < 0.52; const has = !gone; const sc = d >= 0.52 && d < 0.64 ? ss(0.52, 0.64, d) : 1, lift = d > 0.26 && d <= 0.34 ? ss(0.26, 0.34, d) : 0; if (!has) return; const near = d < 0.0626 || d > 0.985; const joined = d < 0.02 && d >= 0 ? f > 0.2 : d < 0.5; ga(c, sc * (1 - lift), () => plant(c, o.x, o.y, 0.06 + lift * 0.9, joined ? 0 : null, true)); if (joined) { const q2 = I(o.x, o.y, 0.06 + lift * 0.9 + 0.94); ga(c, sc * (1 - lift), () => { R(c, q2[0] - 13, q2[1] - 9, 26, 18, '#ff6f91', 6); R(c, q2[0] - 9, q2[1] - 6, 18, 5, '#ffc2d0', 2); }); } };
  ord.filter((o) => o.x + o.y < 0).forEach(dr); drum(1.1, 0, 1.3, '#4fb08a'); drum(1.2, 1.3, 1.5, '#eef5f2'); N(8, (i) => { const a = rot + (i / 8) * TAU; if (cos(a) + sin(a) > -0.2) { const p = I(cos(a) * 1.1, sin(a) * 1.1, 0.7); R(c, p[0] - 6, p[1] - 14, 12, 28, '#d6f2e4', 5); } });
  ord.filter((o) => o.x + o.y >= 0).forEach(dr);
  // robot lengan atas membawa pucuk
  const sxy = [cos(stA) * R0, sin(stA) * R0], zz = 2.1 - 1.15 * dip, gp = I(...sxy, zz + 0.55), g2 = I(0, 0, 3.0), g1 = I(...sxy, 3.05); const col = (a, b, w, k) => { L(c, a[0], a[1], b[0], b[1], sh(k, -0.3), w); L(c, a[0] - w * 0.15, a[1], b[0] - w * 0.15, b[1], k, w * 0.55); }; col(I(0, 0, 1.5), g2, 46, '#dfe9e5'); col(g2, g1, 42, '#4fb08a'); C(c, g2[0], g2[1], 30, '#eef5f2', '#a9c0b8', 4); C(c, g2[0], g2[1], 11, '#4fb08a'); col(g1, gp, 22, '#dfe9e5'); C(c, g1[0], g1[1], 26, '#eef5f2', '#a9c0b8', 4); const op = f < 0.24 ? 0 : 1 - ss(0.7, 0.95, f); const gx = 15 + 16 * (f > 0.22 && f < 0.95 ? 1 - ss(0.75, 0.95, f) : 0); [-1, 1].forEach((s) => { P(c, [[gp[0] + s * 8, gp[1] - 8], [gp[0] + s * (gx + 12), gp[1] + 10], [gp[0] + s * gx, gp[1] + 54], [gp[0] + s * (gx - 9), gp[1] + 52], [gp[0] + s * (gx), gp[1] + 14], [gp[0] + s * 4, gp[1] + 6]], '#2f4a44'); });
  if (f < 0.22 || f > 0.8) { const a = f > 0.8 ? ss(0.8, 0.95, f) : 1; ga(c, a, () => { const q = [gp[0], gp[1] + 76]; L(c, q[0], q[1] + 4, q[0], q[1] - 44, '#7cc44f', 8); [[-2.7, 46], [-0.45, 46], [-2.1, 38], [-1.05, 38]].forEach(([e, l], i) => leaf(c, q[0], q[1] - 30, e, l, 12, i % 2 ? '#57b04a' : '#7ed05a', '#c9f0a5')); }); }
  const hit = pulse(f, 0.22, 0.05); if (hit > 0.05) { const q = I(...sxy, 1.0); N(8, (i) => { const a = (i / 8) * TAU; L(c, q[0] + cos(a) * 34, q[1] + sin(a) * 34, q[0] + cos(a) * (44 + 24 * hit), q[1] + sin(a) * (44 + 24 * hit), al('#ff6f91', hit), 5); }); }
};
export const G0463GraftingCarousel = () => <Scene bg={BG} d={DRAW} />;
