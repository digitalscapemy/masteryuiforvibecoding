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
const KO = ['#ff8fa6', '#ffc76b', '#7fd6c0', '#8fb8ff', '#c79bf0'];
const clay = (c, k, f) => { f(k); };
const BG = (c) => { c.fillStyle = LG(c, 0, 0, 0, H, '#fbe7e2', '#fdf3ea', '#f3d9cf'); c.fillRect(0, 0, W, H); c.fillStyle = LG(c, 0, 900, 0, H, '#e9bfae', '#d79f8c'); c.fillRect(0, 900, W, 180); N(9, (i) => { R(c, 60 + i * 215, 60 + (i % 2) * 20, 150, 8, al('#e8c4b6', 0.5), 4); }); R(c, -20, 262, W + 40, 30, LG(c, 0, 262, 0, 292, '#a7b4c8', '#6f7f99'), 15); R(c, -20, 268, W + 40, 6, al('#fff', 0.5), 3); };
const SP = 240;
const DRAW = (c, t) => {
  const vats = N(5, (i) => 180 + i * 390);
  const depth = (x) => { let d = 0; vats.forEach((v) => { d = max(d, pow(max(0, cos(cl((x - v) / 165, -1, 1) * PI / 2)), 1.2)); }); return d; };
  // vat belakang
  vats.forEach((v, i) => { E(c, v, 740, 152, 40, sh(KO[i], -0.35)); });
  const items = N(11, (i) => -SP + (i - 1 + t * 2) * SP).map((x) => ({x}));
  N(11, (i) => (i - 1.5) * SP + t * 2 * SP).forEach((x) => { const d = depth(x), y = 330 + d * 255, vi = vats.findIndex((v) => x < v + 165), last = vats.reduce((a, v, i) => (x > v - 20 ? i : a), -1), ck = last < 0 ? '#f4f0ea' : KO[last];
    R(c, x - 9, 280, 18, y - 270, LG(c, x - 9, 0, x + 9, 0, '#eef2f8', '#93a1b8'), 8); C(c, x, 278, 24, '#5f6f8a'); C(c, x - 6, 271, 8, '#a9b7cf');
    at(c, x, y, 0, 1, () => { const body = (k, s) => { M(c, [[-22 * s, 0], [-24 * s, 40], [-74 * s, 105], [-78 * s, 185], [-34 * s, 245], [34 * s, 245], [78 * s, 185], [74 * s, 105], [24 * s, 40], [22 * s, 0]], k); }; body(sh('#efe9e2', -0.12), 1); body('#f8f4ef', 0.94); const g = c.createRadialGradient(-30, 110, 10, 0, 150, 130); g.addColorStop(0, sh(ck, 0.55)); g.addColorStop(0.5, ck); g.addColorStop(1, sh(ck, -0.3)); if (last >= 0) { clip(c, (q) => q.rect(-120, 52, 240, 260), () => body(g, 1.05)); E(c, 0, 54, 30, 8, sh(ck, -0.15)); } E(c, -36, 110, 15, 30, al('#ffffff', 0.6), null, 0, 0.4);
      if (last >= 0 && d < 0.5) N(2, (j) => { const k = fr(t * 4 + j * 0.5 + x / 900); E(c, (j - 0.5) * 22, 250 + k * k * 150, 7 * (1 - k * 0.3), 11 * (1 - k * 0.3), al(ck, 1 - k)); }); }); });
  vats.forEach((v, i) => { const k = KO[i], near = pow(max(0, 1 - min(...N(11, (q) => abs((q - 1.5) * SP + t * 2 * SP - v))) / 130), 1), lv = 738 - 12 * near; M(c, [[v - 168, 738], [v - 150, 925], [v, 948], [v + 150, 925], [v + 168, 738], [v, 782]], LG(c, v - 168, 0, v + 168, 0, sh(k, 0.35), k, sh(k, -0.3)));
    c.beginPath(); c.ellipse(v, 738, 168, 44, 0, 0, PI); c.ellipse(v, lv, 150, 36, 0, PI, 0, true); c.closePath(); pt(c, sh(k, 0.3)); c.beginPath(); c.ellipse(v, lv + 4, 148, 36, 0, 0.08, PI - 0.08); pt(c, null, sh(k, 0.62), 7); E(c, v - 96, 850, 15, 46, al('#fff', 0.45), null, 0, 0.1); N(3, (q) => C(c, v - 30 + q * 42, 868, 11, sh(k, -0.22))); E(c, v + 10, 965, 170, 16, al('#9c5f4c', 0.3)); });
};
export const G0414BalloonFormers = () => <Scene bg={BG} d={DRAW} />;
