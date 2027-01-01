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
let NS2; const DRAW = (c, t) => {
  c.fillStyle = LG(c, 0, 0, 0, H, '#0f3b44', '#0a2a33', '#06181f'); c.fillRect(0, 0, W, H); N(3, (i) => { const x = [420, 960, 1520][i]; c.fillStyle = RG(c, x, 90, 900, al('#7fe0d2', 0.24 + 0.04 * wave(t, 1, i * 0.33)), al('#3f9fa0', 0.1), al('#3f9fa0', 0)); c.fillRect(0, 0, W, H); });
  // tekstur kabus berulang (jubin)
  NS2 ??= (() => { const m = mk(640, 240, 1), r = mulberry32(9); for (let i = 0; i < 110; i++) { const x = r() * 640, y = 50 + r() * 140, s = 26 + r() * 66, a = 0.05 + r() * 0.1; [-640, 0, 640].forEach((o) => { m.fillStyle = RG(m, x + o, y, s, `rgba(226,250,246,${a})`, `rgba(200,240,236,${a * 0.5})`, 'rgba(200,240,236,0)'); m.fillRect(x + o - s, y - s, s * 2, s * 2); }); } return m.canvas; })();
  const fog = (y, h, v, a, sc) => { const w = W * sc, o = fr(v * t) * w; ga(c, a, () => { c.imageSmoothingQuality = 'high'; for (let x = -w + (v > 0 ? o : o - w * 0); x < W + w; x += w) c.drawImage(NS2, x - (v < 0 ? 0 : 0), y + 22 * wave(t, 1, y * 0.001), w + 1, h); }); };
  fog(260, 620, 1, 0.5, 1.5);
  // akar: 7 tumbuhan, lapisan belakang pudar
  const root = (x0, n, L0, k, w0, p, sd) => N(n, (i) => { const r = fr(sin((i + sd) * 12.9898) * 43758.5), r2 = fr(sin((i + sd) * 78.233) * 12543.1), ln = L0 * (0.55 + 0.45 * r), dx = (i - (n - 1) / 2) / n * 150, pp = N(15, (m) => { const u = m / 14; return [x0 + dx * (0.25 + 1.2 * sqrt(u)) + (20 * sin(u * 6 + r * 9) + (r2 - 0.5) * 60 * u) * u + (17 * wave(t, 1, p + i * 0.03 - u * 0.25) + 6 * wave(t, 2, r - u * 0.4)) * u, 96 + ln * u]; }); M(c, pp, null, al(k, 0.25), w0 * 2.6, true); M(c, pp.slice(0, 9), null, k, w0 * 1.35, true); M(c, pp, null, k, w0 * 0.8, true); if (w0 > 2) { c.beginPath(); pp.forEach(([x, y], m) => { if (m < 3) return; const s = (m + i) % 2 ? 1 : -1, l = 17 + 26 * fr(r * 7 + m * 0.37); c.moveTo(x, y); c.quadraticCurveTo(x + s * l * 0.5, y + l * 0.3, x + s * l, y + l * 0.95); c.moveTo(x, y + 9); c.quadraticCurveTo(x - s * l * 0.4, y + 9 + l * 0.3, x - s * l * 0.7, y + 9 + l * 0.8); }); pt(c, null, al(k, 0.7), w0 * 0.42); } });
  [140, 450, 790, 1130, 1470, 1800].forEach((x, j) => root(x, 11, 430, '#5f9a9c', 1.8, j * 0.17, j * 40 + 7)); fog(330, 640, -1, 0.62, 1.25);
  [290, 625, 960, 1295, 1630].forEach((x, j) => root(x, 17, 690 - abs(j - 2) * 46, '#f2faf4', 4, j * 0.2, j * 60 + 3));
  // titis berkilau di hujung akar + zarah kabus
  N(120, (i) => { const k = fr((1 + i % 2) * t + i * 0.618), x = fr(i * 0.377 + 0.05 * sin(TAU * t + i)) * W, y = lp(1090, 130, k), s = 1.3 + (i % 4) * 0.9; C(c, x + 26 * sin(k * 7 + i), y, s, al('#dffcf6', 0.85 * sin(PI * k))); }); N(16, (i) => { const k = fr(2 * t + i * 0.618), x = 250 + fr(i * 0.377) * 1430, y = lp(560 + fr(i * 0.7) * 190, 1120, pow(k, 2.2)), r = 5 * ss(0, 0.25, k); glow(c, x, y, r * 4.5, '#a9fff0', 0.5); E(c, x, y, r, r * (1.2 + k), '#eafffb'); });
  fog(600, 560, 1, 0.95, 1); fog(720, 480, -1, 1, 0.8); 
  // penutup atas + pasu + daun rendah
  R(c, -10, -10, W + 20, 92, LG(c, 0, 0, 0, 82, '#1d5660', '#123f49')); R(c, -10, 76, W + 20, 14, '#3f8f94'); [290, 625, 960, 1295, 1630].forEach((x, j) => { P(c, [[x - 66, 40], [x + 66, 40], [x + 47, 132], [x - 47, 132]], LG(c, x - 60, 0, x + 60, 0, '#e9f5f0', '#b5d2cd', '#7fa9a8')); N(4, (m) => R(c, x - 40 + m * 22, 62, 11, 54, '#123f49', 5)); R(c, x - 76, 28, 152, 20, '#f4fbf7', 9); N(7, (m) => leaf(c, x, 30, -PI / 2 + (m - 3) * 0.5 + 0.04 * wave(t, 1, m * 0.1 + j * 0.2), 92, 23, ['#6fc98a', '#4fae78', '#94dca0'][m % 3])); }); 
};
export const G0594FogponicRoots = () => <Scene d={DRAW} />;
