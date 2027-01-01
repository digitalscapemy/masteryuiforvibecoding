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
const CR = '#f6e6c4', SG = '#8a5226', DK = '#2f1c10';
const BG = (c) => { c.fillStyle = '#d9a45a'; c.fillRect(0, 0, W, H); for (let j = 0; j < 8; j++) for (let i = 0; i < 21; i++) { const x = i * 96 + (j % 2) * 48, y = j * 52 - 10; M(c, N(13, (m) => [x + cos(m * 0.62) * (5 + m * 2.1), y + sin(m * 0.62) * (3 + m * 1.3)]), null, al(CR, 0.42), 3, true); } C(c, 1430, 250, 128, '#b8462a'); C(c, 1430, 250, 128, null, CR, 7); N(28, (i) => at(c, 1430, 250, i * TAU / 28, 1, () => { M(c, [[146, -7], [186 + (i % 2) * 26, 0], [146, 7]], '#b8462a'); C(c, 222, 0, 4, CR); })); N(7, (i) => C(c, 1430, 250, 16 + i * 15, null, al(CR, 0.8), 3));
  const T = [['#8a5226', 500, 30, 0.34, 0], ['#5f7a3a', 590, 34, 0.3, 1.3], ['#3f6a44', 690, 30, 0.38, 2.6], ['#6f8f3f', 790, 26, 0.3, 4], ['#2f5a44', 890, 22, 0.36, 5.2], ['#4f2f18', 990, 14, 0.3, 0.6]];
  T.forEach(([k, y, a, f, p], n) => { const e = N(27, (i) => [i * 80 - 60, y + a * sin(i * f + p) + a * 0.4 * sin(i * f * 2.7 + p)]); M(c, [...e, [2060, 1140], [-100, 1140]], k); M(c, e, null, CR, 7, true); M(c, e.map(([x, yy]) => [x, yy + 13]), null, al(CR, 0.55), 2.5, true); const r = mulberry32(n + 2); N(170, (i) => { const x = (i * 11.7) % W, m = cl(floor((x + 60) / 80), 0, 25), ff = ((x + 60) / 80) - m, yy = lp(e[m][1], e[m + 1][1], ff) + 34 + r() * 60; if (n % 2) { N(3, (q) => M(c, [[x, yy + 10], [x + (q - 1) * 5, yy - 4], [x + (q - 1) * 12, yy - 15]], null, al(CR, 0.6), 2.2, true)); } else { C(c, x, yy, 2.8, al(CR, 0.65)); } }); });
  const r = mulberry32(8); N(46, () => { let x = r() * W, y = r() * H; const p = [[x, y]]; N(8, () => { x += (r() - 0.5) * 60; y += (r() - 0.35) * 46; p.push([x, y]); }); P(c, p, null, al(DK, 0.16), 1.6, true); }); };
const FG = (c) => grain(c, 0.4);
const DRAW = (c, t) => {
  // dua tali merentas; sentakan berjalan dari kiri
  const jk = (u, p) => { const q = fr(t + p - u * 0.14); return q < 0.3 ? Math.exp(-q * 13) * sin(q * 105) * ss(0, 0.012, q) : 0; };
  const line = (x0, y0, x1, y1, sag, p, n, sz) => { const pos = (u) => [lp(x0, x1, u), lp(y0, y1, u) + sag * 4 * u * (1 - u) + 26 * (jk(u, p) + jk(u, p + 0.5)) * sin(PI * u)]; [[x0, y0], [x1, y1]].forEach(([x, y]) => { M(c, [[x - 9, y + 340 * sz], [x - 6, y - 40], [x + 6, y - 44], [x + 9, y + 340 * sz]], SG, CR, 4); N(4, (i) => L(c, x - 9, y + 10 + i * 76 * sz, x + 9, y + 7 + i * 76 * sz, CR, 4)); }); const pp = N(37, (i) => pos(i / 36)); M(c, pp, null, DK, 7, true); M(c, pp, null, CR, 3, true);
    N(n, (i) => { const u = (i + 0.7) / (n + 0.4), [x, y] = pos(u), j = jk(u, p) + jk(u, p + 0.5), sw = 0.09 * wave(t, 2, u * 1.5) + j * 0.75; if (i % 2) { N(2, (s) => at(c, x + (s - 0.5) * 24 * sz, y, sw * (s ? 1 : -0.7) + (s - 0.5) * 0.06, sz, () => { L(c, 0, 0, 0, 26, CR, 3); R(c, -11, 24, 22, 92, '#c98a3f', 8, CR, 4); L(c, -10, 62, 10, 62, DK, 3); L(c, -4, 32, -4, 108, al(DK, 0.5), 2); P(c, [[-11, 110], [11, 96], [11, 124], [-11, 124]], DK); })); } else { at(c, x, y, sw * 0.7, sz, () => N(5, (m) => { const a = (m - 2) * 0.15, b = 10 * wave(t, 3, m * 0.17 + u); M(c, [[0, 2], [sin(a) * 50 - 6, 46], [sin(a) * 120 + b, 124 - abs(m - 2) * 9], [sin(a) * 50 + 8, 50]], m % 2 ? '#8fa84a' : '#4f7f3f', CR, 2.6); })); } }); };
  line(170, 420, 1130, 470, 70, 0.1, 10, 0.72); line(820, 560, 1830, 520, 80, 0.16, 11, 1);  line(40, 640, 1000, 690, 74, 0.2, 9, 1.1);
  // burung terkejut: naik dalam lengkung, kembali di luar bingkai
  N(16, (i) => { const g = i % 2, q = fr(t + 0.1 + g * 0.5 - (i % 8) * 0.012), k = q / 0.62; if (k > 1) return; const sx = 220 + fr(i * 0.618) * 1300, sy = 700 - fr(i * 0.377) * 130, e = k * k * 0.5 + k * 0.5, d = i % 4 < 2 ? 1 : -1, x = sx + d * (900 + (i % 3) * 200) * e * k, y = sy - 860 * e - 30 * sin(k * 9 + i), f = sin(TAU * (q * 24 + i * 0.3)), s = (0.6 + 0.3 * fr(i * 0.27)) * ss(0, 0.06, k); at(c, x, y, d * -0.5 * (1 - 0.4 * k), [s * d, s], () => { M(c, [[-50, 6], [-26, -4], [0, -17], [30, -17], [46, -6], [60, -1], [44, 5], [18, 18], [-14, 16]], '#a8602a', CR, 3.5); M(c, [[10, -8], [-8, -40 * f - 14], [-44, -66 * f - 8], [-22, 2]], DK, CR, 3.5); C(c, 38, -8, 3.5, CR); P(c, [[-44, 2], [-74, -3], [-72, 13]], DK, CR, 3); M(c, [[30, 2], [14, 10], [-4, 9]], null, CR, 3, true); }); });
};
export const G0542PaddyClappers = () => <Scene bg={BG} d={DRAW} fg={FG} />;
