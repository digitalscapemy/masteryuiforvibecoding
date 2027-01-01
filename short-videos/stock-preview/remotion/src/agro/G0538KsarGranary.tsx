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
const BG = (c) => { c.fillStyle = LG(c, 0, 0, 0, 760, '#3f8fc4', '#9fd0e0', '#fbe6c0'); c.fillRect(0, 0, W, H); C(c, 420, 210, 76, '#fff4cf'); glow(c, 420, 210, 330, '#fff0c0', 0.55); shadow(c, 'rgba(90,50,20,0.3)', 14, 0, 6, () => { M(c, [[-60, 760], [200, 690], [460, 740], [760, 660], [1060, 730], [1400, 650], [1700, 700], [2000, 660], [2000, 1100], [-60, 1100]], '#e0b27a'); }); shadow(c, 'rgba(90,50,20,0.35)', 16, 0, -4, () => M(c, [[-60, 880], [300, 850], [900, 890], [1500, 850], [2000, 890], [2000, 1150], [-60, 1150]], '#d9a066')); };
const FG = (c) => grain(c, 0.3);
// sel: [x, y, w, h, fasa]
const CELLS = []; [[0, 4], [1, 4], [2, 3], [3, 4], [4, 3], [5, 4], [6, 2]].forEach(([i, n], q) => N(n, (r) => CELLS.push([560 + i * 176, 880 - r * 168 - (i % 2) * 8, 170, 166 + (i % 3) * 6, r, q])));
const DRAW = (c, t) => {
  const sun = 0.5 + 0.5 * wave(t, 1); // bayang menyapu
  CELLS.forEach(([x, y, w, h, r, q], n) => {
    const top = !CELLS.find((o) => o[5] === q && o[4] === r + 1), k = ['#d9a46c', '#e3b37e', '#cf9860', '#deaa74'][(n * 7) % 4]; shadow(c, 'rgba(70,35,10,0.42)', 9, 5, 4, () => { c.beginPath(); c.moveTo(x, y); c.lineTo(x, y - h + 60); if (top) c.bezierCurveTo(x + 6, y - h - 42, x + w - 6, y - h - 42, x + w, y - h + 60); else { c.lineTo(x, y - h - 4); c.lineTo(x + w, y - h - 4); } c.lineTo(x + w, y); c.closePath(); pt(c, LG(c, x, 0, x + w, 0, sh(k, 0.22), k, sh(k, -0.13))); });
    N(3, (i) => L(c, x + 12 + i * 50, y - 14 - (i * 37) % 40, x + 34 + i * 50, y - 14 - (i * 37) % 40, al('#9a6232', 0.35), 3)); 
    const dx = x + w / 2, dw = 56 + (n % 3) * 5, dy = y - 24, dh = 100; const arch = (p, e = 0) => { p.moveTo(dx - dw / 2 - e, dy); p.lineTo(dx - dw / 2 - e, dy - dh + dw / 2); p.arc(dx, dy - dh + dw / 2, dw / 2 + e, PI, 0); p.lineTo(dx + dw / 2 + e, dy); p.closePath(); };
    c.beginPath(); arch(c, 9); pt(c, sh(k, 0.34)); const op = ss(0.0, 0.5, 0.5 + 0.5 * wave(t, 1, -q * 0.07 - r * 0.11) * 1.0 - 0.12); clip(c, (p) => arch(p), () => { c.fillStyle = LG(c, 0, dy - dh, 0, dy, '#3a1f12', '#5f3820'); c.fillRect(dx - 50, dy - dh - 10, 100, dh + 20); R(c, dx - 40, dy - 30, 80, 40, '#e9b94a'); N(12, (i) => C(c, dx - 30 + i * 5.4, dy - 31, 4, '#e9b94a')); N(7, (i) => C(c, dx - 16 + i * 5.4, dy - 10 - (i % 3) * 6, 2.6, '#ffe08a')); });
    const dd = dw * (1 - 0.78 * op), hx = dx - dw / 2, sk = 15 * op; c.beginPath(); c.moveTo(hx, dy); c.lineTo(hx, dy - dh + dw / 2); c.quadraticCurveTo(hx + dd * 0.05, dy - dh - 2, hx + dd * 0.5, dy - dh + 2); c.quadraticCurveTo(hx + dd * 0.95, dy - dh, hx + dd, dy - dh + dw / 2 + sk * 0.4); c.lineTo(hx + dd, dy + sk); c.closePath(); const dk = ['#3f7f9a', '#8a5a34', '#2f6a7f', '#a06a3a'][n % 4]; pt(c, LG(c, hx, 0, hx + dd, 0, sh(dk, 0.15), sh(dk, -0.25 * op)), sh(dk, -0.4), 2.5); N(3, (i) => L(c, hx + dd * (i + 1) / 4, dy - dh + 22, hx + dd * (i + 1) / 4, dy + sk * (i + 1) / 4 - 3, sh(dk, -0.3), 2)); C(c, hx + dd * 0.82, dy - 44, 4, '#e9c46a'); if (r) { N(2, (i) => R(c, x + 18 + i * (w - 60), y - 30, 26, 8, '#7a4a26', 3)); }
  });
  // tangga luar
  N(5, (i) => R(c, 486 - i * 0, 860 - i * 40 + 20, 76 - i * 15, 42, LG(c, 480, 0, 560, 0, '#ecc492', '#d09a62'), 3, al('#9a6232', 0.5), 2));
  // bayang awan lembut menyapu dinding
  clip(c, (p) => CELLS.forEach(([x, y, w, h]) => p.rect(x, y - h + 40, w, h - 40)), () => { c.fillStyle = LG(c, 300 + sun * 900, 0, 1100 + sun * 900, 0, al('#5a2a10', 0), al('#5a2a10', 0.2), al('#5a2a10', 0)); c.fillRect(470, 200, 1400, 700); });
  // pokok palma kertas
  [[250, 900, 1], [1850, 930, 1.15]].forEach(([x, y, s], n) => at(c, x, y, 0, s, () => { M(c, [[-12, 0], [-4, -130], [8, -250], [20, -250], [14, -120], [14, 0]], '#a06a3a'); N(9, (i) => { const a = -PI + i * PI / 8 * 1.0 + 0.04 * wave(t, 2, i * 0.1 + n * 0.3), l = 130; shadow(c, 'rgba(40,30,10,0.35)', 5, 2, 4, () => M(c, [[14, -252], [14 + cos(a) * l * 0.5, -252 + sin(a) * l * 0.5 - 24], [14 + cos(a) * l, -252 + sin(a) * l * 0.55 + 34], [14 + cos(a) * l * 0.52, -252 + sin(a) * l * 0.45 + 6]], i % 2 ? '#5f8a4a' : '#7aa55a')); }); }));
  // layang-layang
  N(9, (i) => { const q = fr(t + i / 9), a = TAU * q, x = 980 + cos(a) * (560 + (i % 3) * 60), y = 170 + sin(a) * 84 + (i % 4) * 16, dir = -sin(a), s = 0.8 + 0.35 * sin(a), fl = wave(t, 14, i * 0.2), hd = atan2(84 * cos(a), -sin(a) * 600); at(c, x, y, abs(hd) > PI / 2 ? hd : hd, s, () => { M(c, [[34, 0], [10, 8], [-22, 4], [-52, 12], [-34, 0], [-52, -12], [-22, -4], [10, -8]], '#22344a'); M(c, [[10, 0], [-2, -26 - 20 * fl], [-34, -54 - 30 * fl], [-14, -14]], '#2f4a66'); M(c, [[10, 0], [-2, 20 - 20 * fl], [-30, 44 - 34 * fl], [-14, 10]], '#1a2a3c'); }); });
};
export const G0538KsarGranary = () => <Scene bg={BG} d={DRAW} fg={FG} />;
