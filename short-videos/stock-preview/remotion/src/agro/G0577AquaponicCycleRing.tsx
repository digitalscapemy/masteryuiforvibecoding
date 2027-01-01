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
const X = 960, Y = 540, RR = 350, BL = '#2f8fd8', OG = '#f28a3a', GN = '#4fae5a';
const BG = (c) => { c.fillStyle = RG(c, X, Y, 1150, '#ffffff', '#f4f8fa', '#dfe9ee'); c.fillRect(0, 0, W, H); C(c, X, Y, 520, null, al('#b9cbd6', 0.3), 2); N(60, (i) => at(c, X, Y, i * TAU / 60, 1, () => L(c, 505, 0, i % 5 ? 514 : 524, 0, al('#8fa9b9', 0.5), 3))); C(c, X, Y, 205, '#eaf2f6'); };
const DRAW = (c, t) => {
  const A = [-PI / 2, -PI / 2 + TAU / 3, -PI / 2 + 2 * TAU / 3], K = [BL, OG, GN]; // ikan, bakteria, sayur
  N(3, (i) => { const a0 = A[i] + 0.44, a1 = A[i] + TAU / 3 - 0.5; c.lineCap = 'butt'; N(40, (m) => { c.beginPath(); c.arc(X, Y, RR, lp(a0, a1, m / 40), lp(a0, a1, (m + 1.15) / 40)); pt(c, null, mix(K[i], K[(i + 1) % 3], m / 39), 50); }); c.lineCap = 'round'; const k = K[(i + 1) % 3]; at(c, X, Y, a1, 1, () => P(c, [[RR - 50, -6], [RR + 50, -6], [RR, 62]], k)); });
  // zarah mengalir sepanjang cincin
  N(72, (i) => { const u = fr(t + i / 72), a = -PI / 2 + u * TAU, s = floor(u * 3), v = u * 3 - s; if (v < 0.2 || v > 0.77) return; const o = min(1, min(v - 0.2, 0.77 - v) * 16), r = RR + 15 * sin(i * 2.4), sz = 5 + (i % 3) * 2; const x = X + cos(a) * r, y = Y + sin(a) * r; ga(c, o, () => { if (s === 0) { C(c, x, y, sz + 1, '#fff'); } else if (s === 1) { P(c, [[x, y - sz * 1.4], [x + sz * 1.3, y + sz], [x - sz * 1.3, y + sz]], '#fff'); } else { M(c, [[x, y - sz * 1.6], [x + sz, y + sz * 0.3], [x, y + sz * 1.2], [x - sz, y + sz * 0.3]], '#fff'); } }); });
  const node = (i, f) => { const x = X + cos(A[i]) * RR, y = Y + sin(A[i]) * RR; shadow(c, 'rgba(50,80,100,0.3)', 24, 0, 10, () => C(c, x, y, 146, '#ffffff')); clip(c, (p) => p.arc(x, y, 128, 0, TAU), () => at(c, x, y, 0, 1, f)); C(c, x, y, 128, null, K[i], 12); };
  node(0, () => { c.fillStyle = LG(c, 0, -130, 0, 130, '#bfe6fa', '#5fb5ea'); c.fillRect(-130, -130, 260, 260); N(9, (i) => { const k = fr(2 * t + i * 0.618); C(c, -90 + i * 22, lp(130, -130, k), 4 + (i % 3) * 2, null, al('#fff', 0.8), 2.5); }); N(4, (i) => { const a = TAU * (t * 1 + i / 4), d = i % 2 ? -1 : 1, x = d * lp(-215, 215, fr(t * 2 + i * 0.27)), y = -62 + i * 42; at(c, x, y, 0.05 * wave(t, 3, i * 0.2), [d * 0.84, 0.84], () => { const w = 9 * sin(TAU * (12 * t + i * 0.3)); M(c, [[-42, 0], [-74, -24 + w], [-64, w * 0.5], [-74, 24 + w]], '#2a6a94'); M(c, [[52, 2], [26, -24], [-14, -24], [-50, 0], [-14, 20], [26, 20]], LG(c, 0, -24, 0, 22, '#3f84b0', '#8fc0dc', '#e9f4fa')); M(c, [[24, -24], [0, -41], [-32, -23]], '#2a6a94'); N(4, (m) => L(c, -24 + m * 13, -17, -26 + m * 13, 10, al('#2a6a94', 0.35), 4)); M(c, [[12, 2], [-4, 12 + w * 0.4], [-6, -2]], '#2a6a94'); C(c, 34, -5, 4.6, '#16344a'); }); }); });
  node(1, () => { c.fillStyle = LG(c, 0, -130, 0, 130, '#ffe9cf', '#ffc890'); c.fillRect(-130, -130, 260, 260); N(11, (i) => { const x = -84 + (i % 3) * 84 + (floor(i / 3) % 2) * 34 - 17 + 12 * wave(t, 1, i * 0.3), y = -96 + floor(i / 3) * 62 + 12 * wave(t, 1, i * 0.47), a = i * 1.3 + 0.35 * wave(t, 2, i * 0.2), k = ['#f28a3a', '#e9653a', '#f2b03a'][i % 3]; at(c, x, y, a, 1, () => { N(5, (m) => M(c, [[-18 + m * 9, 12], [-20 + m * 9 + 4 * sin(TAU * 8 * t + m), 22]], null, sh(k, -0.2), 3, true)); R(c, -31, -14, 62, 28, k, 14); E(c, -6, -6, 15, 4, al('#fff', 0.6)); C(c, 12, 2, 4, sh(k, -0.35)); C(c, -12, 4, 3, sh(k, -0.35)); }); }); });
  node(2, () => { c.fillStyle = LG(c, 0, -130, 0, 130, '#eaf9dd', '#bfe6ac'); c.fillRect(-130, -130, 260, 260); c.fillStyle = '#6fc0e6'; c.fillRect(-130, 70, 260, 70); R(c, -130, 52, 260, 24, '#ffffff'); [-74, 0, 74].forEach((x, j) => { N(5, (m) => M(c, [[x + (m - 2) * 5, 74], [x + (m - 2) * 9 + 4 * wave(t, 2, m * 0.1 + j * 0.2), 98], [x + (m - 2) * 11 + 7 * wave(t, 2, m * 0.1 + j * 0.2 - 0.1), 126]], null, '#fff', 3.5, true)); const g = 1 + 0.06 * wave(t, 1, j * 0.33); N(9, (m) => { const a = -PI / 2 + (m - 4) * 0.36; leaf(c, x, 54, a + 0.04 * wave(t, 2, m * 0.1 + j * 0.2), (92 - abs(m - 4) * 5) * g, 21, ['#5fbf5a', '#86d46a', '#3fa04f'][m % 3], al('#f0ffe0', 0.8)); }); }); });
  // tengah: titis air berdenyut
  const s = 1 + 0.04 * wave(t, 2); N(2, (i) => { const k = fr(2 * t + i / 2); C(c, X, Y, 90 + 105 * k, null, al(BL, 0.45 * (1 - k)), 5); }); at(c, X, Y + 8, 0, s, () => { M(c, [[0, -96], [24, -44], [56, 10], [44, 62], [0, 82], [-44, 62], [-56, 10], [-24, -44]], LG(c, -50, -80, 50, 80, '#8fd0f6', BL)); M(c, [[-32, 14], [-26, 44], [-4, 58]], null, al('#fff', 0.85), 10, true); leaf(c, 2, 46, -1.0, 62, 17, '#c9f2b0', '#6fbf5a'); });
};
export const G0577AquaponicCycleRing = () => <Scene bg={BG} d={DRAW} />;
