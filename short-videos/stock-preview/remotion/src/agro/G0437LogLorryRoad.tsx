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
const BG = (c) => { c.fillStyle = LG(c, 0, 0, 0, 760, '#f3e3b8', '#f8eccb', '#e8d9a8'); c.fillRect(0, 0, W, H); shadow(c, 'rgba(90,70,20,0.35)', 20, 0, 6, () => C(c, 1420, 270, 120, '#fff7e0')); };
const RIDGE = [[440, 70, '#a9bf9a', 2, 1, 0.55, 60], [560, 60, '#7fa17c', 3, 1, 0.75, 46], [680, 46, '#55805f', 4, 2, 1, 38]].map(([y, a, k, n, sp, s, cnt], j) => { const c = mk(W * 2 / 1, 760, 1.25), per = W * 2 / sp / 1; const f = (x) => 130 + a * sin((x / (W * 2)) * TAU * n + j * 2) + a * 0.45 * sin((x / (W * 2)) * TAU * n * 3 + j) ; const r = mulberry32(j + 3); const all = (k2, dy) => { N(cnt, (i) => { const x = ((i + 0.5) / cnt) * W * 2, h = (70 + r() * 90) * s, y = f(x) + 20 + dy; [0, -W * 2, W * 2].forEach((o) => { N(3, (m) => P(c, [[x + o, y - h + m * h * 0.2], [x + o - h * (0.15 + m * 0.07), y - h * 0.55 + m * h * 0.24], [x + o + h * (0.15 + m * 0.07), y - h * 0.55 + m * h * 0.24]], k2)); }); }); P(c, [[0, 800], ...N(121, (i) => [(i / 120) * W * 2, f((i / 120) * W * 2) + dy]), [W * 2, 800]], k2); }; ga(c, 0.3, () => all('#20301c', -6)); all(k, 0); c.restore; return {c: c.canvas, y: y - 130, sp}; });
const DRAW = (c, t) => {
  RIDGE.forEach((r, j) => { const x = -fr(t * r.sp * 0.5 * (j === 1 ? 2 : 1) / (j === 1 ? 1 : 1)) * W * 2; const sh2 = -fr(t) * W * 2 * (j === 0 ? 0 : 1); const off = j === 0 ? -((t * 1) % 1) * W * 2 : -fr(t * (j + 0)) * W * 2; c.drawImage(r.c, off, r.y, W * 2, 760); c.drawImage(r.c, off + W * 2, r.y, W * 2, 760); N(3, (i) => { const q = fr(i / 3 + t + j * 0.2), px = W + 400 - q * (W + 800); R(c, px - 330, r.y + 230 + i * 20, 660, 46, al('#fdf5dc', 0.3), 23); }); });
  const rd = (x) => 850 + 16 * sin(TAU * (x / W + 2 * t)) + 7 * sin(TAU * ((2 * x) / W + 4 * t)); const lay = (f, k, dy) => { const p = [[-10, H + 20], ...N(49, (i) => [i * 41 - 20, f(i * 41 - 20)]), [W + 20, H + 20]]; P(c, p.map(([x, y]) => [x, y - 6]), al('#20301c', 0.28)); P(c, p, k); }; lay(rd, '#c98f3c'); lay((x) => rd(x) + 62, '#a8722a'); N(13, (i) => { const x = W + 100 - fr(i / 13 + 4 * t) * (W + 200) ; L(c, x, rd(x) + 32, x + 74, rd(x + 74) + 32, '#f3d48c', 9); });
  // lori
  const tx = 760, y0 = rd(tx - 200), y1 = rd(tx + 330), a = atan2(y1 - y0, 530), bob = 3 * sin(TAU * 12 * t); at(c, tx, (y0 + y1) / 2 - 2, a, 1, () => { const sP = (f) => { c.save(); c.translate(7, 9); ga(c, 0.28, () => f('#20301c')); c.restore(); f(null); };
    at(c, 0, bob, 0, 1, () => { N(3, (m) => N(4 - m, (i) => { const y = -128 - m * 54, x = -400 + m * 8; sP((k) => { R(c, x, y - (i % 2) * 0 - 27 + 0, 640 - m * 20, 56, k ?? ['#8a5230', '#a1643a', '#74422a'][(m + i) % 3], 28); }); })); N(3, (m) => { const y = -128 - m * 54; N(4, (q) => L(c, -360 + q * 150, y - 10 + (q % 2) * 16, -270 + q * 150, y - 10 + (q % 2) * 16, al('#4d2b1a', 0.6), 4)); sP((k) => E(c, -398 + m * 8, y, 20, 28, k ?? '#f0cf94')); N(2, (q) => E(c, -398 + m * 8, y, 13 - q * 6, 19 - q * 9, null, '#b98a4c', 3)); }); [-330, -60, 200].forEach((x) => sP((k) => R(c, x, -300, 17, 210, k ?? '#2f3d36', 4))); sP((k) => R(c, -420, -98, 860, 34, k ?? '#2f3d36', 6));
      sP((k) => P(c, [[270, -92], [270, -300], [286, -320], [420, -320], [470, -214], [560, -196], [572, -180], [572, -92]], k ?? '#e0a32e')); P(c, [[318, -296], [410, -296], [450, -214], [318, -214]], '#fdf3d6'); P(c, [[330, -296], [360, -296], [330, -230], [318, -230], [318, -270]], al('#fff', 0.8)); R(c, 292, -190, 26, 8, '#8a5f14', 4); L(c, 300, -204, 300, -98, '#b98320', 4); R(c, 548, -150, 30, 26, '#fff0b8', 8); R(c, 540, -108, 46, 26, '#2f3d36', 6); sP((k) => R(c, 246, -400, 17, 250, k ?? '#55655c', 8)); P(c, [[573, -140], [900, -190], [900, -60]], LG(c, 573, 0, 900, 0, al('#fff3b8', 0.5), al('#fff3b8', 0))); });
    [-340, -236, 96, 196, 480].forEach((x) => { sP((k) => C(c, x, -46, 50, k ?? '#26302b')); C(c, x, -46, 25, '#e9dcb4'); N(5, (i) => { const q = TAU * (8 * t) + i * 1.257; C(c, x + cos(q) * 15, -46 + sin(q) * 15, 4, '#26302b'); }); C(c, x, -46, 6, '#26302b'); });
    N(6, (i) => { const k = fr(3 * t + i / 6), s = 16 + 46 * k; ga(c, 0.75 * sin(PI * k), () => C(c, 240 - k * 260, -410 - k * 90 + 14 * sin(i * 3), s, '#fbf4dd')); }); N(8, (i) => { const k = fr(5 * t + i / 8); ga(c, 0.6 * (1 - k), () => C(c, -380 - k * 240, -14 - 40 * k * ((i % 3) * 0.5 + 0.4), 9 + 22 * k, '#ecd09a')); }); });
  const fg = (i, x) => { const s = 1.25 + (i % 3) * 0.3; c.save(); c.translate(8, 8); ga(c, 0.3, () => N(3, (m) => P(c, [[x, 1010 - 330 * s + m * 66 * s], [x - (50 + m * 24) * s, 1010 - 180 * s + m * 76 * s], [x + (50 + m * 24) * s, 1010 - 180 * s + m * 76 * s]], '#101c12'))); c.restore(); N(3, (m) => P(c, [[x, 1010 - 330 * s + m * 66 * s], [x - (50 + m * 24) * s, 1010 - 180 * s + m * 76 * s], [x + (50 + m * 24) * s, 1010 - 180 * s + m * 76 * s]], ['#2c5540', '#254a37', '#1f402f'][m])); }; lay((x) => 1000 + 12 * sin(TAU * ((3 * x) / W + 6 * t)), '#1f402f'); N(4, (i) => fg(i, W + 300 - fr(i / 4 + 2 * t + (i % 2) * 0.06) * (W + 600)));
};
export const G0437LogLorryRoad = () => <Scene bg={BG} d={DRAW} />;
