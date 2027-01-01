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
const PK = '#ecd9ae', IK = '#4a2f1c', BL = '#2f4f7a', GD = '#c8922e', RD = '#a8432f', GN = '#5f7a3f';
const stain = (c, x, y, r, k, sd) => { const q = mulberry32(sd); clip(c, (p) => p.arc(x, y, r, 0, TAU), () => { N(60, () => { const a = q() * TAU, d = sqrt(q()) * r; glow(c, x + cos(a) * d, y + sin(a) * d, 30 + q() * 110, k, 0.16); }); N(500, () => { const a = q() * TAU, d = sqrt(q()) * r, x0 = x + cos(a) * d, y0 = y + sin(a) * d, b = q() * TAU; L(c, x0, y0, x0 + cos(b) * 12, y0 + sin(b) * 12, al(IK, 0.1), 1); }); }); };
const crop = [(c) => { N(7, (i) => at(c, 0, 10, (i - 3) * 0.24, 1, () => { L(c, 0, 20, 0, -34, GN, 3); N(4, (m) => { leaf(c, 0, -20 - m * 7, -1.1, 15, 4, GD); leaf(c, 0, -20 - m * 7, -2.04, 15, 4, GD); }); })); }, (c) => { N(5, (i) => leaf(c, 0, -6, -PI / 2 + (i - 2) * 0.32, 42, 8, GN, IK)); M(c, [[-15, -8], [0, -14], [15, -8], [11, 16], [0, 44], [-11, 16]], '#d9762f', IK, 2.5); N(3, (i) => L(c, -8, 2 + i * 10, 3, 4 + i * 10, al(IK, 0.6), 2)); }, (c) => { [[-14, 8], [14, 8], [0, 24], [-8, -8], [10, -8]].forEach(([x, y]) => C(c, x, y, 13, '#6a4a8a', IK, 2)); leaf(c, 0, -14, -0.9, 34, 13, GN, IK); L(c, 0, -14, -8, -34, IK, 3); }, (c) => { N(4, (i) => E(c, (i - 1.5) * 15, 14, 14, 20, '#dd8a3a', IK, 2.2)); L(c, 0, -6, 7, -24, GN, 6); leaf(c, 2, -12, -0.4, 34, 11, GN, IK); }, (c) => { C(c, 0, 12, 25, '#b9cf8a', IK, 2.5); N(6, (i) => { const a = -PI + i * PI / 5; M(c, [[0, 30], [cos(a) * 26, 12 + sin(a) * 20], [cos(a) * 32, 4 + sin(a) * 28], [cos(a + 0.3) * 20, 6 + sin(a) * 24]], i % 2 ? '#8fb060' : '#a5c278', IK, 1.8); }); }, (c) => { M(c, [[0, -28], [14, -14], [22, 12], [0, 32], [-22, 12], [-14, -14]], RD, IK, 2.5); N(9, (i) => E(c, -11 + (i % 3) * 11, -6 + floor(i / 3) * 11, 2, 3.2, '#ffe2a0')); N(3, (i) => leaf(c, 0, -26, -PI / 2 + (i - 1) * 0.9, 20, 6, GN, IK)); }];
const moon = (c, r, ph) => { C(c, 0, 0, r, BL, IK, 2.5); const k = cos(TAU * ph), s = ph < 0.5 ? 1 : -1; c.beginPath(); c.arc(0, 0, r - 2, -PI / 2, PI / 2, s < 0); c.ellipse(0, 0, abs(k) * (r - 2), r - 2, 0, PI / 2, -PI / 2, (k > 0) === (s > 0)); pt(c, '#f7e9bf'); };
const disc = (r, f) => { const c = mk(r * 2 + 20, r * 2 + 20); c.translate(r + 10, r + 10); f(c); return c.canvas; };
let D1, D2, D3, S1;
const BG = (c) => { c.fillStyle = PK; c.fillRect(0, 0, W, H); stain(c, 960, 540, 1150, '#c9a468', 3); c.fillStyle = RG(c, 960, 540, 1150, al('#000', 0), al('#6a4420', 0.06), al('#5a3415', 0.42)); c.fillRect(0, 0, W, H); R(c, 34, 34, W - 68, H - 68, null, 0, IK, 4); R(c, 48, 48, W - 96, H - 96, null, 0, GD, 7); R(c, 62, 62, W - 124, H - 124, null, 0, IK, 2); [[140, 140], [1780, 140], [140, 940], [1780, 940]].forEach(([x, y], i) => at(c, x, y, i * PI / 2, 1, () => { N(8, (m) => at(c, 0, 0, m * PI / 4, 1, () => { P(c, [[0, -9], [m % 2 ? 34 : 54, 0], [0, 9]], m % 2 ? GD : BL, IK, 2); })); C(c, 0, 0, 15, RD, IK, 2.5); })); [[300, 540], [1620, 540]].forEach(([x, y], q) => { M(c, N(15, (i) => [x + 30 * sin(i * 0.9 + q), y - 260 + i * 37]), null, GN, 5, true); N(14, (i) => { const yy = y - 250 + i * 37, xx = x + 30 * sin(i * 0.9 + 0.2 + q); leaf(c, xx, yy, i % 2 ? 0.5 : PI - 0.5, 52, 13, i % 3 ? GN : '#86a05a', IK); if (i % 3 === 1) C(c, xx + (i % 2 ? -18 : 18), yy, 9, RD, IK, 2); }); });
  D1 = disc(440, (b) => { C(b, 0, 0, 440, '#f2e2bc', IK, 4); C(b, 0, 0, 426, null, GD, 8); C(b, 0, 0, 414, null, IK, 2); C(b, 0, 0, 316, null, IK, 3); N(12, (i) => at(b, 0, 0, i * TAU / 12, 1, () => { L(b, 0, -316, 0, -414, IK, 2.5); at(b, 0, 0, TAU / 24, 1, () => at(b, 0, -368, 0, 1.05, crop[i % 6])); })); N(120, (i) => at(b, 0, 0, i * TAU / 120, 1, () => L(b, 0, -414, 0, i % 10 ? -405 : -398, IK, 1.8))); });
  S1 = disc(440, (b) => stain(b, 0, 0, 436, '#cda562', 5)); D2 = disc(300, (b) => { C(b, 0, 0, 300, '#e6cf9c', IK, 4); stain(b, 0, 0, 296, '#b98a4a', 7); C(b, 0, 0, 290, null, IK, 1.8); C(b, 0, 0, 212, BL, IK, 3); N(8, (i) => at(b, 0, 0, i * TAU / 8, 1, () => { at(b, 0, -250, 0, 1, () => moon(b, 30, i / 8 + 0.0001)); N(3, (m) => C(b, 250 * sin(TAU / 16) * 0 + 0, 0, 0)); at(b, 0, 0, TAU / 16, 1, () => { P(b, [[0, -262], [5, -250], [0, -238], [-5, -250]], GD, IK, 1.5); }); })); const r = mulberry32(4); N(60, () => { const a = r() * TAU, d = 130 + r() * 76; C(b, cos(a) * d, sin(a) * d, 1 + r() * 2.2, '#f2dca0'); }); });
  D3 = disc(150, (b) => { N(16, (i) => at(b, 0, 0, i * TAU / 16, 1, () => { if (i % 2) P(b, [[-12, -88], [0, -146], [12, -88]], GD, IK, 2.5); else M(b, [[-10, -86], [-4, -110], [6, -122], [-2, -140], [12, -120], [10, -86]], RD, IK, 2.2); })); C(b, 0, 0, 90, GD, IK, 3.5); stain(b, 0, 0, 88, '#8a5a1f', 9); C(b, 0, 0, 74, null, IK, 2); N(12, (i) => at(b, 0, 0, i * TAU / 12, 1, () => E(b, 0, -50, 7, 20, null, IK, 2))); C(b, 0, 0, 22, '#f2dca0', IK, 2.5); }); };
const FG = (c) => grain(c, 0.35);
const DRAW = (c, t) => {
  const pa = (im, r, a) => { E(c, 972, 556, r + 3, r + 3, al('#3a2210', 0.35)); E(c, 967, 548, r + 2, r + 2, al('#3a2210', 0.3)); at(c, 960, 540, a, 1, () => c.drawImage(im, -r - 10, -r - 10, r * 2 + 20, r * 2 + 20)); };
  pa(D1, 440, PI * t); at(c, 960, 540, 0, 1, () => c.drawImage(S1, -450, -450, 900, 900)); // 6 tanaman berulang dua kali: simetri 180 darjah
  pa(D2, 300, -TAU * t); pa(D3, 150, TAU * t);
  // jarum penunjuk kertas
  at(c, 960, 540, 0.05 * wave(t, 3), 1, () => { const pz = [[-15, 60], [-22, -60], [-11, -300], [-26, -330], [0, -420], [26, -330], [11, -300], [22, -60], [15, 60], [0, 84]]; at(c, 8, 10, 0, 1, () => P(c, pz, al('#3a2210', 0.32))); P(c, pz, '#f2e2bc', IK, 3.5); P(c, [[0, -408], [0, 66], [14, 52], [10, -298], [24, -328]], al(RD, 0.85)); R(c, -40, -446, 80, 0.1, null); });
  ball(c, 960, 540, 15, GD, 0.5); C(c, 960, 540, 15, null, IK, 2.5);
};
export const G0548PlantingVolvelle = () => <Scene bg={BG} d={DRAW} fg={FG} />;
