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
const PS = (c, f, b = 9, a = 0.28, y = 5) => shadow(c, `rgba(60,70,100,${a})`, b, 2, y, f);
const BG = (c) => { c.fillStyle = LG(c, 0, 0, 0, H, '#cfe3f2', '#f4ece6', '#fbe6d4'); c.fillRect(0, 0, W, H); PS(c, () => C(c, 420, 260, 120, '#fff4cf'), 26, 0.14); PS(c, () => C(c, 420, 260, 84, '#ffe7a4'), 14, 0.14); const r = mulberry32(8); [['#dfe6ee', 560, 15], ['#ccd9e4', 700, 13], ['#b7cbd6', 820, 11]].forEach(([k, y, n], q) => PS(c, () => { const p = [[-20, 1120]]; let x = -20; for (let i = 0; i < n; i++) { const w = (W + 40) / n, h = 60 + r() * 220; p.push([x, y - h], [x + w * 0.5, y - h - (i % 3 === 0 ? 34 : 0)], [x + w, y - h]); x += w; } p.push([W + 20, 1120]); P(c, p, k); }, 16, 0.18, -3)); PS(c, () => M(c, [[-60, 960], [400, 930], [960, 950], [1500, 925], [1980, 960], [1980, 1140], [-60, 1140]], '#a9cfa4'), 14, 0.25, -4); [150, 330, 1560, 1760].forEach((x, i) => { PS(c, () => R(c, x - 6, 880, 12, 80, '#b98a6a')); PS(c, () => C(c, x, 860, 52 + (i % 2) * 14, '#7fb98a')); PS(c, () => C(c, x - 12, 850, 30, '#9fcfa0'), 5, 0.2, 3); }); };
const FLK = ['#fde6dc', '#e6eefb', '#fdf3d4', '#e4f4e6', '#f4e6f6', '#fdeae0', '#e2f2f2', '#fbf0e0'];
const DRAW = (c, t) => {
  const X0 = 640, X1 = 1280, Y0 = 956, FH = 102, NF = 8, LW = 92;
  // awan kertas
  N(3, (i) => { const x = fr(t + i / 3) * 2500 - 290, y = 150 + i * 95; PS(c, () => { c.beginPath(); c.arc(x, y, 30, PI / 2, PI * 1.5); c.arc(x + 46, y - 24, 42, PI, 0); c.arc(x + 116, y - 2, 32, -PI / 2, PI / 2); c.closePath(); pt(c, '#ffffff'); }, 12, 0.2); });
  PS(c, () => R(c, X0 - 26, Y0 - FH * NF - 26, X1 - X0 + 52, FH * NF + 40, '#8fb3c9', 12), 24, 0.4, 8); PS(c, () => { P(c, [[X0 + 60, Y0 - FH * NF - 26], [X0 + 110, Y0 - FH * NF - 92], [X1 - 110, Y0 - FH * NF - 92], [X1 - 60, Y0 - FH * NF - 26]], '#a9c9da'); }); PS(c, () => { at(c, (X0 + X1) / 2, Y0 - FH * NF - 92, 0, 1, () => { R(c, -5, -74, 10, 76, '#7f9fb5', 4); at(c, 0, -74, TAU * 2 * t, 1, () => N(3, (i) => at(c, 0, 0, i * TAU / 3, 1, () => leaf(c, 0, 0, 0, 52, 9, '#ffffff')))); C(c, 0, -74, 9, '#f29a7a'); }); }, 5);
  const plant = [(c, x, h, s) => { R(c, x - 3, -h, 6, h, '#6fae6a'); N(4, (m) => leaf(c, x, -h * (0.2 + m * 0.2), m % 2 ? -0.7 + s : PI + 0.7 + s, 30, 7, m % 2 ? '#8fc97f' : '#6fae6a')); E(c, x + 7, -h * 0.55, 6, 14, '#f7cf5a', null, 0, 0.2); leaf(c, x, -h, -PI / 2 + s, 20, 5, '#e9c98a'); }, (c, x, h, s) => { R(c, x - 2.5, -h, 5, h, '#6fae6a'); N(5, (m) => { C(c, x + (m % 2 ? 13 : -13), -h * (0.2 + m * 0.16), 8.5, '#ee6f5a'); leaf(c, x, -h * (0.28 + m * 0.15), (m % 2 ? PI + 0.5 : -0.5) + s, 22, 7, '#8fc97f'); }); }, (c, x, h, s) => { N(5, (m) => M(c, [[x, 0], [x + (m - 2) * 5, -h * 0.5], [x + (m - 2) * 13 + s * 60, -h * (0.95 - abs(m - 2) * 0.1)]], null, m % 2 ? '#a9cf6a' : '#8fbf5a', 4.5, true)); N(3, (m) => C(c, x + (m - 1) * 15 + s * 60, -h * 0.86 + m * 4, 4.5, '#f2d47a')); }, (c, x, h) => { N(3, (m) => { const xx = x + (m - 1) * 17, hh = h * [0.5, 0.75, 0.42][m]; R(c, xx - 5, -hh, 10, hh, '#fbf3e6', 4); c.beginPath(); c.arc(xx, -hh, 15, PI, 0); c.closePath(); pt(c, ['#d9a08a', '#c98a74', '#e6b49c'][m]); }); }, (c, x, h, s) => { N(7, (m) => leaf(c, x, 0, -PI / 2 + (m - 3) * 0.4 + s, h * 0.55, 11, ['#b98acf', '#9f6fbf', '#8fc97f'][m % 3])); }, (c, x, h, s) => { N(7, (m) => leaf(c, x, 0, -PI / 2 + (m - 3) * 0.42 + s, h * 0.5, 13, ['#a6dc8a', '#7fc46f', '#c9ecaa'][m % 3])); }, (c, x, h, s) => { N(3, (m) => leaf(c, x, -4, -PI / 2 + (m - 1) * 0.5 + s, h * 0.5, 8, '#7fc46f')); E(c, x - 9, 0, 9, 11, '#f2954a'); E(c, x + 9, 0, 9, 11, '#f2a95f'); }, (c, x, h, s) => { R(c, x - 5, -h * 0.5, 10, h * 0.5, '#b98a6a', 3); C(c, x, -h * 0.66, 27, '#7fc08a'); N(4, (m) => C(c, x - 12 + (m % 2) * 23, -h * 0.76 + floor(m / 2) * 17, 6, '#f7b04a')); }];
  N(NF, (f) => { const y1 = Y0 - f * FH, y0 = y1 - FH + 12, on = 0.5 + 0.5 * wave(t, 1, f / NF), k = mix(FLK[f], '#fffbe0', on * 0.7), lx = X1 - LW; [[X0, lx - 10]].forEach(([a, b]) => { R(c, a, y0, b - a, FH - 12, k, 5); c.fillStyle = LG(c, 0, y0, 0, y0 + 26, al('#3a4a70', 0.25), al('#3a4a70', 0)); c.fillRect(a, y0, b - a, 26); c.fillStyle = LG(c, a, 0, a + 20, 0, al('#3a4a70', 0.18), al('#3a4a70', 0)); c.fillRect(a, y0, 20, FH - 12); N(3, (i) => { const x = a + 90 + i * 178; P(c, [[x - 16, y0 + 10], [x + 16, y0 + 10], [x + 64, y1 - 12], [x - 64, y1 - 12]], al('#fff2a8', 0.5 * on)); PS(c, () => R(c, x - 28, y0 + 3, 56, 8, mix('#d9d3c4', '#ffd95a', on), 4), 3, 0.3, 2); }); }); const n = [11, 9, 13, 8, 10, 9, 11, 6][f]; PS(c, () => { at(c, 0, y1 - 16, 0, 1, () => N(n, (i) => plant[f](c, X0 + 32 + i * (lx - X0 - 68) / (n - 1), 62 + 6 * sin(i * 2.3), 0.07 * wave(t, 2, i * 0.11 + f * 0.2)))); }, 4, 0.35, 3); PS(c, () => R(c, X0 + 8, y1 - 18, lx - X0 - 26, 16, ['#b98a6a', '#8fa9b9', '#8fc4d4', '#a98a74'][f % 4], 4), 4, 0.3, 2); R(c, X0 - 26, y1 - 2, X1 - X0 + 52, 14, '#8fb3c9'); });
  // lif: dua kabin naik turun berlawanan
  R(c, X1 - LW, Y0 - FH * NF + 2, LW - 4, FH * NF - 4, '#5f86a0', 6); c.fillStyle = LG(c, X1 - LW, 0, X1 - LW + 26, 0, al('#1a2a44', 0.4), al('#1a2a44', 0)); c.fillRect(X1 - LW, Y0 - FH * NF + 2, 26, FH * NF - 4); const stp = (u) => { const q = fr(u) * 2, d = q < 1 ? q : 2 - q, s = d * 7, f = floor(s); return f + ss(0.25, 0.75, s - f); }; [0, 0.5].forEach((p, i) => { const f = stp(t + p), y = Y0 - 12 - f * FH, x = X1 - LW + 8 + i * 40; L(c, x + 17, Y0 - FH * NF + 2, x + 17, y - 60, '#dfeaf0', 3); PS(c, () => R(c, x, y - 64, 34, 64, i ? '#f6c56a' : '#f29a7a', 6), 6, 0.45, 3); R(c, x + 5, y - 56, 24, 28, '#fffbe9', 3); leaf(c, x + 17, y - 30, -PI / 2, 20, 6, '#7fc46f'); leaf(c, x + 17, y - 30, -0.9, 15, 5, '#9fd98a'); });
};
export const G0563SkyscraperFarm = () => <Scene bg={BG} d={DRAW} />;
