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
const IK = '#22302a', SG = '#7f9a84';
const BG = (c) => { c.fillStyle = '#f1ead9'; c.fillRect(0, 0, W, H); const r = mulberry32(9);
  const wash = (x, y, s, k, a) => N(5, () => M(c, N(10, (i) => { const e = (i / 10) * TAU, q = s * (0.65 + r() * 0.6); return [x + cos(e) * q * 1.6, y + sin(e) * q * 0.6]; }), al(k, a)));
  N(9, (i) => wash(200 + i * 210, 420 + r() * 120, 150 + r() * 120, i % 2 ? SG : '#a9b9a6', 0.06));
  const palm = (x, y, s, a) => { for (let i = 0; i < 9; i++) L(c, x + sin(i) * 3, y - i * 30 * s, x + sin(i + 1) * 3, y - (i + 1) * 30 * s, al(IK, a), (17 - i) * s); N(11, (i) => { const q = -PI / 2 + (i - 5) * 0.37, l = (190 + r() * 60) * s; at(c, x, y - 270 * s, q, 1, () => { const b = (cos(q) > 0 ? 1 : -1) * 60 * s; N(20, (m) => { const u = (m + 2) / 22; [1, -1].forEach((z) => L(c, l * u, b * u * u, l * (u + 0.12), b * u * u + z * 44 * s * sin(PI * (u * 0.8 + 0.12)) + 10 * s, al(IK, a * (0.5 + r() * 0.5)), 2.6 * s)); }); M(c, [[0, 0], [l * 0.5, b * 0.2], [l, b]], null, al(IK, a), 4 * s, true); }); }); };
  palm(180, 700, 1.15, 0.28); palm(420, 680, 0.85, 0.18); palm(700, 690, 1, 0.14); palm(1560, 680, 0.9, 0.12); palm(1790, 700, 1.3, 0.3);
  N(40, () => { const x = r() * W, y = 700 + r() * 60; L(c, x, y, x + 80 + r() * 200, y + r() * 6, al(SG, 0.2), 5 + r() * 12); }); wash(960, 960, 520, '#8c9b80', 0.12); grain(c, 0.35); };
const br = (c, p, k, w, n = 5) => N(n, (i) => M(c, p.map(([x, y], j) => [x + sin(i * 9 + j * 3) * w * 0.18, y + (i - n / 2) * (w / n)]), null, al(k, 0.55), w / n * 1.5, true));
const PR = (() => { const r = mulberry32(21); return N(90, () => [r(), r(), r(), r(), r()]); })();
const DRAW = (c, t) => {
  const push = 26 * wave(t, 2), X = 840, Y = 640;
  // palung
  M(c, [[420, 830], [1240, 830], [1180, 930], [480, 930]], '#d8cdb2', al(IK, 0.8), 6); const lv = (x) => 850 + 4 * sin(x / 40 + TAU * 2 * t); P(c, [...N(39, (i) => [446 + i * 20, lv(446 + i * 20)]), [1180, 915], [490, 915]], '#f8f3e4'); N(4, (i) => { const q = fr(t + i / 4); E(c, 760, 868, 300 * q, 22 * q, null, al(SG, 0.55 * (1 - q)), 4); });
  // batang sagu dibelah
  at(c, 940 + push, 560, 0.1, 1, () => { M(c, [[-40, -110], [620, -96], [1120, -110], [1120, 90], [620, 106], [-30, 96]], '#eadfc6', al(IK, 0.85), 7); c.save(); M(c, [[-40, -110], [620, -96], [1120, -110], [1120, -72], [620, -56], [-38, -68]], '#4b5a4c'); M(c, [[-32, 62], [620, 70], [1120, 54], [1120, 90], [620, 106], [-30, 96]], '#35433a'); c.restore(); N(46, (i) => { const x = fr(i * 0.618) * 1050, y = -48 + fr(i * 0.377) * 96; L(c, x, y, x + 50 + (i % 5) * 18, y + 2, al('#b09a72', 0.5), 2.5); }); N(7, (i) => L(c, 120 + i * 150, -106, 128 + i * 150, -62, al('#f1ead9', 0.5), 5)); E(c, -36, -6, 20, 100, '#f8f0dc', al(IK, 0.6), 4); });
  // dram berduri
  const a = -TAU * 3 * t; C(c, X, Y - 30, 128, '#3b4941'); N(4, (i) => { c.beginPath(); c.arc(X, Y - 30, 118 - i * 22, 0.6 + i, 4.6 + i * 0.7); pt(c, null, al('#8fa393', 0.35), 9); }); N(24, (i) => at(c, X, Y - 30, a + (i / 24) * TAU, 1, () => P(c, [[122, -8], [154, 2], [122, 9]], IK))); N(6, (i) => at(c, X, Y - 30, a + (i / 6) * TAU, 1, () => L(c, 34, 0, 92, 0, '#f1ead9', 9))); C(c, X, Y - 30, 26, '#f1ead9', IK, 7); br(c, [[X, Y - 20], [X - 90, 840], [X - 120, 1000]], IK, 20, 4); br(c, [[X, Y - 20], [X + 90, 840], [X + 120, 1000]], IK, 20, 4);
  PR.forEach(([p, q, s, u, v], i) => { const k = fr(p + t * 3), x = X + 92 - k * (150 + 190 * q) - 20, y = Y - 60 - 190 * s * k * (1 - k) * 2.4 + 260 * k * k; at(c, x, y, u * 6 + k * 7, 1, () => { R(c, -9 - v * 7, -4, 18 + v * 14, 8 + v * 5, i % 3 ? '#fbf6e8' : '#d8c8a2', 4, al(IK, 0.35), 1.5); }); });
  M(c, [[1330, 1000], [1400, 760], [1430, 660]], null, IK, 22, true); M(c, [[1700, 1000], [1660, 780], [1640, 690]], null, IK, 22, true); br(c, [[300, 1010], [900, 1018], [1800, 1006]], SG, 30, 5);
};
export const G0426SagoPithRasp = () => <Scene bg={BG} d={DRAW} />;
