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
const BK = '#15201a', GR = '#4c9a4a', CR = '#f2e9cf';
const BG = (c) => { c.fillStyle = CR; c.fillRect(0, 0, W, H); C(c, 480, 260, 130, GR); for (let i = 0; i < 9; i++) L(c, 340, 190 + i * 22, 620, 190 + i * 22, CR, 3 + i); const r = mulberry32(3); N(46, () => { const x = 60 + r() * 900, y = 60 + r() * 330; L(c, x, y, x + 50 + r() * 130, y, al(BK, 0.8), 2 + r() * 3); }); P(c, [[0, 640], [200, 560], [420, 620], [700, 540], [1000, 620], [1300, 560], [W, 630], [W, 700], [0, 700]], BK); N(60, (i) => { const x = i * 33, y = 640 - 40 * abs(sin(x / 190)); L(c, x, y + 30, x + 16, y + 52, CR, 3); }); };
const cane = (c, x, h, s, sw) => { const y = 930; for (let i = 0; i < 9; i++) { const y0 = y - (h * i) / 9, y1 = y - (h * (i + 1)) / 9, d = sw * pow(i / 9, 2), d2 = sw * pow((i + 1) / 9, 2); P(c, [[x + d - 9 * s, y0], [x + d + 9 * s, y0], [x + d2 + 9 * s, y1 + 3], [x + d2 - 9 * s, y1 + 3]], i % 2 ? GR : '#3a7f3e', BK, 3); L(c, x + d - 3, y0 - 6, x + d2 - 3, y1 + 9, CR, 2.5); } N(7, (i) => { const a = -PI / 2 + (i - 3) * 0.5 + sw * 0.004; leaf(c, x + sw, y - h, a, 190 * s, 15, BK, CR, (cos(a) > 0 ? 1 : -1) * 76); leaf(c, x + sw * 0.5, y - h * 0.72, a * 0.9 - 0.2, 120 * s, 10, GR, BK, (cos(a) > 0 ? 1 : -1) * 50); }); };
const DRAW = (c, t) => {
  c.fillStyle = BK; c.fillRect(0, 930, W, 160); N(60, (i) => { const x = fr(i / 60 + t * 0 - t) * 2100 - 90, y = 952 + (i * 37) % 110; L(c, x, y, x + 40 + (i % 5) * 14, y, i % 3 ? CR : GR, 4); });
  // tebu di hadapan jentera (kiri, bergerak ke kanan menuju mulut): mesin mara ke kiri
  N(20, (i) => { const x = fr(i / 20 + t) * 1400 - 700; if (x < 650) cane(c, x, 430 + (i * 47) % 90, 1, 12 * wave(t, 2, i * 0.13)); });
  const b = 3 * wave(t, 8); at(c, 0, b, 0, 1, () => {
    // badan
    P(c, [[760, 880], [760, 600], [820, 480], [1000, 480], [1000, 560], [1310, 560], [1340, 880]], CR, BK, 13); P(c, [[830, 500], [980, 500], [980, 620], [790, 620]], GR, BK, 9); for (let i = 0; i < 5; i++) L(c, 816 + i * 32, 612, 858 + i * 28, 508, CR, 5); R(c, 810, 446, 210, 34, BK, 8); N(12, (i) => L(c, 790 + i * 42, 680, 790 + i * 42, 720, BK, 9)); N(7, (i) => L(c, 1030 + i * 42, 590, 1030 + i * 42, 650, GR, 15)); L(c, 770, 760, 1330, 760, BK, 8);
    // corong hadapan + gulungan
    [[700, 0], [610, 1]].forEach(([x, q]) => { P(c, [[x + 60, 880], [x - 90 + q * 20, 925], [x + 20, 640 - q * 30], [x + 56, 640 - q * 30]], q ? GR : CR, BK, 10); N(5, (i) => { const u = fr(i / 5 - t * 4), y = lp(910, 660 - q * 30, u), xx = lp(x - 50, x + 36, u); L(c, xx - 22, y + 12, xx + 26, y - 14, BK, 11); }); }); R(c, 680, 530, 110, 20, BK, 8); C(c, 690, 540, 40, CR, BK, 9); N(6, (i) => at(c, 690, 540, -TAU * 4 * t + i * 1.047, 1, () => P(c, [[34, -8], [60, 0], [34, 8]], BK)));
    // pengekstrak (kipas)
    P(c, [[1180, 560], [1190, 440], [1330, 430], [1350, 560]], BK); E(c, 1262, 424, 84, 26, CR, BK, 11); N(5, (i) => { const a = TAU * 5 * t + i * 1.257; L(c, 1262, 424, 1262 + cos(a) * 72, 424 + sin(a) * 20, BK, 12); }); N(26, (i) => { const k = fr(3 * t + i * 0.618), an = -1.2 - fr(i * 0.377) * 0.9; at(c, 1262 + cos(an) * 260 * k - 40 * k, 410 + sin(an) * 240 * k + 90 * k * k, i + k * 8, 1, () => leaf(c, -18, 0, 0, 40, 8, i % 2 ? GR : BK)); });
    // elevator
    P(c, [[1300, 800], [1350, 830], [1600, 420], [1560, 380]], CR, BK, 11); N(8, (i) => { const u = fr(i / 8 + t * 4), x = lp(1326, 1580, u), y = lp(812, 400, u); at(c, x, y, -1.02, 1, () => { L(c, 0, -28, 0, 28, BK, 8); R(c, 6, -20, 34, 14, GR, 5, BK, 4); R(c, 2, 4, 34, 14, GR, 5, BK, 4); }); });
    P(c, [[1556, 384], [1606, 424], [1650, 400], [1610, 350]], BK);
    [[870, 92], [1210, 92]].forEach(([x, r]) => { C(c, x, 940 - r - b, r, BK); N(14, (i) => at(c, x, 940 - r - b, -TAU * 2 * t + (i / 14) * TAU, 1, () => L(c, r - 16, -4, r - 2, 6, CR, 6))); C(c, x, 940 - r - b, r * 0.55, CR); C(c, x, 940 - r - b, r * 0.32, GR, BK, 7); N(5, (i) => C(c, x + cos(-TAU * 2 * t + i * 1.257) * r * 0.43, 940 - r - b + sin(-TAU * 2 * t + i * 1.257) * r * 0.43, 5, BK)); }); });
  // ketulan tebu
  N(46, (i) => { const k = fr(4 * t + i * 0.618), x = 1610 + 120 * k + (fr(i * 0.377) - 0.5) * 50 * k, y = 385 - 60 * k + 260 * k * k + (fr(i * 0.91) - 0.5) * 30; at(c, x, y, i + k * 7, 1, () => { R(c, -24, -9, 48, 18, GR, 5, BK, 4); L(c, -14, -3, 12, -3, CR, 3.5); E(c, 24, 0, 5, 9, CR, BK, 3); }); });
  // treler
  N(16, (i) => at(c, 1540 + i * 27, 592 - 42 * sin(PI * i / 15) + (i % 3) * 12, i * 1.3, 1, () => R(c, -28, -10, 56, 20, GR, 5, BK, 4))); P(c, [[1480, 590], [2000, 590], [2000, 850], [1540, 850]], CR, BK, 13); N(9, (i) => P(c, [[1530 + i * 54, 612], [1560 + i * 54, 612], [1582 + i * 52, 830], [1552 + i * 52, 830]], i % 2 ? BK : GR)); [1640, 1830].forEach((x) => { C(c, x, 872, 68, BK); C(c, x, 872, 34, CR); C(c, x, 872, 14, BK); });
};
const FG = (c) => grain(c, 0.3);
export const G0467CaneBilletHarvester = () => <Scene bg={BG} d={DRAW} fg={FG} />;
