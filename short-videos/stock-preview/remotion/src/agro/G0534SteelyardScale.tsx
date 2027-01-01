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
const BK = '#1e1715', RD = '#c4302a', CR = '#f5e9cf', OC = '#d9973c';
const BG = (c) => { c.fillStyle = CR; c.fillRect(0, 0, W, H); P(c, [[0, 0], [W, 0], [W, 92], [0, 92]], RD); N(33, (i) => P(c, [[i * 62 - 30, 92], [i * 62 + 32, 92], [i * 62 + 1, 150]], i % 2 ? RD : OC)); C(c, 560, 470, 330, al(OC, 0.28)); for (let i = 0; i < 24; i++) L(c, 560 - sqrt(max(0, 330 ** 2 - (i * 27 - 320) ** 2)), 150 + i * 27, 560 + sqrt(max(0, 330 ** 2 - (i * 27 - 320) ** 2)), 150 + i * 27, al(CR, 0.7), 3 + i * 0.4); P(c, [[0, 920], ...N(50, (i) => [i * 40, 918 + 5 * sin(i * 1.3)]), [W, H], [0, H]], BK); const r = mulberry32(4); N(60, () => { const x = r() * W, y = 934 + r() * 130; L(c, x, y, x + 30 + r() * 150, y, r() > 0.6 ? RD : CR, 3.5); }); [[1560, 920], [1710, 920]].forEach(([x, y], i) => { P(c, [[x - 72, y], [x - 88, y - 120], [x - 40, y - 168], [x + 40, y - 168], [x + 88, y - 120], [x + 72, y]], i ? '#7a4a2c' : '#8f5a34', BK, 9); P(c, [[x - 40, y - 168], [x - 54, y - 196], [x, y - 176], [x + 54, y - 196], [x + 40, y - 168]], '#a8703f', BK, 7); N(4, (q) => L(c, x - 60 + q * 36, y - 110, x - 50 + q * 34, y - 20, BK, 4)); N(9, (q) => at(c, x - 40 + q * 10, y - 190 - (q % 3) * 12, -1.2 + q * 0.3, 1, () => M(c, [[0, -7], [34, -5], [58, 6], [32, 9], [0, 7]], i ? OC : RD, BK, 4))); }); };
const FG = (c) => grain(c, 0.35);
const chl = (c, x, y, a, s, k) => at(c, x, y, a, s, () => { M(c, [[-38, -12], [0, -15], [44, -4], [74, 18], [40, 14], [0, 15], [-38, 12]], k, BK, 6); M(c, [[-40, -9], [-54, -4], [-72, -16], [-54, 5], [-40, 9]], '#4f7f3a', BK, 4); M(c, [[-24, -6], [10, -8], [38, 2]], null, CR, 4, true); });
const DRAW = (c, t0) => {
  const t = fr(t0 + 0.05); // cili jatuh 3 kali; pemberat bergeser untuk imbang
  const ld = ss(0.1, 0.13, t) + ss(0.27, 0.3, t) + ss(0.44, 0.47, t) - 3 * ss(0.84, 0.97, t), wp = ss(0.16, 0.26, t) + ss(0.33, 0.43, t) + ss(0.5, 0.62, t) - 3 * ss(0.84, 0.97, t), er = ld - wp, wob = (q) => { const d = t - q; return d > 0 && d < 0.14 ? Math.exp(-d * 28) * sin(d * 110) * 0.035 : 0; }, a = -0.2 * er + wob(0.12) + wob(0.29) + wob(0.46) + 0.008 * wave(t0, 3); const PX = 760, PY = 360;
  M(c, [[PX, 92], [PX + 5, 200], [PX, 318]], null, BK, 16, true); M(c, [[PX, 92], [PX + 5, 200], [PX, 318]], null, OC, 7, true); c.beginPath(); c.arc(PX, 318, 25, 0, TAU); pt(c, null, BK, 11);
  const ca = cos(a), sa = sin(a), pp = (d, n = 0) => [PX + d * ca - n * sa, PY + d * sa + n * ca]; const hk = pp(-180, 8), wt = pp(190 + wp * 190, 8);
  P(c, [pp(-216, -17), pp(-120, -24), pp(980, -8), pp(980, 8), pp(-120, 24), pp(-216, 17)], '#8f5a34', BK, 10); P(c, [pp(-200, -7), pp(-120, -11), pp(950, -3)], null, OC, 5, true); N(23, (i) => { const d = 140 + i * 35; L(c, ...pp(d, i % 5 ? 0 : -7), ...pp(d, 7), CR, i % 5 ? 4 : 6); }); [-196, 952].forEach((d) => P(c, [pp(d - 13, -22), pp(d + 13, -22), pp(d + 13, 22), pp(d - 13, 22)], OC, BK, 6)); P(c, [pp(-16, -33), pp(16, -33), pp(16, 30), pp(-16, 30)], '#6f7a80', BK, 7);
  // pemberat
  const ws = 0.06 * sin(TAU * 6 * t0) * 0.5 + (er - 0) * 0.05; at(c, wt[0], wt[1], ws, 1, () => { c.beginPath(); c.arc(0, 20, 20, 0, TAU); pt(c, null, BK, 9); L(c, 0, 40, 0, 92, BK, 8); M(c, [[-34, 92], [-58, 142], [-50, 206], [0, 222], [50, 206], [58, 142], [34, 92], [0, 82]], '#4f585e', BK, 10); M(c, [[-26, 110], [-40, 146], [-34, 190]], null, CR, 7, true); R(c, -38, 138, 76, 20, OC, 4, BK, 5); });
  // bakul tergantung
  const bs = 0.05 * wave(t0, 2) + 0.06 * er; at(c, hk[0], hk[1], bs, 1, () => { M(c, [[0, 0], [0, 40], [18, 56], [0, 72], [-16, 58]], null, BK, 10, true); [[-170, 300], [170, 300], [-60, 322], [60, 322]].forEach(([x, y]) => L(c, 0, 66, x, y, BK, 7)); N(6, (i) => chl(c, -108 + i * 42, 300 - (i % 2) * 18, -0.5 + i * 0.24, 0.95, i % 3 ? RD : '#a8231f')); const lv = ld; [[1, [[-70, 268, 0.3], [20, 258, -0.3], [88, 272, 0.6]]], [2, [[-34, 226, 0.1], [48, 222, -0.5]]], [3, [[6, 190, 0.2]]]].forEach(([n, l]) => l.forEach(([x, y, r], i) => ga(c, cl(lv - n + 1), () => chl(c, x, y, r, 1, (i + n) % 2 ? RD : OC)))); P(c, [[-184, 296], [184, 296], [132, 420], [-132, 420]], OC, BK, 10); for (let j = 0; j < 4; j++) for (let i = 0; i < 11; i++) { const y = 312 + j * 27, w = 172 - j * 12, x = -w + (i + (j % 2) * 0.5) * w * 2 / 11; R(c, x + 4, y, w * 2 / 11 - 12, 15, (i + j) % 2 ? '#8f5a34' : CR, 4, BK, 3); } R(c, -192, 284, 384, 24, '#8f5a34', 11, BK, 7); });
  [0.1, 0.27, 0.44].forEach((q, n) => { const k = (t - q + 0.075) / 0.085; if (k > 0 && k < 1) N(3 - n, (i) => chl(c, hk[0] - 60 + i * 64, lp(-90, hk[1] + [268, 226, 190][n], k * k), 0.3 - i * 0.3 + (1 - k) * 2, 1, (i + n) % 2 ? OC : RD)); });
};
export const G0534SteelyardScale = () => <Scene bg={BG} d={DRAW} fg={FG} />;
