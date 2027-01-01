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
const WL = (c, pts, k, seed, n = 900, len = 26) => { M(c, pts, k); const xs = pts.map((p) => p[0]), ys = pts.map((p) => p[1]), x0 = min(...xs), x1 = max(...xs), y0 = min(...ys), y1 = max(...ys), r = mulberry32(seed); clip(c, (q) => { q.moveTo(...pts[0]); const m = pts.length; for (let i = 0; i < m; i++) { const a = pts[(i + m - 1) % m], b = pts[i], d = pts[(i + 1) % m], e = pts[(i + 2) % m]; q.bezierCurveTo(b[0] + (d[0] - a[0]) / 6, b[1] + (d[1] - a[1]) / 6, d[0] - (e[0] - b[0]) / 6, d[1] - (e[1] - b[1]) / 6, d[0], d[1]); } }, () => N(n, () => { const x = lp(x0, x1, r()), y = lp(y0, y1, r()), a = r() * TAU, l = len * (0.5 + r()); c.beginPath(); c.moveTo(x, y); c.quadraticCurveTo(x + cos(a) * l * 0.5 + (r() - 0.5) * l, y + sin(a) * l * 0.5, x + cos(a) * l, y + sin(a) * l * 0.5); pt(c, null, al(sh(k, r() > 0.5 ? 0.28 : -0.3), 0.35), 1.6); })); N(floor(n / 7), () => { const i = floor(r() * pts.length), p = pts[i], q = pts[(i + 1) % pts.length], u = r(), x = lp(p[0], q[0], u), y = lp(p[1], q[1], u), a = r() * TAU; L(c, x, y, x + cos(a) * 11, y + sin(a) * 11, al(k, 0.6), 1.5); }); };
let BLK;
const BG = (c) => { WL(c, [[-80, -80], [960, -90], [2000, -80], [2010, 620], [960, 640], [-80, 620]], '#c3cdd0', 1, 5200, 60); WL(c, [[-80, 560], [220, 440], [520, 520], [860, 400], [1240, 510], [1600, 420], [2010, 520], [2010, 760], [-80, 760]], '#8f9fb0', 2, 2200, 36); WL(c, [[-80, 640], [300, 560], [760, 610], [1200, 540], [1640, 610], [2010, 560], [2010, 800], [-80, 800]], '#8a7f95', 3, 2000, 32); WL(c, [[-80, 700], [500, 660], [1000, 690], [1500, 650], [2010, 690], [2010, 1160], [-80, 1160]], '#7f8a55', 4, 4200, 30); const r = mulberry32(9); N(340, () => { const x = r() * W, y = 700 + r() * 90; C(c, x, y, 3 + r() * 5, al(['#9a5f9a', '#b77ab0', '#6f4a7f'][floor(r() * 3)], 0.8)); });
  // parit (keratan): lapisan
  WL(c, [[-80, 780], [700, 776], [705, 1160], [-80, 1160]], '#4a3226', 5, 2400, 30); WL(c, [[-80, 768], [360, 752], [704, 770], [704, 812], [300, 806], [-80, 818]], '#6f7f45', 6, 900, 22); WL(c, [[-80, 940], [704, 936], [704, 1160], [-80, 1160]], '#33211a', 7, 1500, 30); WL(c, [[700, 1012], [1300, 1006], [2010, 1016], [2010, 1160], [700, 1160]], '#3f2c22', 8, 1800, 30);
  const mb = (k, s) => { const b = mk(200, 110); b.translate(10, 10); WL(b, [[4, 4], [90, 0], [176, 5], [180, 42], [174, 82], [90, 86], [4, 82], [0, 42]], k, s, 420, 18); b.fillStyle = LG(b, 0, 0, 0, 88, al('#fff', 0.16), al('#000', 0), al('#000', 0.35)); b.beginPath(); b.roundRect(0, 0, 180, 86, 9); b.fill(); return b.canvas; }; BLK = [mb('#5a3d2c', 21), mb('#4f3426', 22), mb('#664632', 23), mb('#57402f', 24)]; };
const FG = (c) => { const r = mulberry32(15); N(70, () => { const x = r() * W, y = 1040 + r() * 40, h = 30 + r() * 60; L(c, x, y + 20, x + (r() - 0.5) * 20, y - h, '#6f8048', 4); N(6, (i) => C(c, x + (r() - 0.5) * 16, y - h + i * 7, 4 + r() * 3, ['#a86aa5', '#c48abf', '#8a5090'][i % 3])); }); grain(c, 0.6); };
const DRAW = (c, t) => {
  const im = (i, x, y, a = 0, o = 1) => ga(c, o, () => at(c, x, y, a, 1, () => { c.drawImage(BLK[i % 4], -100, -55, 200, 110); }));
  // 6 blok satu gelung: dipotong dari tebing, diletak pada longgokan; longgokan reput pudar bila penuh
  const NB = 6, SL = [[1180, 966], [1380, 966], [1580, 966], [1280, 880], [1480, 880], [1380, 794]], fade = 1 - ss(0.93, 0.985, t) ;
  E(c, 1390, 1016, 400, 22, al('#1a100a', 0.4 * fade + 0.1));
  const k0 = t * NB, n = floor(k0), q = k0 - n, D = 1 / NB;
  N(NB, (i) => { const s = t * NB - i, land = s > 0.92; if (s < 0) return; const [x1, y1] = SL[i]; const go = ss(0.34, 0.92, s), cut = ss(0.06, 0.3, s); const x0 = 604, y0 = 870; const x = lp(x0 + 74 * cut, x1, go), y = lp(y0 - 26 * cut, y1, go) - 250 * sin(PI * go); if (s >= 0.02) im(i, x, y, 0.08 * cut * (1 - go) + sin(PI * go) * -0.3, land ? fade : fade); });
  // blok seterusnya dalam tebing + garis potong
  im(n % NB, 604 + 0, 870, 0, q < 0.02 ? 1 : 0); const grow = ss(0.55, 0.98, q); if (q > 0.5) { ga(c, grow, () => im((n + 1) % NB, 604, 870)); }
  L(c, 510, 824, 510, 916, al('#1a100a', 0.5), 4);
  // penyodok bersayap
  const dn = ss(0.0, 0.16, q) - ss(0.3, 0.5, q), sx = 508 + 74 * ss(0.06, 0.3, q) - 74 * ss(0.5, 0.9, q), sy = 720 + 196 * (dn) , ra = -0.12 + 0.34 * win(q, 0.14, 0.3, 0.42, 0.7); at(c, sx, sy, ra, 1, () => { const wood = LG(c, -13, 0, 13, 0, '#d9ad78', '#a87442', '#7a5028'); R(c, -12, -520, 24, 430, wood, 10); R(c, -58, -546, 116, 30, wood, 14); P(c, [[-30, -110], [30, -110], [40, 0], [0, 12], [-40, 0]], LG(c, -40, 0, 40, 0, '#c9d0d4', '#8b959c', '#5a646b')); P(c, [[26, -84], [92, -76], [98, 2], [38, 2]], LG(c, 30, 0, 98, 0, '#7f8990', '#b9c2c8')); N(14, (i) => L(c, -9 + (i * 7) % 18, -500 + i * 28, -7 + (i * 7) % 18, -480 + i * 28, al('#6a4220', 0.5), 2)); C(c, 0, -96, 5, '#3a4248'); });
  // kabus lembut
  N(3, (i) => { const x = fr(t + i / 3) * 2900 - 480; glow(c, x, 620 + i * 26, 420, '#e6ecee', 0.28 * sin(PI * fr(t + i / 3))); });
};
export const G0544TurfSpade = () => <Scene bg={BG} d={DRAW} fg={FG} />;
