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
const K = '#3a2717', PA = '#f2e6cb', RD = '#b0472f';
const hat = (c, x0, y0, x1, y1, g, a, w, k = K) => { const l = hypot(x1 - x0, y1 - y0); for (let i = -l; i < l; i += g) L(c, x0 + i, y0, x0 + i + (y1 - y0) * a, y1, k, w); };
const BG = (c) => { c.fillStyle = PA; c.fillRect(0, 0, W, H); c.fillStyle = RG(c, 960, 500, 1250, al('#fffaf0', 0.8), al('#e6d3a8', 0.1), al('#b08a4c', 0.5)); c.fillRect(0, 0, W, H); const r = mulberry32(4); for (let y = 952; y < H; y += 10) { let x = -10; while (x < W) { const l = 50 + r() * 220; L(c, x, y, x + l, y + r() * 2, al(K, 0.55), 1.2 + (y - 950) / 80); x += l + r() * 40; } } L(c, 0, 948, W, 948, K, 4);
  // badan kayu
  const X = 620; c.beginPath(); c.arc(X + 250, 600, 262, PI * 0.5, PI * 1.62); c.lineTo(X + 420, 250); c.lineTo(X + 820, 250); c.lineTo(X + 980, 480); c.lineTo(X + 980, 862); c.lineTo(X + 250, 862); c.closePath(); pt(c, '#ead8ae', K, 7); c.save(); c.clip(); for (let i = 0; i < 26; i++) { const y = 260 + i * 24; L(c, 0, y, W, y, al(K, 0.28), 1.6); } N(90, () => { const x = X + r() * 980, y = 250 + r() * 610; L(c, x, y, x + 20 + r() * 80, y, al(K, 0.4), 1.6); }); c.restore(); C(c, X + 250, 600, 226, '#f8efd8', K, 5); c.beginPath(); c.moveTo(X + 430, 470); c.lineTo(X + 960, 500); c.lineTo(X + 960, 700); c.lineTo(X + 420, 745); c.closePath(); pt(c, '#f8efd8', K, 5); P(c, [[X + 420, 480], [X + 470, 480], [X + 470, 742], [X + 410, 742]], '#f8efd8');
  P(c, [[X + 380, 70], [X + 860, 70], [X + 690, 262], [X + 540, 262]], '#ead8ae', K, 7); P(c, [[X + 400, 84], [X + 840, 84], [X + 680, 262], [X + 552, 262]], '#f8efd8', K, 3); [[X + 90, 862], [X + 900, 862]].forEach(([x]) => { P(c, [[x - 22, 850], [x + 22, 850], [x + 30, 950], [x - 30, 950]], '#d9c394', K, 6); for (let i = 0; i < 8; i++) L(c, x + 4, 862 + i * 11, x + 24, 862 + i * 11, K, 2); });
  P(c, [[X + 470, 700], [X + 730, 730], [X + 730, 862], [X + 470, 862]], '#f8efd8', K, 5); L(c, X + 600, 720, X + 600, 862, K, 5); N(4, (i) => R(c, 120, 820 + i * 28, [300, 240, 280, 160][i], 6, al(K, 0.3), 3)); [[200, 260, 70], [360, 330, 46]].forEach(([x, y, s]) => { C(c, x, y, s, null, al(K, 0.5), 2.5); N(5, (i) => { const a = i * 1.257; P(c, [[x, y], [x + cos(a) * s * 0.9, y + sin(a) * s * 0.9], [x + cos(a + 0.4) * s * 0.8, y + sin(a + 0.4) * s * 0.8]], al(K, 0.12), al(K, 0.5), 2); }); }); grain(c, 0.45); };
const DRAW = (c, t) => {
  const X = 620, a = TAU * 3 * t, FX = X + 250, FY = 600; // kipas
  N(6, (i) => at(c, FX, FY, a + i * 1.047, 1, () => { P(c, [[26, -9], [196, -26], [204, 20], [26, 9]], '#e3cf9f', K, 4); for (let q = 0; q < 9; q++) L(c, 52 + q * 17, -8 - q * 1.3, 58 + q * 17, 10 + q * 1, al(K, 0.65), 2); })); C(c, FX, FY, 34, '#d9c394', K, 5); C(c, FX, FY, 12, K); N(4, (i) => { c.beginPath(); c.arc(FX, FY, 212, a + i * 1.57 + 0.2, a + i * 1.57 + 0.9); pt(c, null, al(RD, 0.5), 4); });
  // angin
  N(11, (i) => { const k = fr(2 * t + i / 11), y = 520 + (i * 37) % 170, x = X + 430 + k * 620; M(c, N(6, (m) => [x - 130 + m * 26, y + 7 * sin(m * 1.1 + i)]), null, al(RD, 0.6 * sin(PI * k)), 3.5, true); });
  // bijirin dalam corong
  clip(c, (q) => { q.moveTo(X + 400, 84); q.lineTo(X + 840, 84); q.lineTo(X + 680, 262); q.lineTo(X + 552, 262); }, () => { N(150, (i) => { const k = fr(i * 0.618 + 1 * t), y = 100 + k * 170, w = lp(200, 60, (y - 84) / 178), x = X + 618 + (fr(i * 0.377) * 2 - 1) * w; at(c, x, y, i, 1, () => E(c, 0, 0, 9, 4.5, '#f2dca8', K, 2.2)); }); });
  // ayak bergoyang
  const sh2 = 11 * sin(TAU * 12 * t); P(c, [[X + 480 + sh2, 420], [X + 760 + sh2, 440], [X + 760 + sh2, 456], [X + 480 + sh2, 436]], '#d9c394', K, 4); N(12, (i) => L(c, X + 492 + i * 22 + sh2, 421 + i * 1.6, X + 492 + i * 22 + sh2, 437 + i * 1.6, K, 2.5));
  N(60, (i) => { const k = fr(6 * t + i * 0.618), x = X + 590 + (fr(i * 0.377)) * 60, pre = k < 0.35; if (pre) { const u = k / 0.35; at(c, x, 262 + u * u * 160, i, 1, () => E(c, 0, 0, 8, 4, '#f2dca8', K, 2)); return; } const u = (k - 0.35) / 0.65, hv = i % 2; if (hv) { const gx = x + 16 * u + (i % 4 < 2 ? 30 : -40) * u; at(c, gx, 452 + u * (0.5 + 0.5 * u) * 380, i + u * 4, 1, () => E(c, 0, 0, 9, 4.5, '#f2dca8', K, 2.2)); } else { const gx = x + 620 * pow(u, 1.3), y = 452 + 120 * u - 60 * sin(u * 4 + i); at(c, gx, y, i + u * 9, 1, () => { M(c, [[-12, 0], [0, -5], [14, 2], [0, 4]], al('#fffaf0', 1 - ss(0.8, 1, u)), al(K, 1 - ss(0.8, 1, u)), 1.8); }); } });
  // longgokan dalam laci
  clip(c, (q) => q.rect(X + 474, 700, 252, 158), () => N(110, (i) => { const u = fr(i * 0.618), v = fr(i * 0.377); E(c, X + 480 + u * 240, 856 - v * 52 * (1 - abs(u - 0.5) * 0.8), 9, 4.5, i % 3 ? '#f2dca8' : '#e0c27e', K, 2, i); }));
  // engkol + tali sawat
  const ca = a / 1, CX2 = X - 40, CY2 = 690; L(c, CX2 - 2, CY2 - 62, FX - 3, FY - 30, K, 4); L(c, CX2 - 2, CY2 + 62, FX + 4, FY + 30, K, 4); C(c, CX2, CY2, 64, '#ead8ae', K, 6); N(5, (i) => L(c, CX2, CY2, CX2 + cos(ca + i * 1.257) * 60, CY2 + sin(ca + i * 1.257) * 60, K, 6)); const hx = CX2 + cos(ca) * 128, hy = CY2 + sin(ca) * 128; L(c, CX2, CY2, hx, hy, K, 21); L(c, CX2, CY2, hx, hy, '#d9c394', 11); R(c, hx - 15, hy - 26, 30, 52, RD, 11, K, 5); C(c, CX2, CY2, 15, '#d9c394', K, 5);
};
export const G0509CrankWinnower = () => <Scene bg={BG} d={DRAW} />;
