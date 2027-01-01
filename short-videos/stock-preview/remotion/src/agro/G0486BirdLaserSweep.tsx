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
const NV = '#12204a';
const BG = (c) => { c.fillStyle = LG(c, 0, 0, 0, 760, '#12204a', '#3a3f78', '#d98aa0', '#ffd0b0'); c.fillRect(0, 0, W, H); const r = mulberry32(5); N(1400, () => { const x = r() * W, y = pow(r(), 1.4) * 720; C(c, x, y, 1.6, al('#fff', 0.12 + 0.16 * r())); }); N(9, (i) => { c.beginPath(); c.arc(1480, 720, 90 + i * 30, PI, 0); pt(c, null, al('#fff0d8', 0.55 - i * 0.055), 3); }); c.beginPath(); c.arc(1480, 720, 78, PI, 0); pt(c, '#fff0d8'); P(c, [[0, 720], ...N(60, (i) => [i * 33, 690 + 18 * sin(i * 0.24) + 6 * sin(i * 0.7)]), [W, H], [0, H]], '#1a2a55'); c.fillStyle = '#0d1838'; c.fillRect(0, 760, W, 400); };
const BR = (() => { const r = mulberry32(8); return N(84, () => ({x: r(), y: r(), p: r(), s: 0.6 + r() * 0.8, v: r()})); })();
const DRAW = (c, t) => {
  const LX = 250, LY = 560, bx = lp(330, 1980, 0.5 - 0.5 * cos(TAU * t)), a = atan2(820 - LY, bx - LX);
  // pokok beri dari titik
  const row = (y, s, n, o) => N(n, (i) => { const x = (i + o) * (W / (n - 1)) - 30, r = mulberry32(i * 7 + n), hit = Math.exp(-(((x - bx) / (150 * s + 60)) ** 2)); L(c, x, y, x, y - 40 * s, '#2f4a7a', 6 * s); N(floor(36 + 16 * s), () => { const e = r() * TAU, d = sqrt(r()), px = x + cos(e) * d * 78 * s, py = y - 86 * s + sin(e) * d * 66 * s + 2 * wave(t, 2, r()); C(c, px, py, (3.4 + r() * 4) * s, mix(['#2f6a6a', '#3f8a72', '#245a68'][floor(r() * 3)], '#8dffb0', hit * 0.7)); }); N(floor(9 * s + 4), () => { const e = r() * TAU, d = r(), px = x + cos(e) * d * 66 * s, py = y - 82 * s + sin(e) * d * 54 * s; C(c, px, py, 8.5 * s, mix('#5a6fd0', '#c9ffd9', hit * 0.6)); C(c, px - 2 * s, py - 2.5 * s, 2.6 * s, al('#fff', 0.8)); }); });
  row(800, 0.7, 17, 0.3); row(900, 1.05, 13, 0);
  // laser
  const gl = (w, o) => L(c, LX, LY, LX + cos(a) * 2400, LY + sin(a) * 2400, al('#4dff8a', o), w); gl(46, 0.06); gl(22, 0.14); gl(9, 0.4); gl(3.5, 1); E(c, bx, 822, 96, 18, al('#4dff8a', 0.4)); E(c, bx, 822, 42, 9, '#dfffe8'); glow(c, bx, 820, 190, '#4dff8a', 0.5); N(26, (i) => { const k = fr(i * 0.618 + 2 * t), d = k * hypot(bx - LX, 820 - LY); C(c, LX + cos(a) * d, LY + sin(a) * d + 9 * sin(i * 5), 2.6, al('#dfffe8', 0.9 * sin(PI * k))); });
  row(1070, 1.6, 9, 0.2);
  // burung: hinggap dan terangkat bila pancaran lalu
  BR.forEach((b) => { const hx = 420 + b.x * 1460, hy = 720 + b.y * 90, tp = Math.acos(1 - 2 * cl((hx - 330) / 1650)) / TAU, ts = [tp, 1 - tp]; let lift = 0; const d1 = fr(t - tp + 0.03), d2 = fr(t - (1 - tp) + 0.03); const d = min(d1, d2), gap = d1 < d2 ? 1 - 2 * tp : 2 * tp; const back = min(gap, 0.5); lift = ss(0, 0.13, d) * (1 - ss(max(0.16, gap - 0.14), max(0.2, gap - 0.01), d)); const ang = d * TAU * 2 + b.p * 6; const x = hx + lift * (60 + 130 * sin(ang) * b.v) + lift * 40, y = hy - lift * (210 + 330 * b.v) + lift * 30 * cos(ang * 1.3); const f = lift > 0.04 ? sin(TAU * 20 * t + b.p * 9) : 0, s = b.s * 1.1; if (lift < 0.04) { E(c, x, y, 13 * s, 8 * s, '#0a1230', null, 0, -0.3); C(c, x + 11 * s, y - 7 * s, 5.5 * s, '#0a1230'); L(c, x - 10 * s, y + 2, x - 22 * s, y + 7 * s, '#0a1230', 4 * s); } else { M(c, [[x - 30 * s, y - 15 * s * f], [x - 11 * s, y - 7 * s * f - 3], [x, y], [x + 11 * s, y - 7 * s * f - 3], [x + 30 * s, y - 15 * s * f]], null, '#0a1230', 6 * s, true); E(c, x, y + 1, 5 * s, 11 * s, '#0a1230', null, 0, 0.6); } });
  // menara laser
  [[-70], [0], [70]].forEach(([d]) => L(c, LX, LY + 30, LX + d, 905, '#e8ecff', 9)); L(c, LX - 46, 770, LX + 46, 770, '#e8ecff', 6); R(c, LX - 76, LY + 90, 152, 66, '#26408a', 8, '#e8ecff', 5); N(3, (i) => L(c, LX - 38 + i * 38, LY + 90, LX - 38 + i * 38, LY + 156, '#e8ecff', 2.5)); C(c, LX, LY, 46, NV, '#e8ecff', 7); at(c, LX, LY, a, 1, () => { R(c, 18, -15, 48, 30, NV, 8, '#e8ecff', 6); C(c, 68, 0, 9, '#dfffe8'); }); C(c, LX, LY, 13, '#4dff8a');
};
export const G0486BirdLaserSweep = () => <Scene bg={BG} d={DRAW} />;
