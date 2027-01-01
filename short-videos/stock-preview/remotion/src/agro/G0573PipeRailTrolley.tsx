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
const X = 960, Y = 400, F = 760; const pj = (x, y, z) => [X + x * F / z, Y + y * F / z];
const BG = (c) => { c.fillStyle = LG(c, 0, 0, 0, 560, '#cfe6ec', '#f4f3e0'); c.fillRect(0, 0, W, H); for (let i = 0; i < 11; i++) { const z = 1.2 * pow(1.34, i), a = pj(-2.6, -1.1, z), b = pj(0, -1.62, z), d = pj(2.6, -1.1, z); P(c, [a, b, d], null, al('#8fa9ac', 0.75), max(2, 13 / z), true); } [-2.6, -1.3, 0, 1.3, 2.6].forEach((x) => { const y = -1.62 + abs(x) * 0.2, a = pj(x, y, 1), b = pj(x, y, 26); L(c, ...a, ...b, al('#8fa9ac', 0.7), 5); }); const r = mulberry32(3); N(240, () => at(c, r() * W, r() * 420, (r() - 0.5), 1, () => E(c, 0, 0, 40 + r() * 60, 7 + r() * 8, al(r() > 0.5 ? '#ffffff' : '#bcd9e0', 0.16)))); P(c, [pj(-0.62, 0.9, 1), pj(0.62, 0.9, 1), pj(0.62, 0.9, 26), pj(-0.62, 0.9, 26)], '#e6dcc4'); N(200, () => { const z = 1.05 / (0.05 + r() * 0.95), [x, y] = pj((r() - 0.5) * 1.2, 0.9, z); E(c, x, y, 70 / z, 8 / z, al(r() > 0.5 ? '#f4eedc' : '#cfc2a2', 0.5)); }); glow(c, X, Y, 330, '#fffbe4', 0.9); };
let SPR2;
const mkP = (sd) => { const c = mk(360, 720, 1.5), r = mulberry32(sd); M(c, [[180, 715], [172, 400], [184, 20]], null, '#4f7a34', 13, true); const kk = ['#2f6a34', '#3f8240', '#5a9c4a', '#77b457', '#28592f']; N(120, (i) => { const y = 30 + r() * 640, a = r() * TAU, d = r() * 104, x = 180 + cos(a) * d, l = 46 + r() * 44; at(c, x, y, a * 0.3 + (x > 180 ? 0.5 : PI - 0.5), 1, () => { M(c, [[0, 0], [l * 0.4, -l * 0.24], [l, 2], [l * 0.42, l * 0.25]], kk[floor(r() * 5)]); L(c, 3, 0, l * 0.8, 1, al('#b9dc86', 0.45), 2); }); }); N(9, (i) => { const y = 90 + i * 66 + r() * 20, x = 180 + (i % 2 ? 1 : -1) * (26 + r() * 66), k = ['#d8342a', '#f2b92f', '#d8342a', '#ec7a2a', '#5fa03f'][i % 5]; L(c, x, y - 40, x, y - 22, '#4f7a34', 8); M(c, [[x - 25, y - 21], [x, y - 27], [x + 25, y - 21], [x + 27, y + 9], [x + 15, y + 41], [x + 2, y + 34], [x - 13, y + 42], [x - 27, y + 9]], k); M(c, [[x - 15, y - 12], [x - 18, y + 8], [x - 11, y + 27]], null, sh(k, 0.5), 7, true); M(c, [[x + 15, y - 10], [x + 18, y + 8], [x + 10, y + 30]], null, sh(k, -0.25), 6, true); }); return c.canvas; };
const DRAW = (c, t) => {
  SPR2 ??= [mkP(1), mkP(2), mkP(3)];
  // trolley datang dan pergi: z berayun halus
  const zt = 2.35 - 0.95 * cos(TAU * t) + 1.35 * (0.5 - 0.5 * cos(TAU * t)), roll = zt; const items = []; for (let i = 24; i >= 0; i--) { const z = 1.12 + i * 0.52; [-1, 1].forEach((s) => { [1.55, 0.98].forEach((x, q) => items.push({z: z + q * 0.1, f: () => { const sw = 0.016 * wave(t, 2, i * 0.11 + q * 0.3), [px, py] = pj(s * x, 0.84, z), h = 1.62 * F / z, w = h * 0.5; ga(c, 1 - ss(8, 13.5, z) * 0.7, () => at(c, px, py, sw, [s, 1], () => c.drawImage(SPR2[(i + q + (s > 0 ? 1 : 0)) % 3], -w / 2, -h, w, h))); } })); }); }
  // palung penanam & rel (statik tetapi dilukis bawah tanaman)
  [-1, 1].forEach((s) => { P(c, [pj(s * 0.66, 0.9, 1), pj(s * 1.9, 0.9, 1), pj(s * 1.9, 0.9, 24), pj(s * 0.66, 0.9, 24)], '#6f8f5a'); P(c, [pj(s * 0.7, 0.82, 1), pj(s * 1.3, 0.82, 1), pj(s * 1.3, 0.82, 24), pj(s * 0.7, 0.82, 24)], '#f4f1e6'); P(c, [pj(s * 0.7, 0.82, 1), pj(s * 0.7, 0.9, 1), pj(s * 0.7, 0.9, 24), pj(s * 0.7, 0.82, 24)], '#c9c6b4'); const rl = (x0, y0, w, k) => P(c, [pj(x0 - w, y0, 1), pj(x0 + w, y0, 1), pj(x0 + w, y0, 26), pj(x0 - w, y0, 26)], k); rl(s * 0.34, 0.87, 0.034, '#7f8f92'); rl(s * 0.34 - 0.008, 0.855, 0.017, '#eef4f4'); N(8, (i) => { const k = fr(2 * t + i / 8), z = 1 / lp(0.06, 1, k), [x, y] = pj(s * 0.34, 0.855, z); E(c, x, y, 15 / z, 5 / z, al('#ffb04a', 0.8 * sin(PI * k))); }); });
  const tr = () => { const q = F / zt, [px, py] = [X, Y + 0.86 * q]; at(c, px, py, 0.004 * wave(t, 6), q / 400, () => { E(c, 0, 8, 200, 13, al('#5a5238', 0.35)); [-136, 136].forEach((x) => { C(c, x, -17, 23, '#3a4648'); C(c, x, -17, 11, '#c9d4d4'); at(c, x, -17, roll * 9 * 2, 1, () => L(c, -9, 0, 9, 0, '#3a4648', 4)); }); R(c, -172, -66, 344, 30, '#3f7f9a', 6); R(c, -172, -66, 344, 9, '#7fb9cc', 4); [-160, 148].forEach((x) => R(c, x, -350, 12, 290, '#3f7f9a', 4)); R(c, -166, -356, 332, 13, '#5f9ab0', 6); [-206, -74].forEach((yy, n) => { N(22, (i) => { const x = -128 + (i % 8) * 36 + (floor(i / 8) % 2) * 17, y = yy - 58 - floor(i / 8) * 24, k = ['#d8342a', '#f2b92f', '#ec7a2a', '#d8342a', '#e9c93a'][(i * 3 + n) % 5]; if (floor(i / 8) === 2 && (i % 8 > 5)) return; M(c, [[x - 19, y - 14], [x, y - 20], [x + 19, y - 14], [x + 20, y + 10], [x + 8, y + 24], [x - 9, y + 24], [x - 20, y + 10]], k); M(c, [[x - 11, y - 9], [x - 13, y + 8]], null, sh(k, 0.5), 5, true); L(c, x, y - 18, x + 4, y - 28, '#4f7a34', 6); }); R(c, -152, yy - 62, 304, 62, '#f2d9a0', 6); R(c, -152, yy - 62, 304, 11, '#fbefc9', 5); N(3, (i) => R(c, -116 + i * 88, yy - 40, 56, 15, '#cfae6c', 7)); }); }); }; items.push({z: zt, f: tr}); items.sort((a, b) => b.z - a.z).forEach((o) => o.f());
};
const FG = (c) => grain(c, 0.3);
export const G0573PipeRailTrolley = () => <Scene bg={BG} d={DRAW} fg={FG} />;
