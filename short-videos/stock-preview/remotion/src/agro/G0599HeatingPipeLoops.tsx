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
const PW = 320, PH = 180; let CB;
const DRAW = (c, t0) => {
  const t = floor(t0 * 120 + 0.001) / 120; pix(c, PW, PH, (g) => { const r = (x, y, w, h, k) => { g.fillStyle = k; g.fillRect(floor(x), floor(y), floor(w), floor(h)); };
    // langit malam berjalur
    ['#141a3c', '#1b2450', '#243064', '#2f3f7a', '#3f5490'].forEach((k, i) => { r(0, i * 24, PW, 26, k); if (i) for (let x = 0; x < PW; x += 2) r(x + (i % 2), i * 24 - 1, 1, 1, k); }); N(44, (i) => { const on = sin(TAU * (2 * t + i * 0.37)) > -0.4; r(fr(i * 0.618) * PW, fr(i * 0.377) * 84, 1, 1, on ? '#f4f0d0' : '#6a78b0'); }); N(9, (dy) => { const w = [5, 9, 11, 11, 11, 11, 11, 9, 5][dy]; r(274 - w / 2, 16 + dy, w, 1, '#f4f0d0'); }); r(271, 19, 2, 2, '#d4cfa8'); r(276, 22, 1, 1, '#d4cfa8');
    // bukit salji + pokok
    for (let x = 0; x < PW; x++) { const h = floor(104 + 7 * sin(x * 0.03 + 1) + 4 * sin(x * 0.071)); r(x, h, 1, 80, '#8fa4d4'); r(x, h, 1, 2, '#c9d6f2'); } N(15, (i) => { const x = 6 + i * 22, y = 106 + (i * 7) % 9; N(4, (k) => { const w = 11 - k * 2; r(x - w / 2, y - k * 4, w, 4, k % 2 ? '#1f4a4a' : '#193f42'); r(x - w / 2, y - k * 4, 3, 1, '#dfe8fa'); }); });
    r(0, 132, PW, 48, '#e6edfa'); for (let x = 0; x < PW; x += 2) r(x, 131, 1, 1, '#e6edfa');
    // keratan tanah
    r(0, 150, PW, 30, '#6a4632'); r(0, 150, PW, 2, '#8f6244'); N(70, (i) => r(fr(i * 0.618) * PW, 154 + fr(i * 0.377) * 24, 2, 1, i % 2 ? '#8a5f42' : '#4f3324'));
    // rumah kaca
    const X0 = 84, X1 = 300, EY = 78, GY = 150; r(X0, EY, X1 - X0, GY - EY, '#2f7f78'); N(5, (b) => { const x = X0 + b * 43.2, w = 43; for (let y = 0; y < 17; y++) { const ww = floor(w * y / 17); r(x + (w - ww) / 2, EY - 17 + y, ww, 1, '#37908a'); } }); r(X0, EY + 30, X1 - X0, GY - EY - 30, '#3f9a8a'); for (let x = X0; x < X1; x += 2) r(x, EY + 29, 1, 1, '#3f9a8a'); const wm = 0.5 + 0.5 * sin(TAU * 2 * t); N(5, (b) => { const x = X0 + 10 + b * 43; r(x, EY - 2, 22, 2, '#f7e6a0'); for (let y = 0; y < 26; y++) for (let q = (y % 2); q < 24 + y; q += 4) r(x + 11 - (24 + y) / 2 + q, EY + y, 1, 1, wm > 0.5 ? '#8fd0a0' : '#6fbf98'); });
    // tanaman: 6 baris
    const cr = [102, 136, 170, 204, 238, 272]; cr.forEach((x, i) => { const s = Math.round(1.4 * sin(TAU * (2 * t + i * 0.13))); r(x - 9, 140, 18, 8, '#a8603f'); r(x - 10, 139, 20, 2, '#c97f55'); r(x - 8, 138, 16, 1, '#4f3324'); for (let h = 0; h < 46; h++) { const sx = Math.round(s * h / 46); r(x + sx, 137 - h, 1, 1, '#1f6a3a'); if (h % 6 === 2) { const d = (h / 6 | 0) % 2 ? 1 : -1, l = 9 - (h / 12 | 0); r(x + sx + (d > 0 ? 1 : -l), 136 - h, l, 2, '#3fae52'); r(x + sx + (d > 0 ? 1 : -l), 136 - h, l, 1, '#6fd06a'); r(x + sx + (d > 0 ? l - 2 : -l), 138 - h, 2, 1, '#3fae52'); r(x + sx + (d > 0 ? -5 : 1), 134 - h, 5, 2, '#2f9446'); } } [[-5, 118], [4, 110], [-4, 103], [5, 125], [3, 98]].forEach(([dx, y], q) => { r(x + dx - 1 + s * 0.5, y, 4, 4, (q + i) % 3 ? '#e8443a' : '#f2a03a'); r(x + dx - 1 + s * 0.5, y, 1, 1, '#ffd0b0'); }); });
    // rangka
    r(X0 - 2, EY - 1, X1 - X0 + 4, 2, '#eaf6f2'); N(6, (b) => { const x = X0 + b * 43.2; r(x - 1, EY, 2, GY - EY, '#eaf6f2'); }); N(5, (b) => { const x = X0 + b * 43.2; for (let y = 0; y < 18; y++) { const o = floor(21.5 * y / 17); r(x + 21 - o, EY - 17 + y, 2, 1, '#eaf6f2'); r(x + 21 + o, EY - 17 + y, 2, 1, '#eaf6f2'); if (y < 8) { r(x + 21 - o, EY - 19 + y, 3, 2, '#ffffff'); r(x + 21 + o, EY - 19 + y, 3, 2, '#ffffff'); } } });
    // dandang
    r(20, 92, 58, 58, '#8f3a34'); N(7, (j) => N(6, (i) => r(21 + i * 10 + (j % 2) * 5 - 3, 94 + j * 8, 8, 6, (i + j) % 3 ? '#a84a40' : '#b9584a'))); r(14, 84, 70, 8, '#dfe8fa'); r(16, 90, 66, 3, '#5f2a2a'); r(28, 60, 12, 26, '#7a342f'); r(26, 58, 16, 4, '#dfe8fa'); r(36, 106, 28, 34, '#3a3f52'); r(38, 108, 24, 30, '#565d75'); r(41, 118, 18, 16, '#1f1418'); const fl = floor(t * 60) % 6; for (let x = 0; x < 16; x++) { const h = 5 + Math.round(4 * abs(sin(x * 0.9 + fl * 1.3)) + 3 * abs(sin(x * 0.4 - fl * 2.1))); r(42 + x, 133 - h, 1, h, '#f2642f'); r(42 + x, 133 - floor(h * 0.65), 1, floor(h * 0.65), '#ffb03a'); r(42 + x, 133 - floor(h * 0.3), 1, floor(h * 0.3), '#ffeaa0'); } r(43, 111, 14, 4, '#1f2434'); N(3, (q) => r(44 + q * 4, 112, 3, 2, sin(TAU * (3 * t - q / 3)) > 0 ? '#7fe08a' : '#3a5a4a'));
    N(9, (i) => { const k = fr(2 * t + i / 9), s = 3 + floor(k * 8); ga(g, 1 - k > 0.5 ? 0.85 : 0.45, () => r(31 + 20 * k * k + 2 * sin(k * 9 + i), 56 - 50 * k, s, s * 0.7, '#b9c4e6')); });
    // paip gelung lantai: laluan piksel
    const pth = []; const go = (x1, y1) => { let [x, y] = pth[pth.length - 1]; while (x !== x1 || y !== y1) { x += Math.sign(x1 - x); y += x === x1 && pth[pth.length - 1][0] === x1 ? Math.sign(y1 - y) : 0; pth.push([x, y]); } }; pth.push([62, 144]); go(86, 144); go(86, 158); for (let i = 0; i < 6; i++) { const x = cr[i] + 11; go(x - 3, 158); go(x - 3, 145); go(x + 3, 145); go(x + 3, 158); } go(292, 158); go(292, 170); go(50, 170); go(50, 150); const n = pth.length; pth.forEach(([x, y]) => r(x - 2, y - 2, 5, 5, '#2a1f2a')); pth.forEach(([x, y], i) => { const u = i / n, hot = 1 - u, pu = sin(TAU * (u * 9 - 6 * t)) > 0.55; r(x - 1, y - 1, 3, 3, pu ? pal(['#fff0b0', '#ffc070', '#b9d0f0'], u) : pal(['#f2542f', '#d9584a', '#8a6a9a', '#4f7fc4'], u)); });
    // haba naik dari gelung
    N(18, (i) => { const k = fr(3 * t + i * 0.618), x = cr[i % 6] + 11 + Math.round(2 * sin(k * 9 + i)), y = 142 - k * 34; if (k < 0.85) { r(x, y, 1, 2, k < 0.4 ? '#ffb060' : '#f7d9a0'); r(x + 1, y - 2, 1, 2, k < 0.4 ? '#ffb060' : '#f7d9a0'); } });
    // salji gugur di luar
    N(120, (i) => { const k = fr((1 + i % 3) * t + i * 0.7548), x = fr(i * 0.5698 + 0.03 * k) * PW, y = k * 134; if (x > X0 - 2 && x < X1 + 2 && y > EY - 19 + 0) return; if (x > 14 && x < 84 && y > 84) return; r(x, y, 1 + (i % 4 === 0), 1 + (i % 4 === 0), '#ffffff'); });
  });
};
export const G0599HeatingPipeLoops = () => <Scene d={DRAW} />;
