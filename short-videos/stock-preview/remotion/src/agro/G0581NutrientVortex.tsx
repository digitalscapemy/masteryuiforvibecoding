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
let SW;
const DRAW = (c, t) => {
  const X = 960, Y = 540, RR = 440; c.fillStyle = RG(c, X, Y, 1180, '#3a4152', '#232836', '#12151e'); c.fillRect(0, 0, W, H);
  N(16, (i) => R(c, 40 + (i % 2) * 1690, 70 + floor(i / 2) * 124, 150, 84, al('#8fa0c0', 0.05), 14)); E(c, X + 26, Y + 40, RR + 70, RR + 64, al('#05070c', 0.55));
  C(c, X, Y, RR + 56, LG(c, X - RR, Y - RR, X + RR, Y + RR, '#f4f7fb', '#a9b4c6', '#5f6b80', '#c9d2e0')); C(c, X, Y, RR + 30, '#4a556a'); C(c, X, Y, RR + 20, LG(c, X - RR, Y - RR, X + RR, Y + RR, '#4f5b72', '#aab6c9')); N(12, (i) => { const a = i * TAU / 12 + 0.2; C(c, X + cos(a) * (RR + 43), Y + sin(a) * (RR + 43), 7, '#5f6b80'); });
  // medan warna pusaran pada 300px, kitar 3 jaluran
  const Z = 300; SW ??= mk(Z, Z, 1); const im = SW.createImageData(Z, Z), d = im.data, pl3 = [[226, 34, 140], [24, 190, 222], [248, 186, 48]], A = TAU * t;
  for (let j = 0; j < Z; j++) for (let i = 0; i < Z; i++) { const x = (i + 0.5) / Z * 2 - 1, y = (j + 0.5) / Z * 2 - 1, r = hypot(x, y); if (r > 1.03) continue; const th = atan2(y, x), tw = 5.4 * Math.log(r + 0.09), a = th - tw - A * 1 , wb = 0.55 * sin(3 * th + 7 * r - A * 2) + 0.3 * sin(5 * th - 13 * r + A * 1) + 0.16 * sin(9 * th - tw * 2 - A * 3); const p = a * 3 / 3 + wb * (0.35 + r * 0.5); let s0 = 0, R0 = 0, G0 = 0, B0 = 0; for (let k = 0; k < 3; k++) { const v = pow(0.5 + 0.5 * cos(p - k * TAU / 3), 2.6); s0 += v; R0 += v * pl3[k][0]; G0 += v * pl3[k][1]; B0 += v * pl3[k][2]; } const f = 0.5 + 0.5 * sin(p * 3 + 2.2 * sin(p * 2 + r * 9)), g = 0.5 + 0.5 * sin(a * 9 + 3 * wb + r * 10), lt = 0.76 + 0.22 * f + 0.16 * pow(g, 5), dk = cl(r * 3.1, 0.16, 1) * (1 - 0.34 * pow(r, 8)), wh = pow(g, 9) * 0.34 * r, o = (j * Z + i) * 4; d[o] = lp(R0 / s0 * lt * dk, 255, wh); d[o + 1] = lp(G0 / s0 * lt * dk, 255, wh); d[o + 2] = lp(B0 / s0 * lt * dk, 255, wh); d[o + 3] = 255; }
  SW.putImageData(im, 0, 0); clip(c, (q) => q.arc(X, Y, RR, 0, TAU), () => { c.imageSmoothingEnabled = true; c.imageSmoothingQuality = 'high'; c.drawImage(SW.canvas, X - RR, Y - RR, RR * 2, RR * 2); // benang halus mengikut pusaran
    const sp = (off, r0, r1, n) => N(n, (i) => { const r = lp(r0, r1, i / (n - 1)), a = off + 5.4 * Math.log(r + 0.09) + A; return [X + cos(a) * r * RR, Y + sin(a) * r * RR]; }); N(30, (i) => { const r0 = 0.1 + fr(i * 0.618) * 0.5, p = sp(i * TAU / 30 * 1 + 0.5 * sin(i * 3), r0, r0 + 0.24 + fr(i * 0.377) * 0.24, 14); M(c, p, null, al(i % 3 ? '#ffffff' : ['#ffd6ef', '#d2f9ff', '#fff2c4'][i % 9 / 3 | 0], 0.28), 1.6 + (i % 4) * 1.5, true); });
    // zarah menyedut ke dalam
    N(90, (i) => { const k = fr(2 * t + i * 0.618), r = pow(1 - k, 0.72) * 0.97 + 0.03, a = i * 2.39996 + 5.4 * Math.log(r + 0.09) * 1 + A * 1, x = X + cos(a) * r * RR, y = Y + sin(a) * r * RR, s = (2.6 + (i % 4) * 1.5) * (0.4 + 0.6 * r); ga(c, min(1, k * 8) * min(1, (1 - k) * 6), () => { C(c, x, y, s, al('#ffffff', 0.35), al('#ffffff', 0.9), 1.6); }); });
    c.fillStyle = RG(c, X, Y, 120, '#0a0614', al('#0a0614', 0.6), al('#0a0614', 0)); c.beginPath(); c.arc(X, Y, 120, 0, TAU); c.fill(); c.fillStyle = LG(c, X - RR, Y - RR, X + RR, Y + RR, al('#fff', 0.22), al('#fff', 0), al('#000', 0.24)); c.fillRect(X - RR, Y - RR, RR * 2, RR * 2); });
  c.beginPath(); c.arc(X, Y, RR - 5, 0, TAU); pt(c, null, al('#0a0f1c', 0.45), 12); c.beginPath(); c.arc(X, Y, RR - 24, PI * 1.05, PI * 1.45); pt(c, null, al('#fff', 0.6), 10); c.beginPath(); c.arc(X, Y, RR - 24, PI * 1.5, PI * 1.54); pt(c, null, al('#fff', 0.6), 10);
  // tiga muncung warna
  N(3, (i) => { const a = -PI / 2 + i * TAU / 3 - 0.3, k = `rgb(${pl3[i].join(',')})`, hx = X + cos(a) * (RR + 64), hy = Y + sin(a) * (RR + 64); at(c, hx, hy, a + PI, 1, () => { R(c, -150, -31, 150, 62, LG(c, 0, -31, 0, 31, '#f4f7fb', '#a9b4c6', '#5f6b80'), 12); R(c, -110, -31, 30, 62, k); R(c, 0, -21, 66, 42, LG(c, 0, -21, 0, 21, '#dfe5ee', '#6f7b90'), 7); M(c, [[64, -12], [98, -11 + 3 * wave(t, 6, i * 0.3)], [142, 2], [98, 12 + 3 * wave(t, 6, i * 0.3 + 0.2)], [64, 12]], k); }); });
};
export const G0581NutrientVortex = () => <Scene d={DRAW} />;
