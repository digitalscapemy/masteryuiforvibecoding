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
const I = iso(1010, 430, 74), OR = '#e8703a';
const lit = (c, pts, k, a) => P(c, pts.map((p) => I(...p)), al(k, a));
const BG = (c) => { c.fillStyle = LG(c, 0, 0, W, H, '#0c1434', '#1a2450'); c.fillRect(0, 0, W, H); P(c, [I(-7, -7), I(12, -7), I(12, 12), I(-7, 12)], '#1f2a58'); N(9, (i) => { const x = -6 + i * 2.3; P(c, [I(x, 5.2), I(x + 0.13, 5.2), I(x + 0.13, 9), I(x, 9)], '#8f9fd0'); P(c, [I(x, -6.4), I(x + 0.13, -6.4), I(x + 0.13, -3.2), I(x, -3.2)], '#5a6aa5'); }); const r = mulberry32(4); N(400, () => { const [x, y] = I(-7 + r() * 19, -7 + r() * 19); E(c, x, y, 2 + r() * 4, 1 + r() * 2, al('#7f8fd0', 0.25)); }); P(c, [I(0.3, -1.6), I(8.6, -1.6), I(8.6, 3.2), I(0.3, 3.2)].map(([x, y]) => [x - 10, y + 16]), al('#060a20', 0.5)); };
const DRAW = (c, t0) => {
  const t = fr(t0 + 0.3), op = win(t, 0.02, 0.28, 0.7, 0.95), br = 0.88 + 0.12 * wave(t0, 4); const LX = 7.4, WY = 2.5, HZ = 2.7;
  // cahaya tumpah ke lantai
  c.save(); c.globalCompositeOperation = 'screen'; N(5, (i) => { const g = 0.5 + i * 0.5; lit(c, [[LX, 0.1, 0], [LX + 4.6 * op, -g * op, 0], [LX + 4.6 * op, WY + g * op, 0], [LX, WY - 0.1, 0]], '#e83ad0', 0.14 * op * br); }); { const [x, y] = I(LX + 1, WY / 2, 1); glow(c, x, y, 520, '#e83ad0', 0.32 * op * br); } c.restore();
  // dalam kontena (dilihat dari bukaan hujung x = LX)
  const Z0 = 0.28; const face = (a) => P(c, a.map((p) => I(...p)), null);
  P(c, [I(LX, 0, Z0), I(LX, WY, Z0), I(LX, WY, Z0 + HZ), I(LX, 0, Z0 + HZ)], '#3a0f4a'); clip(c, (q) => { [I(LX, 0, Z0), I(LX, WY, Z0), I(LX, WY, Z0 + HZ), I(LX, 0, Z0 + HZ)].forEach((p, i) => (i ? q.lineTo(...p) : q.moveTo(...p))); }, () => {
    for (let d = 4; d >= 0; d--) { const x = LX - d * 0.55, f = 1 - d * 0.13; // rak sisi
      N(4, (lv) => { const z = Z0 + 0.2 + lv * 0.62; [[0.05, 0.95], [1.55, 2.45]].forEach(([y0, y1], sd) => { P(c, [I(x - 0.5, y0, z), I(x, y0, z), I(x, y1, z), I(x - 0.5, y1, z)], mix('#3a0f4a', '#f7c9f0', f * 0.8)); N(3, (m) => { const [px, py] = I(x - 0.2, lp(y0 + 0.15, y1 - 0.15, m / 2), z), s = 0.92 + 0.08 * wave(t0, 2, m * 0.2 + d * 0.13 + lv * 0.3); N(5, (q) => leaf(c, px, py, -PI / 2 + (q - 2) * 0.55, 25 * s, 9, mix('#4a1560', ['#8fdc7a', '#5fbf6a', '#c7f59a'][q % 3], f), null)); }); const [ax, ay] = I(x, y0, z + 0.5), [bx, by] = I(x, y1, z + 0.5); L(c, ax, ay, bx, by, mix('#7a1f8a', '#ff8af0', f * br), 9); L(c, ax, ay, bx, by, al('#fff', 0.75 * f * br), 3.5); }); }); }
    c.save(); c.globalCompositeOperation = 'screen'; const [gx, gy] = I(LX, WY / 2, Z0 + HZ / 2); glow(c, gx, gy, 250, '#ff4ae0', 0.5 * br); c.restore();
  });
  // badan: sisi hadapan (y = WY) bergelombang, bumbung
  const sd = (a, b, z0, z1, k) => P(c, [I(a, WY, z0), I(b, WY, z0), I(b, WY, z1), I(a, WY, z1)], k); sd(0, LX, Z0, Z0 + HZ, '#b9502a'); N(37, (i) => { const x = 0.1 + i * 0.195; sd(x, x + 0.1, Z0 + 0.15, Z0 + HZ - 0.15, i % 2 ? '#c95a30' : '#a84524'); }); sd(0, LX, Z0, Z0 + 0.14, '#8a3419'); sd(0, LX, Z0 + HZ - 0.14, Z0 + HZ, '#d9683a');
  P(c, [I(0, 0, Z0 + HZ), I(LX, 0, Z0 + HZ), I(LX, WY, Z0 + HZ), I(0, WY, Z0 + HZ)], '#f0834a'); N(18, (i) => { const x = 0.25 + i * 0.4; L(c, ...I(x, 0.15, Z0 + HZ), ...I(x, WY - 0.15, Z0 + HZ), i % 2 ? '#f79a64' : '#d96c38', 7); });
  // tingkap panjang magenta + daun simbol pada sisi
  N(3, (i) => { const x = 1 + i * 2.1; sd(x - 0.06, x + 1.46, 1.34, 2.36, '#5a2313'); sd(x, x + 1.4, 1.4, 2.3, mix('#5a1a66', '#e04ad0', 0.45 + 0.4 * br)); N(5, (m) => { const [px, py] = I(x + 0.2 + m * 0.25, WY, 1.43); N(3, (q) => leaf(c, px, py, -PI / 2 + (q - 1) * 0.6, 32, 9, ['#a9f08a', '#6fd07a', '#d9ffb0'][q], null)); }); const [ax, ay] = I(x + 0.08, WY, 2.22), [bx, by] = I(x + 1.32, WY, 2.22); L(c, ax, ay, bx, by, al('#ffd9fa', br), 6); });
  // bingkai hujung
  [[[LX, 0, Z0], [LX, WY, Z0]], [[LX, 0, Z0 + HZ], [LX, WY, Z0 + HZ]], [[LX, 0, Z0], [LX, 0, Z0 + HZ]], [[LX, WY, Z0], [LX, WY, Z0 + HZ]]].forEach(([a, b]) => L(c, ...I(...a), ...I(...b), '#f79a64', 9));
  // dua daun pintu: engsel di y=0 dan y=WY, berayun keluar
  const door = (y0, dir) => { const a = op * 1.95, L2 = WY / 2, ex = LX + sin(a) * L2, ey = y0 + dir * cos(a) * L2, q = [[LX, y0, Z0], [ex, ey, Z0], [ex, ey, Z0 + HZ], [LX, y0, Z0 + HZ]]; const inner = (dir > 0 && a < 1.2) || (dir < 0 && a > 0.0 && false); P(c, q.map((p) => I(...p)), dir > 0 ? mix('#8f3a1c', '#d0509a', op * 0.55) : mix('#8f3a1c', '#a8452a', op), '#5a2313', 4); N(4, (i) => { const u = 0.14 + i * 0.21; P(c, [[u, 0.1], [u + 0.1, 0.1], [u + 0.1, 0.9], [u, 0.9]].map(([m, z]) => I(lp(LX, ex, m), lp(y0, ey, m), Z0 + HZ * z)), al(dir > 0 ? '#ff9ae0' : '#f0834a', 0.22 + 0.2 * op)); }); [0.55, 0.78].forEach((u) => L(c, ...I(lp(LX, ex, u), lp(y0, ey, u), Z0 + 0.1), ...I(lp(LX, ex, u), lp(y0, ey, u), Z0 + HZ - 0.1), '#d9dff2', 5)); }; door(0, 1); door(WY, -1);
  // unit penyaman + kipas
  box(c, I, 0.5, 0.5, Z0 + HZ, 1.3, 1.3, 0.55, '#c9d2ea', '#7f8cb5'); { const [x, y] = I(1.15, 1.15, Z0 + HZ + 0.55); at(c, x, y, 0, [1, 0.58], () => { C(c, 0, 0, 44, '#3a4a7a'); at(c, 0, 0, TAU * 4 * t0, 1, () => N(4, (i) => at(c, 0, 0, i * PI / 2, 1, () => M(c, [[0, 0], [18, -14], [39, -8], [20, 7]], '#e9eefb')))); C(c, 0, 0, 7, '#3a4a7a'); }); }
  // lampu jalan
  { const [x, y] = I(-2.6, 3.6, 0); E(c, x, y + 3, 190, 92, al('#ffd98a', 0.14)); L(c, x, y, x, y - 330, '#4a5a95', 12); L(c, x, y - 330, x + 70, y - 346, '#4a5a95', 10); R(c, x + 44, y - 354, 62, 14, '#ffe9b0', 7); P(c, [[x + 48, y - 338], [x + 102, y - 338], [x + 200, y + 20], [x - 60, y + 20]], LG(c, 0, y - 338, 0, y + 20, al('#ffe9b0', 0.28), al('#ffe9b0', 0))); N(9, (i) => { const a = TAU * ((2 + i % 3) * t0 + i * 0.618); C(c, x + 75 + cos(a) * (20 + i * 5), y - 310 + sin(a * 1 + i) * (12 + i * 4), 2.6, '#fff6d9'); }); }
};
export const G0560ContainerFarmDoors = () => <Scene bg={BG} d={DRAW} />;
