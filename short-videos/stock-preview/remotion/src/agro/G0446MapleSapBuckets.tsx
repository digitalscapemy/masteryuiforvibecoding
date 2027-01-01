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
const BG = (c) => { c.fillStyle = LG(c, 0, 0, 0, 700, '#a9d3e8', '#dcedf3', '#f9efe3'); c.fillRect(0, 0, W, H); C(c, 1180, 230, 80, '#fffaf0'); glow(c, 1180, 230, 260, '#fff', 0.6); const r = mulberry32(3); P(c, [[0, 600], ...N(49, (i) => [i * 41, 560 + 40 * sin(i * 0.17) + 20 * sin(i * 0.41)]), [W, H], [0, H]], '#c3dbe6'); N(60, (i) => { const x = r() * W, y = 575 + 30 * sin(x / 260) + r() * 30, h = 50 + r() * 70; P(c, [[x, y - h], [x - h * 0.22, y], [x + h * 0.22, y]], ['#8fb7c6', '#9fc4d0', '#7ba6b8'][floor(r() * 3)]); }); N(26, (i) => { const x = r() * W, h = 300 + r() * 120; R(c, x, 700 - h, 9 + r() * 6, h, '#b3c9d2'); }); P(c, [[0, 740], ...N(49, (i) => [i * 41, 700 + 26 * sin(i * 0.14 + 1)]), [W, H], [0, H]], '#eef6f9');
  // pondok
  P(c, [[1330, 560], [1640, 560], [1640, 740], [1330, 740]], '#c8322e'); N(15, (i) => L(c, 1340 + i * 21, 560, 1340 + i * 21, 740, '#a82522', 3)); P(c, [[1290, 575], [1365, 440], [1605, 440], [1680, 575]], '#4a3a38'); P(c, [[1290, 562], [1362, 420], [1608, 420], [1680, 562], [1650, 556], [1560, 548], [1480, 560], [1400, 548], [1330, 558]], '#ffffff'); R(c, 1440, 380, 90, 60, '#5a4744'); R(c, 1428, 366, 114, 20, '#ffffff', 10); R(c, 1380, 610, 70, 60, '#ffd27a', 4, '#ffffff', 7); L(c, 1415, 610, 1415, 670, '#fff', 5); L(c, 1380, 640, 1450, 640, '#fff', 5); R(c, 1520, 610, 78, 130, '#7a2320', 4, '#ffffff', 7); N(3, (j) => N(5 - j, (i) => { C(c, 1680 + i * 30 + j * 15, 726 - j * 26, 15, '#b98a5e'); C(c, 1680 + i * 30 + j * 15, 726 - j * 26, 8, '#dcb88c'); })); P(c, [[1664, 690], [1830, 690], [1800, 655], [1700, 655]], al('#fff', 0));
};
const tree = (c, x, y, s, t, ph, n) => { P(c, [[x - 74 * s, y], [x - 50 * s, y - 120 * s], [x - 44 * s, -20], [x + 44 * s, -20], [x + 52 * s, y - 120 * s], [x + 80 * s, y]], '#7b655c'); P(c, [[x - 74 * s, y], [x - 50 * s, y - 120 * s], [x - 44 * s, -20], [x - 14 * s, -20], [x - 16 * s, y - 120 * s], [x - 26 * s, y]], '#97807a'); N(26, (i) => { const u = fr(i * 0.618), yy = (i / 26) * (y - 40), xx = x + (u - 0.5) * 80 * s; M(c, [[xx, yy], [xx + 7 * s, yy + 30 * s], [xx - 2 * s, yy + 62 * s]], null, '#5d4a44', 5 * s, true); }); M(c, [[x - 110 * s, y + 8], [x - 60 * s, y - 34 * s], [x, y - 20 * s], [x + 70 * s, y - 36 * s], [x + 120 * s, y + 8]], '#ffffff');
  n.forEach(([dx, dy, k], q) => { const X = x + dx * s, Y = y - dy * s, dr = fr(2 * t + k); R(c, X - 30 * s, Y - 46 * s, 60 * s, 12 * s, '#5f6f78', 4); P(c, [[X - 8 * s, Y - 44 * s], [X + 8 * s, Y - 44 * s], [X + 3 * s, Y - 22 * s], [X - 3 * s, Y - 22 * s]], '#8d9ca5'); E(c, X, Y - 18 * s + dr * dr * 40 * s, 4.5 * s, 8 * s * (0.6 + 0.4 * ss(0, 0.2, dr)), '#5fb4dc'); const sw = 0.03 * wave(t, 1, k); at(c, X, Y - 40 * s, sw, s, () => { P(c, [[-62, 56], [62, 56], [50, 190], [-50, 190]], LG(c, -62, 0, 62, 0, '#d4dee3', '#f7fbfc', '#a8b7bf', '#8496a0')); c.beginPath(); c.ellipse(0, 56, 62, 15, 0, 0, TAU); pt(c, '#6c7e88', '#eef4f6', 5); E(c, 0, 62, 50, 9, '#bfe3f0'); const q2 = fr(2 * t + k); E(c, 0, 62, 48 * q2, 8 * q2, null, al('#fff', 1 - q2), 3); [88, 160].forEach((yy) => { c.beginPath(); c.ellipse(0, yy, 57 - (yy - 88) * 0.09, 13, 0, 0.1, PI - 0.1); pt(c, null, '#92a3ac', 5); }); c.beginPath(); c.moveTo(-60, 56); c.quadraticCurveTo(0, -46, 60, 56); pt(c, null, '#6c7e88', 5); P(c, [[-40, 76], [-28, 78], [-24, 180], [-34, 178]], al('#fff', 0.8)); }); }); };
const DRAW = (c, t) => {
  N(9, (i) => { const k = fr(t + i / 9), s = 24 + 74 * k; C(c, 1485 + k * 170 + 20 * sin(k * 8 + i), 360 - k * 330, s, al('#ffffff', 0.72 * sin(PI * k))); }); R(c, 1380, 610, 70, 60, al('#fff3b0', 0.35 + 0.3 * wave(t, 3)), 4);
  tree(c, 900, 830, 0.62, t, 0.3, [[-6, 250, 0.3]]); P(c, [[0, 860], ...N(49, (i) => [i * 41, 830 + 22 * sin(i * 0.19 + 2)]), [W, H], [0, H]], '#ffffff'); N(30, (i) => { const x = (i * 167) % W; E(c, x, 870 + (i * 37) % 190, 50 + (i % 4) * 20, 5, '#e1eef4'); });
  tree(c, 420, 980, 1.18, t, 0, [[-4, 300, 0], [0, 0, 0]].slice(0, 1)); tree(c, 130, 940, 0.85, t, 0, [[4, 280, 0.55]]);
  // burung merah
  const hp = abs(wave(t, 4)) * 10 * win(t, 0.1, 0.15, 0.4, 0.45); at(c, 1080, 838 - hp, 0, 1, () => { E(c, 0, 0, 34, 24, '#d8362f', null, 0, -0.3); C(c, 24, -20, 17, '#d8362f'); P(c, [[18, -34], [26, -54], [34, -34]], '#d8362f'); P(c, [[38, -22], [54, -17], [38, -12]], '#f2a93b'); C(c, 29, -23, 3.5, '#2a1c1a'); P(c, [[-26, 4], [-72, 22 + 5 * wave(t, 3)], [-66, 32], [-20, 16]], '#b32822'); leaf(c, 8, -6, 2.7, 46, 13, '#b32822'); L(c, 2, 22, 2, 36, '#5d4a44', 4); L(c, 12, 20, 12, 36, '#5d4a44', 4); });
  const r = mulberry32(7); N(40, (i) => { const x = r() * W, y = 720 + r() * 340, k = pow(max(0, wave(t, 2, r())), 8); if (k > 0.05) { L(c, x - 12 * k, y, x + 12 * k, y, al('#bfe6f7', k), 3); L(c, x, y - 12 * k, x, y + 12 * k, al('#bfe6f7', k), 3); } });
  N(34, (i) => { const k = fr(r() + t * (1 + (i % 2))), x = r() * W + 40 * sin(TAU * (k + r())); C(c, x, k * 1100 - 20, 3 + r() * 4, al('#ffffff', 0.9)); });
};
export const G0446MapleSapBuckets = () => <Scene bg={BG} d={DRAW} />;
