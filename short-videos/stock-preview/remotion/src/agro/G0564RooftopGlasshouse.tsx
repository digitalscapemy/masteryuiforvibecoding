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
const TE = ['#1f5a66', '#2a7480', '#3f8f98', '#184a56'], PE = ['#f7b58a', '#f29a74', '#e97f62', '#fbd0a4'];
const BG = (c) => { c.fillStyle = LG(c, 0, 0, 0, 800, '#f9d9a8', '#f8b98a', '#ef8f72'); c.fillRect(0, 0, W, H); N(6, (i) => C(c, 1320, 520, 560 - i * 78, al('#ffe9bd', 0.13 + i * 0.03))); C(c, 1320, 520, 150, '#fff0c9'); const r = mulberry32(12); [['#e99a80', 560, 18], ['#c97a74', 660, 15]].forEach(([k, y, n]) => { let x = -10; N(n, (i) => { const w = W / n + 2, h = 80 + r() * 260; R(c, x, y - h, w, h + 560, k); if (i % 4 === 1) P(c, [[x + w * 0.2, y - h], [x + w * 0.5, y - h - 60], [x + w * 0.8, y - h]], k); N(floor(h / 34), (q) => N(3, (m) => { if (r() > 0.45) R(c, x + 14 + m * w / 3.6, y - h + 18 + q * 32, w / 7, 14, al('#ffe2b0', 0.5), 1); })); x += W / n; }); }); };
const FG = (c) => grain(c, 0.3);
const gh = (c, x, y, w, h, t, p, n) => { const op = ss(0.25, 0.85, 0.5 + 0.5 * wave(t, 1, p)), rh = h * 0.42; P(c, [[x, y], [x, y - h], [x + w / 2, y - h - rh], [x + w, y - h], [x + w, y]], LG(c, x, y - h - rh, x + w, y, '#fff0c0', '#ffe09a', '#f9c98a')); N(n, (i) => { const px = x + (i + 0.5) * w / n, hh = h * (0.5 + 0.28 * sin(i * 2.3 + p * 9)), s = 0.06 * wave(t, 2, i * 0.15 + p); N(5, (m) => leaf(c, px, y - 8, -PI / 2 + (m - 2) * 0.42 + s, hh * (1 - abs(m - 2) * 0.12), w / n * 0.2, [TE[1], TE[2], '#5fa88a'][(m + i) % 3])); if (i % 2) N(3, (m) => C(c, px + (m - 1) * 13, y - hh * 0.55 - (m % 2) * 13, 6.5, '#e9573f')); }); R(c, x, y - 15, w, 15, '#b9654a'); const k = '#f7fbf2', q = max(3, Math.round(w / 52)); N(q + 1, (i) => { const u = i / q, xx = x + u * w; L(c, xx, y, xx, y - h, k, 5); L(c, xx, y - h, xx, y - h - rh * (1 - abs(u - 0.5) * 2), k, 3.5); }); L(c, x, y - h, x + w, y - h, k, 6); L(c, x, y - h * 0.5, x + w, y - h * 0.5, k, 3.5); P(c, [[x, y - h], [x + w / 2, y - h - rh], [x + w, y - h]], null, k, 8, true); [-1, 1].forEach((s) => { const ax = x + w / 2, ay = y - h - rh, l = w * 0.27, b = atan2(rh, w / 2) - op * 0.75; L(c, ax, ay, ax + s * cos(b) * l, ay + sin(b) * l, TE[0], 8); L(c, ax, ay - 1, ax + s * cos(b) * l, ay + sin(b) * l - 1, '#fff', 3); }); };
const DRAW = (c, t) => {
  // burung
  N(9, (i) => { const q = fr(t + i * 0.022), x = lp(-120, 2050, q) - (i % 2) * 30, y = 190 - 40 * sin(q * 5) + abs(i - 4) * 20, f = 10 * sin(TAU * (14 * t + i * 0.2)); M(c, [[x - 20, y - 6 - f], [x - 8, y - 9 + f * 0.2], [x, y], [x + 8, y - 9 + f * 0.2], [x + 20, y - 6 - f]], null, TE[0], 5, true); });
  // bangunan tengah
  const win2 = (x, y, w, h, cx, cy, k, sd) => N(cx, (i) => N(cy, (j) => { const z = fr(sin(i * 12.9 + j * 78.2 + sd) * 43758.5), on = z > 0.55 ? 0.65 + 0.35 * ss(-0.3, 0.3, wave(t, 1, z * 7)) : 0; R(c, x + 20 + i * (w - 40) / cx + 4, y + 26 + j * 46, (w - 40) / cx - 10, 26, mix(k, '#ffe09a', on), 2); })); const B = (x, y, w, k, cx, sd) => { R(c, x, y, w, 1100 - y, k); R(c, x + w * 0.82, y, w * 0.18, 1100 - y, sh(k, -0.14)); R(c, x - 9, y - 6, w + 18, 16, sh(k, 0.14)); win2(x, y, w * 0.84, 0, cx, floor((1060 - y) / 46), sh(k, -0.22), sd); };
  gh(c, 150, 470, 250, 100, t, 0.1, 6); B(110, 470, 330, TE[2], 5, 1); gh(c, 1560, 430, 230, 96, t, 0.5, 5); B(1520, 430, 310, TE[2], 5, 4); gh(c, 720, 520, 330, 120, t, 0.35, 8); B(670, 520, 440, '#5f9a9c', 7, 7);
  // tangki air
  at(c, 530, 560, 0, 1, () => { [-26, 26].forEach((x) => L(c, x, 0, x * 0.8, -60, TE[3], 7)); R(c, -38, -128, 76, 72, '#b9654a', 4); N(3, (i) => L(c, -38, -112 + i * 20, 38, -112 + i * 20, '#8a4434', 3)); P(c, [[-46, -128], [0, -166], [46, -128]], TE[3]); }); B(470, 560, 170, TE[1], 3, 11); B(1150, 590, 200, TE[1], 4, 13); gh(c, 1175, 590, 150, 66, t, 0.7, 4); B(1380, 650, 170, '#4f8f94', 3, 17);
  // landasan dan tren
  const TY = 806; R(c, -10, TY, W + 20, 26, TE[3]); R(c, -10, TY - 6, W + 20, 8, PE[0]); N(9, (i) => { const x = 60 + i * 225; P(c, [[x - 56, TY + 26], [x + 56, TY + 26], [x + 17, TY + 70], [x + 15, 1090], [x - 15, 1090], [x - 17, TY + 70]], TE[3]); }); const tx = lp(-1500, 2100, fr(t * 2 + 0.33)); N(4, (i) => { const x = tx + i * 345, last = i === 3; c.beginPath(); c.roundRect(x, TY - 108, 334, 92, last ? [14, 62, 14, 14] : i ? 12 : [30, 12, 12, 14]); pt(c, '#fff4dd'); R(c, x, TY - 46, 334, 15, '#e9573f'); N(6, (m) => { if (last && m > 4) return; R(c, x + 18 + m * 50, TY - 92, 40, 34, '#ffd98a', 6); }); if (last) P(c, [[x + 274, TY - 92], [x + 296, TY - 92], [x + 320, TY - 60], [x + 274, TY - 60]], '#3f8f98'); N(4, (m) => { const a = TAU * 24 * t + m; C(c, x + 48 + m * 38 + (m > 1 ? 124 : 0), TY - 14, 12, TE[3]); L(c, x + 48 + m * 38 + (m > 1 ? 124 : 0), TY - 14, x + 48 + m * 38 + (m > 1 ? 124 : 0) + cos(a) * 9, TY - 14 + sin(a) * 9, PE[0], 3); }); if (!last) R(c, x + 332, TY - 90, 15, 62, TE[3], 3); });
  // bumbung depan + kebun
  gh(c, 90, 960, 420, 150, t, 0.2, 9); R(c, -10, 960, 640, 140, TE[3]); R(c, -10, 952, 655, 18, '#2f6a76'); gh(c, 1330, 985, 480, 160, t, 0.62, 10); R(c, 1260, 985, 680, 120, TE[3]); R(c, 1245, 977, 690, 18, '#2f6a76'); N(6, (i) => { const x = 540 + i * 17, s = 0.07 * wave(t, 2, i * 0.2); N(4, (m) => leaf(c, x, 952, -PI / 2 + (m - 1.5) * 0.5 + s, 44, 9, i % 2 ? TE[2] : '#5fa88a')); });
};
export const G0564RooftopGlasshouse = () => <Scene bg={BG} d={DRAW} fg={FG} />;
