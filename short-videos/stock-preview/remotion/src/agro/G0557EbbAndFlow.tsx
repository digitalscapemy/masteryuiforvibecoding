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
const TL = '#1f9a9a', IN = '#17444a', TC = '#dd7a4f', BGc = '#eef7f4';
const BG = (c) => { c.fillStyle = BGc; c.fillRect(0, 0, W, H); C(c, 1480, 420, 420, '#dff0ea'); C(c, 420, 660, 300, '#e3f2ed'); N(18, (i) => N(6, (j) => C(c, 100 + i * 22, 90 + j * 22, 3, '#c4e0d8'))); R(c, -10, 980, W + 20, 120, '#cfe6de'); };
const DRAW = (c, t) => {
  const lv = ss(0.04, 0.36, t) * (1 - ss(0.54, 0.88, t)), up = win(t, 0.02, 0.06, 0.34, 0.4), dn = win(t, 0.52, 0.56, 0.84, 0.9), X0 = 360, X1 = 1560, TB = 620, TH = 130, wy = TB - 12 - lv * 100, RY = lp(770, 838, lv);
  E(c, 960, 988, 640, 16, al(IN, 0.14));
  // kaki
  [440, 1480].forEach((x) => { R(c, x - 13, 630, 26, 350, '#8fb5b0', 5); R(c, x - 30, 966, 60, 16, '#6f9a95', 6); });
  // takungan
  R(c, 640, 740, 640, 232, '#ffffff', 22); clip(c, (p) => p.roundRect(654, 754, 612, 204, 14), () => { c.fillStyle = '#e4f4f4'; c.fillRect(640, 740, 640, 240); M(c, [...N(18, (i) => [640 + i * 38, RY + 5 * sin(i * 1.1 - TAU * 3 * t)]), [1300, 1000], [620, 1000]], '#3fb8c4'); M(c, [...N(18, (i) => [640 + i * 38, RY + 24 + 6 * sin(i * 0.9 + TAU * 2 * t)]), [1300, 1000], [620, 1000]], '#2a9fae'); N(14, (i) => { const k = fr(6 * t + i * 0.618); C(c, 1060 + (fr(i * 0.377) - 0.5) * 90 + 12 * sin(k * 7), lp(930, RY + 6, k), 4 + (i % 3) * 3, null, al('#fff', up * 0.9 * sin(PI * k)), 3); }); }); R(c, 640, 740, 640, 232, null, 22, IN, 7); R(c, 620, 728, 680, 26, '#c9dedb', 8, IN, 6);
  // pam + paip naik, paip saliran
  R(c, 1016, 892, 92, 60, IN, 12); at(c, 1062, 922, TAU * 8 * t * 1, 1, () => N(4, (i) => at(c, 0, 0, i * PI / 2, 1, () => M(c, [[0, 0], [9, -8], [21, -4], [11, 3]], '#ffd97a')))); const pipe = (x, y0, y1) => { R(c, x - 16, y0, 32, y1 - y0, '#ffffff', 0, IN, 6); }; pipe(1062, 620, 894); pipe(820, 620, 800);
  const fl = (x, y0, y1, d, a, k) => { if (a < 0.02) return; ga(c, a, () => { R(c, x - 12, y0, 24, y1 - y0, k); N(7, (i) => { const u = fr(6 * t * 1 + i / 7), y = d > 0 ? lp(y0, y1, u) : lp(y1, y0, u), s = d > 0 ? 1 : -1; P(c, [[x - 8, y - 7 * s], [x, y + 5 * s], [x + 8, y - 7 * s], [x, y - 1 * s]], al('#fff', 0.95 * sin(PI * u))); }); }); }; fl(1062, 624, 890, -1, up, '#3fb8c4'); fl(820, 624, 800, 1, dn, '#3fb8c4'); if (dn > 0.02) ga(c, dn, () => { M(c, [[810, 798], [806, (800 + RY) / 2], [800, RY + 6], [840, RY + 6], [834, (800 + RY) / 2], [830, 798]], '#3fb8c4'); N(3, (i) => E(c, 820, RY + 6, 30 + 44 * fr(4 * t + i / 3), 6 + 5 * fr(4 * t + i / 3), null, al('#fff', 1 - fr(4 * t + i / 3)), 3)); });
  // dulang dalam
  P(c, [[X0, 470], [X1, 470], [X1, TB + 12], [X0, TB + 12]], '#ffffff'); 
  // pasu + herba
  N(6, (i) => { const x = 470 + i * 196, wet = ss(0.1, 0.5, lv); P(c, [[x - 66, 466], [x + 66, 466], [x + 50, TB - 6], [x - 50, TB - 6]], TC); P(c, [[x - 66, 466], [x - 34, 466], [x - 24, TB - 6], [x - 50, TB - 6]], sh(TC, 0.16)); P(c, [[x - 54, 482], [x + 54, 482], [x + 41, TB - 18], [x - 41, TB - 18]], mix('#b98a66', '#7a4f36', wet)); N(15, (m) => C(c, x - 38 + (m * 29) % 76, 498 + floor(m / 4) * 26, 10, mix(['#d9a47c', '#c98f66', '#b97d55'][m % 3], '#8a5a3c', wet * 0.8))); R(c, x - 74, 452, 148, 24, sh(TC, -0.1), 8);
    N(5, (m) => M(c, [[x - 20 + m * 10, 490], [x - 28 + m * 14, 540], [x - 34 + m * 17, 590]], null, al('#fff5e4', 0.9), 3, true)); const sw = 0.035 * wave(t, 2, i * 0.15), up2 = 1 + 0.05 * wet; at(c, x, 456, sw, [1, up2], () => { const kd = i % 3; if (kd === 0) { N(3, (s) => { const a = (s - 1) * 0.34; at(c, 0, 0, a, 1, () => { L(c, 0, 0, 0, -160 + abs(s - 1) * 30, '#2f8a5a', 7); N(4, (m) => { const y = -36 - m * 36; if (y < -158 + abs(s - 1) * 30) return; [-1, 1].forEach((d) => leaf(c, 0, y, d > 0 ? -0.35 : PI + 0.35, 54 - m * 5, 19, m % 2 ? '#4fb56a' : '#3aa058', '#d2f0c8')); }); leaf(c, 0, -150 + abs(s - 1) * 30, -PI / 2, 40, 14, '#6fcf7f'); }); }); } else if (kd === 1) { N(15, (m) => { const a = (m - 7) * 0.085; M(c, [[a * 60, 0], [a * 170, -90], [a * 330, -190 + abs(m - 7) * 7]], null, m % 2 ? '#3aa058' : '#62c070', 8, true); }); } else { N(9, (m) => { const a = (m - 4) * 0.2, l = 120 - abs(m - 4) * 9, ex = sin(a) * l, ey = -cos(a) * l; L(c, 0, 0, ex, ey, '#2f8a5a', 5); [0, 1, 2].forEach((q) => C(c, ex + (q - 1) * 17, ey - (q === 1 ? 15 : 0), 16, ['#4fb56a', '#6fcf7f', '#3aa058'][(m + q) % 3])); }); } }); });
  // air banjir
  if (lv > 0.01) { clip(c, (p) => p.rect(X0, 440, X1 - X0, TB + 12 - 440), () => { const s = N(33, (i) => [X0 - 20 + i * 39, wy + 5 * sin(i * 0.9 - TAU * 4 * t) * min(1, lv * 4)]); M(c, [...s, [X1 + 30, TB + 60], [X0 - 30, TB + 60]], al('#3fb8c4', 0.62)); M(c, s, null, '#dff8fa', 5, true); }); }
  P(c, [[X0 - 8, 470], [X0 - 8, TB + 14], [X1 + 8, TB + 14], [X1 + 8, 470]], null, IN, 15, true); R(c, X0 - 34, 458, 54, 20, '#c9dedb', 7, IN, 6); R(c, X1 - 20, 458, 54, 20, '#c9dedb', 7, IN, 6); R(c, 800, TB + 2, 40, 22, IN, 4); R(c, 1042, TB + 2, 40, 22, IN, 4);
};
export const G0557EbbAndFlow = () => <Scene bg={BG} d={DRAW} />;
