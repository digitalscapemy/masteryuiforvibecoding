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
const hf = (x, y) => sin(x / 310 + 1) * 0.9 + cos(y / 230 - x / 620) * 0.8 + 0.5 * sin((x + y) / 190) + 0.25 * sin(x / 90 - y / 130);
const BG = (c) => { const g = 12, nx = W / g + 1, ny = H / g + 1; c.fillStyle = '#eaf6ec'; c.fillRect(0, 0, W, H); for (let j = 0; j < ny; j++) for (let i = 0; i < nx; i++) { const v = hf(i * g, j * g); c.fillStyle = pal(['#cfe9d6', '#dff2e2', '#f2faf0', '#e6f0cf'], (v + 2.3) / 4.6); c.fillRect(i * g, j * g, g + 0.6, g + 0.6); } c.beginPath(); for (let lv = -11; lv < 12; lv++) { const z = lv * 0.2; for (let j = 0; j < ny; j++) for (let i = 0; i < nx; i++) { const x = i * g, y = j * g, a = hf(x, y) - z, b = hf(x + g, y) - z, d = hf(x + g, y + g) - z, e = hf(x, y + g) - z, p = []; if (a * b < 0) p.push([x + g * a / (a - b), y]); if (b * d < 0) p.push([x + g, y + g * b / (b - d)]); if (d * e < 0) p.push([x + g * e / (e - d), y + g]); if (e * a < 0) p.push([x, y + g * a / (a - e)]); for (let q = 0; q + 1 < p.length; q += 2) { c.moveTo(...p[q]); c.lineTo(...p[q + 1]); } } } pt(c, null, al('#3f8f6f', 0.34), 2); const r = mulberry32(4); N(90, () => { const x = r() * W, y = r() * H; if (hf(x, y) < 0.9) return; C(c, x + 4, y + 5, 15, al('#2f6f54', 0.2)); C(c, x, y, 15, '#8fcaa4'); C(c, x - 4, y - 4, 7, '#b9e2c4'); }); M(c, [[-20, 880], [300, 800], [620, 930], [980, 850], [1300, 980], [1660, 900], [1960, 1000]], null, '#a9dbe8', 30, true); M(c, [[-20, 880], [300, 800], [620, 930], [980, 850], [1300, 980], [1660, 900], [1960, 1000]], null, '#d3eef4', 10, true); R(c, 24, 24, W - 48, H - 48, null, 0, al('#3f8f6f', 0.4), 3); };
const SHP = (() => { const r = mulberry32(12); return N(46, (i) => { const a = i * 2.4, d = sqrt((i + 0.5) / 46); return [cos(a) * d + (r() - 0.5) * 0.1, sin(a) * d + (r() - 0.5) * 0.1, r(), r()]; }); })();
const ctr = (t) => [960 + 430 * cos(TAU * t), 470 + 190 * sin(TAU * t)];
const DRAW = (c, t) => {
  const [X, Y] = ctr(t), rr = (a, tt) => 1 + 0.16 * sin(2 * a + TAU * tt) + 0.1 * sin(3 * a - TAU * 2 * tt); const poly = (tt, s = 1) => { const [x, y] = ctr(tt); return N(9, (i) => { const a = (i / 9) * TAU; return [x + cos(a) * 330 * rr(a, tt) * s, y + sin(a) * 245 * rr(a, tt) * s]; }); };
  // jejak rumput yang dah diragut
  N(12, (i) => { const tt = t - (i + 1) * 0.055, p = poly(tt, 0.94); P(c, p, al('#d9c88a', 0.1 * (1 - i / 12))); });
  const pg = poly(t); P(c, pg, al('#4fd6a0', 0.2)); P(c, pg, null, al('#ff7a66', 0.18), 26); c.setLineDash([26, 18]); c.lineDashOffset = -t * 44 * 14; P(c, pg, null, '#ff6a55', 7); c.setLineDash([]); pg.forEach(([x, y], i) => { const k = fr(2 * t + i / 9); C(c, x, y, 13 + k * 34, null, al('#ff6a55', 1 - k), 4); C(c, x, y, 14, '#ffffff', '#ff6a55', 6); });
  // kawanan mengejar pusat dengan sedikit lewat
  const pos = (s, tt) => { const lag = 0.035 + 0.05 * s[2], [x, y] = ctr(tt - lag); return [x + s[0] * 215 + 12 * wave(tt, 2, s[2]), y + s[1] * 150 + 10 * wave(tt, 3, s[3])]; };
  const fl = SHP.map((s) => { const p = pos(s, t), q = pos(s, t + 0.004); return [...p, atan2(q[1] - p[1], q[0] - p[0]) + 0.35 * wave(t, 2, s[3]), s]; }).sort((a, b) => a[1] - b[1]); fl.forEach(([x, y, a, s]) => { at(c, x, y, a, 1, () => { E(c, 4, 9, 27, 18, al('#2f5f48', 0.25)); const st = 3 * sin(TAU * 12 * t + s[2] * 9); [[12, -13], [12, 13], [-13, -13], [-13, 13]].forEach(([p, q], i) => L(c, p, q, p + (i % 2 ? st : -st), q * 1.35, '#3a3f42', 5)); N(7, (i) => { const e = (i / 7) * TAU; C(c, cos(e) * 15, sin(e) * 9, 11, '#ffffff'); }); E(c, 0, 0, 18, 12, '#f4f4ee'); E(c, 28, 0, 11, 8, '#3a3f42'); E(c, 24, -9, 6, 3, '#3a3f42', null, 0, -0.5); E(c, 24, 9, 6, 3, '#3a3f42', null, 0, 0.5); R(c, 15, -8, 5, 16, '#ff6a55', 2); }); });
  const col = fl.filter((_, i) => i % 9 === 0); col.forEach(([x, y], i) => { const k = fr(2 * t + i * 0.2); c.beginPath(); c.arc(x, y - 18, 10 + k * 34, -PI * 0.8, -PI * 0.2); pt(c, null, al('#ff6a55', 0.8 * (1 - k)), 4); });
};
export const G0473VirtualFence = () => <Scene bg={BG} d={DRAW} />;
