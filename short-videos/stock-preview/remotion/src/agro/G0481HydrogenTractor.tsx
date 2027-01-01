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
const KB = '#8fe6ff';
const BG = (c) => { c.fillStyle = RG(c, 1000, 560, 1300, '#123a5c', '#0a2038', '#050f1c'); c.fillRect(0, 0, W, H); for (let i = 0; i < 30; i++) { const y = 850 + i * i * 0.6; L(c, 0, y, W, y, al(KB, 0.1 - i * 0.002), 1.5); } for (let i = -20; i < 21; i++) L(c, 1000 + i * 40, 850, 1000 + i * 190, H, al(KB, 0.09), 1.5); E(c, 1000, 868, 760, 50, al('#7fd8ff', 0.1)); };
const gl = (c, f, a = 1) => { f(al(KB, 0.12 * a), 15); f(al('#d5f6ff', 0.95 * a), 3.5); };
const DRAW = (c, t) => {
  const b = 2 * wave(t, 6); c.save(); c.translate(0, b);
  const body = [[760, 560], [800, 500], [1010, 470], [1040, 470], [1060, 300], [1080, 280], [1330, 280], [1356, 300], [1400, 520], [1440, 640], [1400, 720], [820, 720], [750, 690]]; P(c, body, LG(c, 760, 300, 1400, 720, al('#bff2ff', 0.18), al('#5fb8e0', 0.08))); gl(c, (k, w) => P(c, body, null, k, w)); gl(c, (k, w) => P(c, [[1082, 310], [1316, 310], [1352, 508], [1070, 508]], null, k, w), 0.6); gl(c, (k, w) => R(c, 1040, 262, 340, 20, null, 8, k, w), 0.8); [[790, 540, 980, 512], [786, 580, 1000, 560]].forEach((l) => L(c, ...l, al(KB, 0.35), 3)); [0, 1, 2, 3].forEach((i) => L(c, 790 + i * 20, 600, 790 + i * 20, 660, al(KB, 0.5), 5));
  // tangki H2
  [[1100, 340], [1100, 414]].forEach(([x, y], j) => { R(c, x, y, 220, 58, LG(c, 0, y, 0, y + 58, al('#eaffff', 0.55), al('#5fc8f0', 0.25), al('#2f7fb0', 0.45)), 29, '#d5f6ff', 3.5); N(14, (i) => { const k = fr(t * (i % 2 ? 1 : -1) + i / 14); C(c, x + 20 + k * 180, y + 29 + 15 * sin(k * 12 + i), 4, al('#ffffff', 0.9 * sin(PI * k))); C(c, x + 27 + k * 180, y + 31 + 15 * sin(k * 12 + i), 3, al('#ffffff', 0.7 * sin(PI * k))); }); });
  // sel bahan api
  R(c, 850, 560, 190, 116, al('#2fd6b0', 0.16), 12, '#7dffe0', 4); N(11, (i) => { const g = 0.3 + 0.7 * pow(0.5 + 0.5 * sin(TAU * (2 * t - i / 11)), 2); R(c, 862 + i * 15.6, 574, 9, 88, al('#7dffe0', g), 3); }); glow(c, 945, 618, 190, '#4fffd0', 0.28 + 0.1 * wave(t, 2)); R(c, 1100, 590, 130, 84, al('#ffd25e', 0.15), 12, '#ffe08a', 4); N(4, (i) => R(c, 1114 + i * 28, 606, 18, 52, al('#ffd25e', 0.35 + 0.6 * (fr(2 * t) * 4 > i ? 1 : 0.2)), 4));
  // aliran
  const flow = (p, k, n, sp) => { M(c, p, null, al(k, 0.22), 15, true); M(c, p, null, al(k, 0.6), 3, true); N(n, (i) => { const u = fr(i / n + sp * t) * (p.length - 1), j = floor(u), f = u - j, a = p[j], d = p[j + 1] ?? a; const x = lp(a[0], d[0], f), y = lp(a[1], d[1], f); glow(c, x, y, 24, k, 0.9); C(c, x, y, 5, '#fff'); }); };
  flow([[1100, 369], [1030, 400], [1010, 500], [1000, 560]], '#8fe6ff', 6, 2); flow([[1100, 443], [1050, 470], [1020, 530], [1005, 560]], '#8fe6ff', 6, 2); flow([[1040, 620], [1060, 620], [1080, 628], [1100, 632]], '#7dffe0', 3, 3); flow([[1230, 632], [1270, 640], [1300, 660], [1330, 690]], '#ffd25e', 4, 3); flow([[1165, 674], [1120, 715], [960, 720], [850, 742], [810, 760]], '#ffd25e', 9, 2); 
  // wap air
  N(18, (i) => { const k = fr(2 * t + i / 18); C(c, 846 - k * 190 + 14 * sin(i * 4), 690 - 20 * k - 170 * k * k + 20 * sin(i * 7) * k, 9 + 34 * k, al('#dff8ff', 0.26 * sin(PI * k))); }); gl(c, (k, w) => L(c, 850, 680, 822, 700, k, w), 0.8); c.restore();
  // roda
  [[1330, 690, 180, 1], [800, 752, 118, 1.526]].forEach(([x, y, r, sp]) => { const a = -TAU * 2 * t; C(c, x, y, r, al('#0a2038', 0.6)); gl(c, (k, w) => C(c, x, y, r, null, k, w)); gl(c, (k, w) => C(c, x, y, r * 0.62, null, k, w), 0.8); N(r > 150 ? 20 : 15, (i) => at(c, x, y, a + (i / (r > 150 ? 20 : 15)) * TAU, 1, () => P(c, [[r * 0.84, -7], [r + 9, -2], [r + 9, 8], [r * 0.84, 5]], al(KB, 0.35), al('#d5f6ff', 0.8), 2))); N(8, (i) => at(c, x, y, a + i * 0.785, 1, () => L(c, r * 0.26, 0, r * 0.6, 0, al('#d5f6ff', 0.7), 5))); C(c, x, y, r * 0.24, al('#ffd25e', 0.3), '#ffe08a', 4); glow(c, x, y, r * 0.6, '#ffd25e', 0.4 + 0.15 * wave(t, 4)); N(3, (i) => { c.beginPath(); c.arc(x, y, r * (0.34 + i * 0.08), a * 1 + i, a * 1 + i + 1.6); pt(c, null, al('#ffe08a', 0.8), 4); }); });
  const sx = 620 + fr(t) * 1100; clip(c, (q) => q.rect(700, 240, 860, 650), () => { c.fillStyle = LG(c, sx - 90, 0, sx + 90, 0, al('#dff8ff', 0), al('#dff8ff', 0.22 * sin(PI * t)), al('#dff8ff', 0)); c.fillRect(sx - 90, 240, 180, 650); });
};
export const G0481HydrogenTractor = () => <Scene bg={BG} d={DRAW} />;
