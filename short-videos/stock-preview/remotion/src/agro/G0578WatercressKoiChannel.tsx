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
const INK = '#20364a', CR = '#f1e6cb';
const BG = (c) => { c.fillStyle = LG(c, 0, 0, 0, 430, '#3f6f94', '#a9c4c4', CR); c.fillRect(0, 0, W, 440); C(c, 1480, 190, 74, '#d9583f'); [[0, 300, [[-20, 330], [200, 210], [330, 250], [520, 120], [700, 250], [860, 210], [1060, 330], [1060, 460], [-20, 460]], '#7f9fae'], [1, 360, [[700, 400], [980, 300], [1200, 350], [1440, 250], [1700, 330], [1940, 270], [1940, 460], [700, 460]], '#5f8796']].forEach(([i, , p, k]) => { P(c, p, LG(c, 0, 120, 0, 440, k, mix(k, CR, 0.75)), INK, 4); }); N(4, (i) => R(c, [240, 980, 1250, 60][i], [300, 190, 300, 250][i], [420, 330, 380, 210][i], 17, al(CR, 0.9), 9)); N(13, (i) => { const x = 40 + i * 156, h = 60 + (i * 37) % 54; L(c, x, 420, x, 420 - h * 0.6, INK, 6); N(4, (m) => E(c, x, 412 - h * (0.35 + m * 0.2), 42 - m * 8, 13, ['#4a7a5c', '#3a664c'][(m + i) % 2], INK, 3)); }); };
const FG = (c) => { const r = mulberry32(6); N(300, () => { const x = r() * W, y = r() * H; L(c, x, y, x + 30 + r() * 120, y, al(CR, 0.12), 1.5); }); grain(c, 0.45); };
const WL = 560;
const DRAW = (c, t) => {
  // air
  c.fillStyle = LG(c, 0, WL, 0, H, '#8fbfc0', '#4f8fa4', '#24587a'); c.fillRect(0, WL, W, H - WL); N(7, (j) => { const y = WL + 60 + j * 66; M(c, N(26, (i) => [i * 80 - 40, y + 12 * sin(i * TAU / 24 * 3 - TAU * 2 * t + j * 1.7) + 5 * sin(i * TAU / 24 * 7 - TAU * 3 * t + j)]), null, al(CR, 0.34 - j * 0.03), 5 - j * 0.4, true); });
  // dasar kerikil
  N(40, (i) => { const x = fr(i * 0.618) * W, y = 1034 + fr(i * 0.377) * 40, r = 24 + (i * 17) % 30; E(c, x, y, r * 1.3, r * 0.66, ['#8fa3a0', '#6f8890', '#b5b59c', '#5a7480'][i % 4], INK, 3.5); });
  // trout berayun menentang arus
  const trout = (x, y, s, d, p, k) => { const nn = 15, bd = N(nn, (i) => { const u = i / (nn - 1); return [x + d * (150 - 300 * u) * s, y + (4 + 24 * u * u) * s * sin(TAU * (4 * t + p) - u * 4.2), (i === 0 ? 4 : 37 * pow(sin(PI * min(1, u * 0.86 + 0.1)), 0.75)) * s * (1 - u * 0.35)]; }); const tl = bd[nn - 1], tv = bd[nn - 3], ang = atan2(tl[1] - tv[1], tl[0] - tv[0]); at(c, tl[0], tl[1], ang, s, () => M(c, [[-10, 0], [34, -35], [26, 0], [34, 35]], k, INK, 4)); const mid = bd[6]; M(c, [[mid[0] - d * 26 * s, mid[1] - mid[2]], [mid[0] - d * 8 * s, mid[1] - mid[2] - 26 * s], [mid[0] + d * -46 * s, mid[1] - mid[2] + 3]], k, INK, 4); const up = bd.map(([a, b, w]) => [a, b - w]), dn = bd.map(([a, b, w]) => [a, b + w * 0.84]).reverse(); M(c, [...up, ...dn], LG(c, 0, y - 40 * s, 0, y + 36 * s, k, mix(k, CR, 0.55), CR), INK, 5); M(c, bd.slice(2, nn - 1).map(([a, b]) => [a, b + 1]), null, al('#d9583f', 0.6), 8 * s, true); N(26, (i) => { const q = 2 + floor(i * 11 / 26), [a, b, w] = bd[q]; C(c, a + d * (i % 3 - 1) * 8 * s, b - w * (0.15 + 0.6 * fr(i * 0.618)), 3.3 * s, INK); }); const f = bd[4]; M(c, [[f[0], f[1] + f[2] * 0.3], [f[0] - d * 24 * s, f[1] + f[2] + (20 + 7 * wave(t, 4, p)) * s], [f[0] - d * 30 * s, f[1] + f[2] * 0.55]], mix(k, CR, 0.3), INK, 4); const e = bd[1]; C(c, e[0], e[1] - e[2] * 0.2, 7 * s, CR, INK, 3); C(c, e[0], e[1] - e[2] * 0.2, 3 * s, INK); M(c, [[bd[3][0], bd[3][1] - bd[3][2] * 0.66], [bd[3][0] - d * 9 * s, bd[3][1]], [bd[3][0], bd[3][1] + bd[3][2] * 0.6]], null, INK, 3.5, true); };
  trout(420 + 34 * wave(t, 1), 850 + 10 * wave(t, 1, 0.3), 1.12, -1, 0, '#5a7f6a'); trout(1060 + 46 * wave(t, 1, 0.4), 930 + 10 * wave(t, 1, 0.7), 0.95, -1, 0.35, '#7a7f5a'); trout(1520 + 38 * wave(t, 1, 0.65), 826 + 12 * wave(t, 1, 0.1), 1.2, -1, 0.7, '#4f7480'); trout(820 + 30 * wave(t, 1, 0.2), 772, 0.7, -1, 0.5, '#6a8a70');
  // akar selada air
  N(44, (i) => { const x = 30 + i * 43.5, l = 90 + (i * 53) % 110; M(c, N(6, (m) => [x + (m * 3 + 17 * wave(t, 2, i * 0.07 - m * 0.06)) * m / 5 * 1.5, WL - 4 + l * m / 5]), null, INK, 6, true); M(c, N(6, (m) => [x + (m * 3 + 17 * wave(t, 2, i * 0.07 - m * 0.06)) * m / 5 * 1.5, WL - 4 + l * m / 5]), null, CR, 3, true); });
  // hamparan selada air
  N(3, (r) => N(27, (i) => { const x = -10 + i * 73 + (r % 2) * 36, y = WL - 62 + r * 30, sw = 0.05 * wave(t, 2, -i * 0.07 + r * 0.2), h = 62 + (i * 29 + r * 17) % 42; at(c, x, y + 30, sw, 1, () => { L(c, 0, 0, 0, -h, INK, 7); L(c, 0, 0, 0, -h, '#6f9a5a', 3.5); const k = [['#6fa060', '#8fb870'], ['#5a8f5c', '#7fac6a'], ['#4a7f54', '#6f9f62']][r]; N(3, (m) => [-1, 1].forEach((d) => E(c, d * (21 - m * 2), -12 - m * h * 0.28, 17 - m * 1.5, 13.5 - m, k[m % 2], INK, 3.2, d * -0.35))); E(c, 0, -h, 19, 16, k[1], INK, 3.4); M(c, [[0, -h + 11], [0, -h - 7]], null, al(CR, 0.8), 2.5, true); if ((i * 7 + r * 3) % 9 === 0) { N(4, (m) => { const a = m * PI / 2; E(c, cos(a) * 7, -h - 17 + sin(a) * 7, 6, 6, '#fffaf0', INK, 2); }); C(c, 0, -h - 17, 3.5, '#e9b84a'); } }); }));
  M(c, N(50, (i) => [i * 40 - 20, WL + 4 + 5 * sin(i * TAU / 48 * 8 - TAU * 3 * t)]), null, CR, 8, true); M(c, N(50, (i) => [i * 40 - 20, WL + 12 + 5 * sin(i * TAU / 48 * 8 - TAU * 3 * t)]), null, INK, 3, true);
  // batu tepi
  [[-30, 560, 130], [1850, 575, 150], [110, 640, 70], [1760, 660, 76]].forEach(([x, y, r], i) => { M(c, [[x - r, y + r], [x - r * 0.8, y - r * 0.5], [x, y - r * 0.9], [x + r * 0.8, y - r * 0.4], [x + r, y + r * 0.7], [x + r * 0.5, y + r * 1.4], [x - r * 0.5, y + r * 1.5]], ['#8a9a98', '#7c8f92'][i % 2], INK, 6); N(5, (m) => L(c, x - r * 0.5 + m * r * 0.2, y - r * 0.3 + m * 11, x + m * r * 0.17, y + m * 13 - r * 0.2, al(INK, 0.5), 3)); });
};
export const G0578WatercressKoiChannel = () => <Scene bg={BG} d={DRAW} fg={FG} />;
