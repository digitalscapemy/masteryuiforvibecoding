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
const BG = (c) => { c.fillStyle = LG(c, 0, 0, 0, 800, '#12a5c9', '#5fd0dc', '#d9f5dc'); c.fillRect(0, 0, W, H); M(c, [[-60, 720], [200, 560], [420, 480], [560, 540], [800, 640], [1100, 560], [1380, 420], [1500, 400], [1640, 480], [2000, 640], [2000, 900], [-60, 900]], '#4fb9a9'); M(c, [[-60, 780], [300, 660], [700, 700], [1100, 650], [1500, 690], [2000, 600], [2000, 950], [-60, 950]], '#2fa07a'); };
const DRAW = (c, t) => {
  N(5, (i) => { const x = fr(i / 5 + t * 0 + 0.1) * 2400 - 260 + 90 * wave(t, 1, i * 0.21), y = 110 + (i * 83) % 190, s = 0.7 + (i % 3) * 0.3; at(c, x, y, 0, s, () => { c.fillStyle = al('#ffffff', 0.92); c.beginPath(); c.arc(0, 0, 44, PI / 2, PI * 1.5); c.arc(54, -34, 56, PI, 0); c.arc(140, -6, 50, -PI / 2, PI / 2); c.closePath(); c.fill(); R(c, -2, 14, 142, 30, '#ffffff', 15); }); });
  // teres
  const TR = [['#a6d83a', 700, 26, 0.36, 0.5], ['#7cc43a', 770, 24, 0.3, 2], ['#c4e24a', 840, 22, 0.34, 3.4], ['#56b04a', 912, 20, 0.3, 5], ['#9ad43a', 984, 16, 0.36, 0.2]]; TR.forEach(([k, y, a, f, p], n) => { const e = N(27, (i) => [i * 80 - 60, y + a * sin(i * f + p) + a * 0.45 * sin(i * f * 2.3 + p * 2)]); M(c, [...e, [2060, 1140], [-100, 1140]], k); M(c, e.map(([x, yy]) => [x, yy + 8]), null, '#2f7f3a', 7, true); M(c, e.map(([x, yy]) => [x, yy + 2]), null, '#e9f78a', 5, true); N(70, (i) => { const u = i / 70 * 26, m = floor(u), x = lp(e[m][0], e[m + 1][0], u - m), yy = lp(e[m][1], e[m + 1][1], u - m) + 44 + (i % 2) * 14, b = 7 * wave(t, 2, -x * 0.0012 + n * 0.1); N(3, (q) => M(c, [[x, yy], [x + (q - 1) * 5 + b * 0.4, yy - 12], [x + (q - 1) * 11 + b, yy - 24]], null, al('#2f8a3a', 0.55), 4, true)); }); });
  // palma
  [[90, 840, 1.1], [1830, 800, 1.25], [1700, 760, 0.8]].forEach(([x, y, s], n) => at(c, x, y, 0.02 * wave(t, 1, n * 0.3), s, () => { M(c, [[-11, 0], [-16, -120], [-2, -260], [10, -262], [0, -120], [11, 0]], '#8a5a34'); N(9, (i) => { const a = -PI - 0.25 + i * (PI + 0.5) / 8, l = 140, g = 9 * wave(t, 2, i * 0.13 + n * 0.4); M(c, [[4, -262], [4 + cos(a) * l * 0.55, -262 + sin(a) * l * 0.6 - 26 + g * 0.4], [4 + cos(a) * l, -262 + sin(a) * l * 0.5 + 40 + g], [4 + cos(a) * l * 0.55, -262 + sin(a) * l * 0.5 + 4 + g * 0.4]], i % 2 ? '#1f8f4f' : '#2fae5a'); }); }));
  // pindekan: tiang melengkung, kipas bilah panjang, ekor
  [[1180, 900, 560, 0.72, 5, 0], [1490, 960, 700, 0.95, 4, 0.3], [800, 980, 640, 0.88, 6, 0.6], [470, 1030, 800, 1.15, 3, 0.15]].forEach(([x, y, h, s, sp, p], n) => { const b = 26 * wave(t, 1, p) + 9 * wave(t, 3, p * 2), hx = x + 60 * s + b * s, hy = y - h; M(c, [[x - 11 * s, y + 90], [x - 9 * s, y - h * 0.45], [hx - 6 * s, hy], [hx + 6 * s, hy], [x + 9 * s, y - h * 0.45], [x + 11 * s, y + 90]], '#f2c43a', '#8a5a1f', 4); N(8, (i) => { const u = i / 8, yy = y - h * u, xx = lp(x, hx, u * u); L(c, xx - 9 * s, yy, xx + 9 * s, yy, '#8a5a1f', 5 * s); });
    at(c, hx, hy, 0.03 * wave(t, 2, p), s, () => { // ekor
      L(c, 0, 0, 176, 12, '#8a5a1f', 12); N(6, (i) => { const g = 10 * wave(t, 4, -i * 0.12 + p); M(c, [[150 - i * 9, 10], [206 - i * 9, 30 + i * 16 + g * 0.5], [262 - i * 18, 62 + i * 30 + g], [200 - i * 9, 44 + i * 16]], i % 2 ? '#ff7a3a' : '#ffd23a'); }); R(c, -14, -17, 60, 34, '#c98a2f', 8, '#8a5a1f', 4);
      const a = TAU * sp * t + p * 5 + 0.5; C(c, 0, 0, 196, al('#ffffff', 0.15)); [0.22, 0.11, 0].forEach((lag, gh) => at(c, 0, 0, a - lag, 1, () => { [0, PI].forEach((r) => at(c, 0, 0, r, 1, () => { M(c, [[6, -10], [70, -20], [176, -30], [200, -12], [198, 8], [90, 6], [6, 12]], gh < 2 ? al('#ffffff', 0.25) : LG(c, 0, 0, 200, 0, '#ffe06a', '#ffb52a'), gh < 2 ? null : '#8a5a1f', 4); if (gh === 2) { P(c, [[160, -28], [190, -24], [192, 6], [160, 6]], '#e8432f'); L(c, 30, -6, 150, -12, '#c98a2f', 4); } })); })); C(c, 0, 0, 17, '#e8432f', '#8a5a1f', 4); C(c, -4, -4, 5, '#fff'); });
  });
  // rumput hadapan
  N(60, (i) => { const x = i * 33 - 10, l = 70 + (i * 37) % 60, b = 16 * wave(t, 2, -i * 0.035); M(c, [[x - 8, 1090], [x + b * 0.4, 1090 - l * 0.6], [x + b + (i % 3 - 1) * 14, 1090 - l], [x + 8 + b * 0.4, 1090 - l * 0.55], [x + 9, 1090]], i % 3 ? '#1f8a3f' : '#3fae4a'); });
};
export const G0543PindekanPinwheels = () => <Scene bg={BG} d={DRAW} />;
