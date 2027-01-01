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
const HZ = 590;
const SC = (c, t) => { c.fillStyle = LG(c, 0, 0, 0, HZ, '#f4b9ad', '#f9d4bd', '#fdeccf'); c.fillRect(0, 0, W, HZ + 4); C(c, 560, 420, 78, '#fff6dd'); glow(c, 560, 420, 330, '#fff0cf', 0.7); M(c, [[-60, 540], [180, 420], [420, 470], [700, 360], [960, 470], [1250, 380], [1560, 450], [1980, 370], [1980, 660], [-60, 660]], '#d9a9a4'); M(c, [[-60, 580], [260, 500], [620, 545], [1000, 480], [1380, 540], [1980, 470], [1980, 680], [-60, 680]], '#b3a295'); M(c, [[-60, 592], [300, 560], [800, 576], [1300, 552], [1980, 568], [1980, 680], [-60, 680]], '#8f9f84'); N(30, (i) => { const x = i * 68, h = 26 + (i * 37) % 36; E(c, x, 582 - h * 0.3, 30, h, i % 2 ? '#7f9276' : '#8a9c7e'); }); N(3, (i) => { const x = fr(t + i / 3) * 2700 - 400; at(c, x, 556 + i * 8, 0, [1, 0.12], () => glow(c, 0, 0, 340, '#fff4ea', 0.75 * sin(PI * fr(t + i / 3)))); }); };
const BARGE = (c, t, by) => at(c, 1130, HZ + 52 + by, 0.006 * wave(t, 1, 0.2), 1, () => { const w = 380, h = 150; P(c, [[-w - 70, 0], [w + 70, 0], [w + 30, 58], [-w - 30, 58]], '#a8604f'); P(c, [[-w - 70, 0], [w + 70, 0], [w + 60, 15], [-w - 60, 15]], '#c98070'); N(9, (i) => C(c, -w + i * w / 4, 36, 7, '#7a4338')); R(c, -w - 58, -14, w * 2 + 116, 15, '#f4e2cc', 4);
  N(4, (b) => { const x0 = -w + b * w / 2, bw = w / 2, rh = 74; P(c, [[x0, -14], [x0, -h], [x0 + bw / 2, -h - rh], [x0 + bw, -h], [x0 + bw, -14]], LG(c, 0, -h - rh, 0, 0, '#fff3dc', '#e9efd9', '#cfe0c4')); N(5, (i) => { const px = x0 + 19 + i * (bw - 38) / 4, hh = 70 + 30 * sin(i * 2 + b * 1.7); N(5, (m) => leaf(c, px, -15, -PI / 2 + (m - 2) * 0.42 + 0.05 * wave(t, 2, i * 0.13 + b * 0.2), hh, 11, ['#6f9a70', '#89b084', '#5a8562'][(m + i) % 3])); if ((i + b) % 2) N(3, (m) => C(c, px + (m - 1) * 11, -40 - m * 15, 6.5, '#e07a68')); }); N(4, (i) => { const u = i / 3, xx = x0 + u * bw; L(c, xx, -14, xx, -h - rh * (1 - abs(u - 0.5) * 2), '#fffaf0', i % 3 ? 3.5 : 7); }); L(c, x0, -h, x0 + bw, -h, '#fffaf0', 6); L(c, x0, -h * 0.55, x0 + bw, -h * 0.55, '#fffaf0', 3.5); P(c, [[x0, -h], [x0 + bw / 2, -h - rh], [x0 + bw, -h]], null, '#fffaf0', 8, true); P(c, [[x0 + bw * 0.14, -h + 10], [x0 + bw * 0.3, -h + 10], [x0 + bw * 0.16, -30], [x0 + bw * 0.06, -30]], al('#fff', 0.35)); }); R(c, w + 14, -96, 11, 86, '#7a4338'); c.fillStyle = '#e07a68'; M(c, [[w + 25, -94], [w + 54, -90 + 5 * wave(t, 3)], [w + 84, -84 + 9 * wave(t, 3, -0.15)], [w + 56, -70 + 5 * wave(t, 3)], [w + 25, -66]], '#e07a68'); });
let OF;
const DRAW = (c, t) => {
  const by = 7 * wave(t, 1); OF ??= mk(W, H, 1); const o = OF; o.clearRect(0, 0, W, H); SC(o, t); BARGE(o, t, by);
  c.save(); c.beginPath(); c.rect(0, 0, W, HZ + 2); c.clip(); SC(c, t); c.restore();
  // pantulan jalur demi jalur
  for (let y = 0; y < H - HZ; y += 4) { const k = y / (H - HZ), dx = (3 + 24 * k) * sin(y * (0.17 - 0.07 * k) - TAU * 3 * t) * (0.5 + 0.5 * sin(y * 0.041 + TAU * t)) * 0.6, sy = HZ + 104 - y * 1.0 - (y > 104 ? 0 : 0); const src = HZ - y * 0.98 - 1; if (src < 1) { c.fillStyle = '#eab3a4'; c.fillRect(0, HZ + y, W, 5); continue; } c.drawImage(o.canvas, 0, src, W, 4, dx - 30, HZ + y, W + 60, 4.6); }
  // badan tongkang di bawah garis air: pantulan tambahan
  c.save(); c.beginPath(); c.rect(0, HZ + 112, W, 400); c.clip(); ga(c, 0.85, () => at(c, 0, 2 * (HZ + 110) + 2, 0, [1, -1], () => BARGE(c, t, by * 1))); c.restore();
  c.fillStyle = LG(c, 0, HZ, 0, H, al('#f4c4b4', 0.08), al('#c9928f', 0.3), al('#8a6a7a', 0.6)); c.fillRect(0, HZ, W, H - HZ);
  for (let i = 0; i < 46; i++) { const k = fr(i * 0.618), y = HZ + 116 + k * 360, x = fr(i * 0.377 + t * (i % 2 ? 1 : -1)) * 2200 - 140, w = 40 + 130 * k; L(c, x - w, y, x + w, y, al(i % 3 ? '#ffe9d6' : '#b07f84', 0.4 * sin(PI * fr(i * 0.377 + t * (i % 2 ? 1 : -1)))), 2 + 3 * k); }
  BARGE(c, t, by); N(4, (i) => { const k = fr(t * 2 + i / 4); E(c, 1130, HZ + 110 + by * 0.5, 440 + 200 * k, 9 + 24 * k, null, al('#fff3e4', 0.6 * (1 - k) * ss(0, 0.15, k)), 3.5); });
  // rumpun mengkuang
  const reed = (x, y, n, s, sd) => N(n, (i) => { const r = fr(sin(i * 12.9 + sd) * 43758), h = (170 + r * 190) * s, b = (22 + 16 * r) * wave(t, 1, i * 0.05 + sd * 0.1) + 8 * wave(t, 3, i * 0.1) + (r - 0.5) * 60, xx = x + (i - n / 2) * 15 * s; M(c, [[xx - 5 * s, y], [xx + b * 0.3 - 4 * s, y - h * 0.5], [xx + b, y - h], [xx + b * 0.3 + 4 * s, y - h * 0.5], [xx + 6 * s, y]], ['#5f7a5c', '#4c6650', '#789070'][i % 3]); if (i % 3 === 0) { at(c, xx + b * 0.9, y - h * 0.94, 0.004 * b * 2, s, () => { R(c, -8, -62, 16, 62, '#7a4a3a', 8); L(c, 0, -62, 0, -86, '#7a4a3a', 4); }); } }); reed(150, 1100, 24, 1.15, 3); reed(1800, 1100, 20, 1.1, 8); reed(520, 1110, 9, 0.72, 5);
};
export const G0570LakeGreenhouseBarge = () => <Scene d={DRAW} />;
