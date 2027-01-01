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
const dab = (c, x, y, w, h, n, ks, sd, lx, ly, a = 0.55, an = 0) => { const r = mulberry32(sd); N(n, () => { const px = x + r() * w, py = y + r() * h, q = an + (r() - 0.5) * 0.7, l = lx * (0.5 + r()), g = ly * (0.6 + r() * 0.6); at(c, px, py, q, 1, () => E(c, 0, 0, l, g, al(ks[floor(r() * ks.length)], a))); }); };
const pine = (c, x, y, h, sd, k) => { const r = mulberry32(sd); N(floor(h / 5), (i) => { const u = i / floor(h / 5), yy = y - u * h, w = (1 - u) * h * 0.27 + 5; N(6, () => { const d = (r() - 0.5) * 2, px = x + d * w, sn = r() > 0.68; at(c, px, yy + abs(d) * 20, d * 0.6, 1, () => E(c, 0, 0, 13 + r() * 15, 4 + r() * 3, al(sn ? '#a9bbe0' : k[floor(r() * k.length)], sn ? 0.75 : 0.85))); }); }); };
const BG = (c) => { c.fillStyle = LG(c, 0, 0, 0, 760, '#0d1438', '#1f2c66', '#40508f'); c.fillRect(0, 0, W, H); dab(c, -40, -40, 2000, 420, 1500, ['#101a46', '#1a2760', '#263679', '#141d4c'], 1, 70, 12, 0.4); dab(c, -40, 320, 2000, 420, 1300, ['#2a3a7c', '#364890', '#4a5da3', '#5a6fb5'], 2, 74, 11, 0.38); C(c, 330, 190, 58, '#f4efdc'); glow(c, 330, 190, 300, '#dfe4ff', 0.4); const r = mulberry32(7); N(80, () => C(c, r() * W, r() * 400, 1 + r() * 1.8, al('#eef2ff', 0.7))); N(24, (i) => pine(c, i * 86 - 20 + r() * 40, 740, 190 + r() * 190, i + 20, ['#131f44', '#1b2b55', '#22375f'])); c.fillStyle = '#8093c8'; M(c, [[-60, 730], [400, 700], [960, 722], [1500, 694], [2000, 720], [2000, 1140], [-60, 1140]], '#7c8fc6'); dab(c, -40, 740, 2000, 360, 2600, ['#8fa2d6', '#a9bae6', '#6f82ba', '#c4d1f2', '#7a8cc4'], 4, 66, 9, 0.42); pine(c, 130, 960, 520, 90, ['#101a3a', '#182850', '#20365f']); pine(c, 1830, 940, 560, 91, ['#101a3a', '#182850', '#20365f']);
};
const X0 = 560, X1 = 1400, GY = 850, EY = 560, TY = 380;
const DRAW = (c, t) => {
  const br = 0.82 + 0.18 * wave(t, 1), LX = [700, 980, 1260];
  // cahaya atas salji
  c.save(); c.globalCompositeOperation = 'screen'; at(c, 980, 900, 0, [1, 0.3], () => glow(c, 0, 0, 780, '#ffb04a', 0.75 * br)); glow(c, 980, 640, 660, '#ff9a3a', 0.34 * br); c.restore();
  N(11, (i) => { const x = X0 + 30 + i * 78, w = 50; P(c, [[x, GY + 8], [x + w, GY + 8], [x + w + (x - 950) * 0.3, GY + 130], [x + (x - 950) * 0.3, GY + 130]], al('#ffd58a', 0.3 * br)); });
  // isi rumah kaca
  P(c, [[X0, GY], [X0, EY], [X0 + 110, TY], [X1 - 110, TY], [X1, EY], [X1, GY]], LG(c, 0, TY, 0, GY, '#e98a34', '#ffc766', '#ffe7a8', '#e08a34')); LX.forEach((x, i) => { glow(c, x, 520, 230, '#fff6d0', 0.9 * (0.8 + 0.2 * wave(t, 2, i * 0.33))); });
  const r = mulberry32(12); N(13, (i) => { const x = X0 + 44 + i * 63, h = 130 + r() * 150, sw = 5 * wave(t, 1, i * 0.13), k = ['#1f5a3c', '#2f7a46', '#17452f', '#4f9a4a'][i % 4]; N(20, (m) => { const u = r(), a = (r() - 0.5) * 2.4 - PI / 2, l = 34 + r() * 40; at(c, x + (r() - 0.5) * 56 + sw * u, GY - 40 - u * h, a, 1, () => E(c, l * 0.5, 0, l * 0.55, 8 + r() * 6, al(m % 5 === 4 ? '#a9d05a' : k, 0.9))); }); if (i % 3 === 1) N(5, (m) => C(c, x + (r() - 0.5) * 70 + sw * 0.5, GY - 80 - r() * h * 0.8, 9 + r() * 4, m % 2 ? '#f2642f' : '#ffb03a')); R(c, x - 25, GY - 44, 50, 42, i % 2 ? '#a8502a' : '#8a3f22', 5); });
  LX.forEach((x, i) => { L(c, x, TY, x, 506, '#4a2a14', 4); P(c, [[x - 30, 520], [x - 12, 496], [x + 12, 496], [x + 30, 520]], '#3a2212'); E(c, x, 524, 20, 9, '#fffbe6'); });
  // rangka
  const fk = '#2a3050'; N(13, (i) => { const x = X0 + i * 70, u = i / 12, tx = X0 + 110 + u * (X1 - X0 - 220); L(c, x, GY, x, EY, fk, i % 3 ? 5 : 9); L(c, x, EY, tx, TY, fk, i % 3 ? 4 : 7); }); [EY, 705, GY].forEach((y, i) => L(c, X0, y, X1, y, fk, [11, 6, 15][i])); L(c, X0 + 55, 470, X1 - 55, 470, fk, 4); c.fillStyle = al('#dfe8ff', 0.1); c.fillRect(X0, EY, X1 - X0, GY - EY);
  // salji atas bumbung
  M(c, [[X0 + 96, TY + 6], [X0 + 130, TY - 24], [700, TY - 34], [900, TY - 27], [1120, TY - 36], [X1 - 130, TY - 25], [X1 - 94, TY + 6], [1000, TY + 10]], '#dbe5ff'); N(7, (i) => { const u = 0.1 + i * 0.13, x = lp(X0 + 110, X1 - 110, u); M(c, [[x - 46, TY + 4], [x + 46, TY + 4], [x + 36 - (6 - i) * 4, TY + 40 + (i * 13) % 26], [x - 20 - (3 - i) * 4, TY + 32]], al('#dbe5ff', 0.92)); }); M(c, [[X0 - 30, GY + 22], [X0 + 60, GY - 12], [X0 + 260, GY + 4], [980, GY - 2], [X1 - 200, GY + 6], [X1 - 40, GY - 14], [X1 + 40, GY + 22], [980, GY + 36]], '#b9c8f0');
  // wap dari cerobong
  R(c, 1200, 300, 40, 90, '#39406a', 4); E(c, 1220, 300, 26, 9, '#dbe5ff'); N(15, (i) => { const k = fr(t * 2 + i / 15), x = 1220 + 190 * k * k + 24 * sin(k * 7 + i * 0.0 + TAU * t), y = 292 - 290 * k; C(c, x, y, 16 + 62 * k, al(mix('#ffd9a0', '#aebbe8', k * 1.4), 0.26 * ss(0, 0.1, k) * (1 - k))); });
  // salji gugur: tiga kedalaman
  N(330, (i) => { const d = i % 3, v = [2, 3, 4][d], k = fr(t * v + i * 0.7548), x = fr(i * 0.5698) * 2100 - 90 + [18, 34, 54][d] * sin(TAU * (t * 2 + i * 0.37)) + 60 * k, y = -20 + 1120 * k; C(c, x, y, [2.2, 3.8, 6.6][d] * (0.8 + 0.4 * fr(i * 0.31)), al('#f4f7ff', [0.65, 0.8, 0.6][d])); });
};
export const G0553SnowboundGlasshouse = () => <Scene bg={BG} d={DRAW} />;
