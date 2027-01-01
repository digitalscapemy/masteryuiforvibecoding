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
const GY = 800, HM = (x) => 58 * sin(x / 150) + 34 * sin(x / 67 + 1) + 22 * sin(x / 340);
const BG = (c) => { c.fillStyle = LG(c, 0, 0, 0, GY, '#fdf6e6', '#f7e3bd'); c.fillRect(0, 0, W, H); N(20, (i) => R(c, 60 + (i * 397) % 1800, 70 + (i * 83) % 330, 120 + (i * 31) % 120, 10, al('#e9cf9c', 0.5), 5)); P(c, [[0, 640], [240, 560], [520, 630], [820, 540], [1180, 640], [1500, 570], [W, 630], [W, 820], [0, 820]], '#eccf98'); P(c, [[0, 720], ...N(40, (i) => [i * 50, 700 + 12 * sin(i * 0.5)]), [W, 840], [0, 840]], '#b9c27a'); N(34, (i) => { const x = i * 58, h = 40 + (i * 29) % 34; R(c, x - 3, 704 - h * 0.4, 6, h * 0.5, '#7a5a36'); C(c, x, 700 - h * 0.6, h * 0.42, i % 2 ? '#8fa35a' : '#a3b56a'); }); };
const DRAW = (c, t) => {
  const MX = 1080, sp = W * 1.0, off = t * sp, PER = W; // tanah bergerak ke kiri; rupa bumi berkala
  const bump = (x) => { const u = (x + off) / PER * TAU; return 44 * sin(u * 2) + 26 * sin(u * 5 + 1) + 16 * sin(u * 9 + 2); };
  const top = (x) => x < MX - 130 ? GY : x < MX - 40 ? GY - 46 * ss(MX - 130, MX - 70, x) : GY - bump(x) * ss(MX - 10, MX + 90, x) * 1 - 0; const p = N(97, (i) => [i * 20, top(i * 20)]); P(c, [[0, H], ...p, [W, H]], '#c98f4a'); P(c, [[0, H], ...p.map(([x, y]) => [x, y + 46]), [W, H]], '#a86f34'); P(c, [[0, H], ...p.map(([x]) => [x, GY + 150 + 8 * sin((x + off) / PER * TAU * 3)]), [W, H]], '#845327'); P(c, p, null, '#e6b671', 9, true);
  N(70, (i) => { const x = fr(i * 0.618 - t) * (W + 60) - 30, y = GY + 70 + fr(i * 0.377) * 190; E(c, x, y, 8 + (i % 4) * 5, 6 + (i % 3) * 2, al(i % 2 ? '#e6b671' : '#5f3a1a', 0.5)); }); c.setLineDash([16, 14]); L(c, MX, GY, W, GY, '#d9402f', 4); c.setLineDash([]);
  // anak panah isi/potong
  N(7, (i) => { const x = W + 100 - fr(i / 7 + t) * (W + 200); if (x < MX + 220) return; const b = bump(x); if (abs(b) < 20) return; const s = b > 0 ? 1 : -1, y = GY - b * 0.5; P(c, [[x - 15, y - s * 14], [x, y + s * 9], [x + 15, y - s * 14]], null, b > 0 ? '#d9402f' : '#3f7fa8', 7, true); });
  // pengikis
  const bl = 8 * sin(TAU * 4 * t) * 0.4; N(18, (i) => { const k = fr(4 * t + i / 18), e = i * 2.4; C(c, MX - 72 + cos(e + k * 6) * 30, GY - 52 + sin(e + k * 6) * 22, 11 + (i % 3) * 5, i % 2 ? '#c98f4a' : '#b57a38'); }); P(c, [[MX - 30, GY - 128], [MX + 8, GY - 128], [MX - 6, GY - 40], [MX - 34, GY + 4], [MX - 46, GY + 4], [MX - 20, GY - 46]], '#d9402f'); R(c, MX - 20, GY - 150, 190, 24, '#a82e20', 8); L(c, MX + 160, GY - 138, MX + 330, GY - 84, '#a82e20', 18); C(c, MX - 150, GY - 42, 42, '#33302c'); C(c, MX - 150, GY - 42, 18, '#f7e3bd'); L(c, MX - 150, GY - 42, MX - 10, GY - 120, '#a82e20', 14); R(c, MX - 9, GY - 420, 14, 290, '#5a5650', 5); R(c, MX - 27, GY - 462, 50, 56, '#33302c', 10); const TXX = 260, TY = GY - 434, sw = TAU * 6 * t, hit = pow(max(0, cos(sw)), 12); R(c, MX - 19, GY - 442, 34, 16, mix('#7a1f16', '#ff6a55', hit), 5); glow(c, MX - 2, GY - 434, 80, '#ff5a45', hit * 0.8);
  // traktor
  const X = MX + 480, ty = GY - 6 - 0.0 * bump(X) ; at(c, X, GY - bump(X) * 0.45, atan2(-(bump(X + 90) - bump(X - 90)) * 0.45, 180), 1, () => { P(c, [[-110, -110], [-100, -300], [30, -300], [56, -170], [230, -156], [246, -70], [-110, -60]], '#3f7f6a'); P(c, [[-84, -180], [-78, -280], [18, -280], [38, -180]], '#dff0e8'); R(c, -120, -318, 166, 22, '#2b5a4b', 8); R(c, 168, -236, 14, 84, '#33302c', 5); [0, 1, 2].forEach((i) => R(c, 120, -140 + i * 22, 90, 9, '#2b5a4b', 4)); [[-60, 88], [186, 58]].forEach(([x, r]) => { C(c, x, -r + 4, r, '#33302c'); N(12, (i) => at(c, x, -r + 4, TAU * 3 * t + i * TAU / 12, 1, () => R(c, r - 6, -6, 14, 12, '#33302c', 3))); C(c, x, -r + 4, r * 0.55, '#f2c04a'); N(5, (i) => C(c, x + cos(TAU * 3 * t + i * 1.257) * r * 0.35, -r + 4 + sin(TAU * 3 * t + i * 1.257) * r * 0.35, r * 0.07, '#33302c')); }); });
  // tripod laser (pegun dalam bingkai)
  [-62, 0, 62].forEach((d) => L(c, TXX, TY + 40, TXX + d, GY, '#5a5650', 9)); R(c, TXX - 30, TY - 34, 60, 72, '#d9402f', 10); R(c, TXX - 16, TY - 62, 32, 30, '#33302c', 8); const rx = cos(sw), ry = sin(sw); P(c, [[TXX, TY], [TXX + rx * 2200, TY + ry * 60 - 9], [TXX + rx * 2200, TY + ry * 60 + 9]], al('#ff4a35', 0.25 + 0.35 * abs(rx))); L(c, TXX, TY, TXX + rx * 2200, TY + ry * 60, al('#ff4a35', 0.3 + 0.6 * abs(rx)), 3.5); E(c, TXX, TY, 130, 16, null, al('#ff4a35', 0.5), 3);
};
export const G0488LaserLandLevelling = () => <Scene bg={BG} d={DRAW} />;
