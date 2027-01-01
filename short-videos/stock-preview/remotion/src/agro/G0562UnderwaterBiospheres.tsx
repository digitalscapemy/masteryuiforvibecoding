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
const BG = (c) => { c.fillStyle = LG(c, 0, 0, 0, H, '#7fe3e6', '#2fb3c9', '#127a9f', '#0b4a72'); c.fillRect(0, 0, W, H); const r = mulberry32(3); M(c, [[-60, 860], [250, 790], [600, 850], [980, 800], [1400, 860], [1980, 790], [1980, 1140], [-60, 1140]], '#1a7f98'); M(c, [[-60, 930], [300, 890], [800, 940], [1300, 890], [1980, 930], [1980, 1140], [-60, 1140]], LG(c, 0, 880, 0, H, '#c9c790', '#7fa08a')); N(500, () => { const x = r() * W, y = 950 + r() * 130; E(c, x, y, 2 + r() * 5, 1 + r() * 2, al(r() > 0.5 ? '#f2eebc' : '#5f8a80', 0.5)); }); };
const DOM = [[520, 905, 245, 0], [1180, 930, 310, 0.3], [1690, 880, 185, 0.6], [150, 850, 130, 0.8]];
const DRAW = (c, t) => {
  c.save(); c.globalCompositeOperation = 'screen'; N(9, (i) => { const x = 60 + i * 220 + 50 * wave(t, 1, i * 0.23), w = 40 + (i % 3) * 26, a = 0.2 + 0.1 * wave(t, 2, i * 0.37); P(c, [[x - w, -20], [x + w, -20], [x + w * 3 - 260, 960], [x - w * 3 - 260, 960]], LG(c, 0, 0, 0, 940, al('#e9ffe9', a), al('#9ff0e9', 0))); }); c.restore();
  // ikan jauh
  const fish = (x, y, s, d, k, p) => at(c, x, y, 0.07 * wave(t, 3, p), [s * d, s], () => { const w = 9 * sin(TAU * (12 * t + p)); M(c, [[-34, 0], [-62, -20 + w], [-54, w * 0.5], [-62, 20 + w]], sh(k, -0.15)); M(c, [[42, 0], [18, -19], [-16, -16], [-42, 0], [-16, 15], [18, 17]], LG(c, 0, -20, 0, 20, sh(k, 0.35), k, sh(k, 0.55))); M(c, [[6, -16], [-6, -30], [-20, -14]], sh(k, -0.1)); M(c, [[10, 4], [-4, 14 + w * 0.5], [-8, 4]], sh(k, -0.2)); C(c, 26, -4, 4.5, '#12303f'); C(c, 27, -5, 1.6, '#fff'); });
  N(22, (i) => { const q = fr(t + i * 0.021 + 0.1), x = lp(-160, 2080, q), y = 300 + 46 * sin(q * 9) + (i * 37) % 130 - 40; fish(x, y, 0.42 + (i % 3) * 0.07, 1, '#3f9fc0', i * 0.17); });
  // rumpai
  N(15, (i) => { const x = [40, 90, 290, 800, 860, 910, 1470, 1510, 1860, 1890, 760, 320, 1540, 700, 1430][i], h = 130 + (i * 47) % 190, y = 950 + (i * 13) % 40; N(2, (m) => { const p = N(9, (q) => [x + m * 20 + (26 * wave(t, 1, i * 0.13 - q * 0.07) + 9 * wave(t, 2, i * 0.3 - q * 0.1)) * pow(q / 8, 1.3), y - h * (1 - m * 0.25) * q / 8]); M(c, [...p.map(([a, b], q) => [a - 10 * sin(PI * min(1, q / 8 + 0.12)), b]), ...p.map(([a, b], q) => [a + 10 * sin(PI * min(1, q / 8 + 0.12)), b]).reverse()], [['#1f8a6a', '#2fa57a'], ['#a8446a', '#c95f80'], ['#3f9a55', '#57b56a']][i % 3][m]); }); });
  // kubah
  DOM.forEach(([x, y, r, ph], n) => { const sw = 0.012 * wave(t, 1, ph), up = 4 * wave(t, 1, ph + 0.2); at(c, x, y + up, sw, 1, () => {
    E(c, 20, 16 - up, r * 1.14, r * 0.17, al('#0b3a4a', 0.35)); const dome = (p, q = 1) => { p.moveTo(-r * q, 0); p.bezierCurveTo(-r * 1.06 * q, -r * 1.28 * q, r * 1.06 * q, -r * 1.28 * q, r * q, 0); p.ellipse(0, 0, r * q, r * 0.15 * q, 0, 0, PI); };
    c.beginPath(); dome(c); pt(c, LG(c, -r, -r, r, 0, al('#eafff2', 0.5), al('#b9f5dc', 0.34), al('#8fe6d0', 0.4))); glow(c, 0, -r * 0.55, r * 0.9, '#fff9c9', 0.5 + 0.08 * wave(t, 2, ph));
    // rak bulat + basil
    N(3, (lv) => { const y0 = -r * (0.08 + lv * 0.25), rr = r * (0.84 - lv * 0.17); E(c, 0, y0 + 5, rr, rr * 0.13, '#4f8f80'); E(c, 0, y0, rr, rr * 0.13, '#eef7f0'); const np = [11, 9, 6][lv]; N(np, (i) => { const a = PI * (i + 0.5) / np, px = -cos(a) * rr * 0.88, py = y0 + sin(a) * rr * 0.09, s = r / 300 * (0.95 + 0.06 * wave(t, 2, i * 0.13 + lv * 0.2)); at(c, px, py, 0.05 * wave(t, 1, i * 0.1), s, () => { L(c, 0, 0, 0, -42, '#3f8a4a', 5); N(3, (m) => [-1, 1].forEach((d) => leaf(c, 0, -10 - m * 15, d > 0 ? -0.3 - m * 0.16 : PI + 0.3 + m * 0.16, 36 - m * 6, 13 - m * 2, ['#4fb25a', '#6acb6a', '#8fe07f'][m], '#d9f7c0', -3))); leaf(c, 0, -42, -PI / 2, 22, 9, '#a9ee8f'); }); }); });
    L(c, 0, -r * 0.02, 0, -r * 0.92, al('#eef7f0', 0.8), 6);
    // rangka kaca + kilau
    N(4, (i) => { const u = (i - 1.5) / 1.5 * 0.72; c.beginPath(); c.moveTo(r * u, r * 0.13 * sqrt(1 - u * u)); c.bezierCurveTo(r * u * 1.06, -r * 0.84, r * u * 0.4, -r * 0.95, 0, -r * 0.96); pt(c, null, al('#ffffff', 0.55), 4); }); [0.34, 0.66].forEach((v) => { const w = r * (v < 0.5 ? 0.975 : 0.79); c.beginPath(); c.ellipse(0, -r * v, w, w * 0.11, 0, 0, PI); pt(c, null, al('#ffffff', 0.5), 4); }); c.beginPath(); dome(c); pt(c, null, '#f2fffb', 6); M(c, [[-r * 0.83, -r * 0.3], [-r * 0.77, -r * 0.55], [-r * 0.58, -r * 0.77]], null, al('#fff', 0.9), r * 0.045, true); c.beginPath(); c.ellipse(0, 4, r * 1.02, r * 0.16, 0, 0, PI); pt(c, null, '#e9a83f', r * 0.06); N(9, (i) => { const a = PI * (i + 0.5) / 9; C(c, -cos(a) * r * 1.02, 4 + sin(a) * r * 0.16, r * 0.016, '#7a4f1a'); });
    L(c, 0, -r * 0.96, 0, -r * 1.06, '#e9a83f', r * 0.05); });
    // buih dari injap atas
    N(13, (i) => { const k = fr(2 * t + i * 0.618 + ph), bx = x + (14 + 30 * k) * sin(k * 9 + i), by = y - r * 1.07 - k * (y - r + 40), s = (4 + (i % 4) * 3.4) * (0.6 + k * 0.6) * (r / 260); C(c, bx, by, s, al('#eafffb', 0.3), al('#ffffff', 0.85 * ss(0, 0.06, k)), 2.4); C(c, bx - s * 0.35, by - s * 0.35, s * 0.25, '#fff'); });
  });
  // ikan dekat
  [[0.0, 430, 1.25, '#f2913a', 1], [0.34, 640, 0.95, '#f2c43a', -1], [0.66, 250, 1.05, '#e8604a', -1], [0.5, 760, 0.85, '#f2913a', 1]].forEach(([p, y, s, k, d], i) => { const q = fr(t + p), x = d > 0 ? lp(-140, 2060, q) : lp(2060, -140, q); fish(x, y + 26 * sin(q * 12), s, d, k, i * 0.3); N(3, (m) => { const kk = fr(3 * t + m / 3 + i * 0.2); C(c, x + d * 60 * s, y - 20 - 90 * kk, 3 + 3 * kk, null, al('#fff', 0.7 * sin(PI * kk)), 2); }); });
  // kaustik dasar
  c.save(); c.globalCompositeOperation = 'screen'; N(14, (i) => M(c, N(10, (m) => [i * 150 - 60 + m * 30 + 20 * sin(m + i * 2 + TAU * t), 965 + (i * 29) % 90 + 10 * sin(m * 1.3 + i - TAU * 2 * t)]), null, al('#f4ffd0', 0.28), 4, true)); c.restore();
};
export const G0562UnderwaterBiospheres = () => <Scene bg={BG} d={DRAW} />;
