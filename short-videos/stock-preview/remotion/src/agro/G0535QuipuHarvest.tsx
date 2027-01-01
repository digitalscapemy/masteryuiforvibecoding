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
const CL2 = ['#b8442f', '#d99a3c', '#3f6f8f', '#efe3c6', '#6a8a4a', '#7f4a6a', '#c96f3c', '#2f5f5f'];
const BG = (c) => { c.fillStyle = '#6a6058'; c.fillRect(0, 0, W, H); const r = mulberry32(14); let y = -10; for (let j = 0; j < 6; j++) { const h = 170 + r() * 50; let x = -60 - r() * 90; while (x < W) { const w = 190 + r() * 210, q = [[x + 5 + r() * 10, y + 6 + r() * 8], [x + w - 6 - r() * 12, y + 5 + r() * 9], [x + w - 5 - r() * 8, y + h - 6 - r() * 9], [x + 5 + r() * 9, y + h - 6 - r() * 8]], k = ['#a89a8a', '#9a8d7f', '#b5a898', '#8f8376'][floor(r() * 4)]; shadow(c, 'rgba(20,14,10,0.6)', 10, 3, 6, () => M(c, [q[0], [(q[0][0] + q[1][0]) / 2, q[0][1] - 4], q[1], [q[1][0] + 4, (q[1][1] + q[2][1]) / 2], q[2], [(q[2][0] + q[3][0]) / 2, q[2][1] + 4], q[3], [q[0][0] - 4, (q[0][1] + q[3][1]) / 2]], k)); P(c, q, LG(c, x, y, x + w, y + h, al('#fff', 0.2), al('#fff', 0), al('#2a1c12', 0.25))); N(60, () => E(c, x + 14 + r() * (w - 28), y + 14 + r() * (h - 28), 2 + r() * 7, 1 + r() * 4, al(r() > 0.5 ? '#d9cdbd' : '#5f554b', 0.3))); x += w; } y += h; } c.fillStyle = LG(c, 0, 0, W, H, al('#ffdca8', 0.24), al('#000', 0), al('#1a0f08', 0.4)); c.fillRect(0, 0, W, H); };
const FG = (c) => grain(c, 0.3);
const rope = (c, p, k, w) => { const s = p.map(([x, y]) => [x + w * 1.1, y + w * 1.5]); M(c, s, null, al('#1a0f08', 0.35), w * 1.1, true); M(c, p, null, sh(k, -0.45), w, true); M(c, p.map(([x, y]) => [x - w * 0.1, y]), null, k, w * 0.66, true); for (let i = 0; i < p.length - 1; i++) { const [x0, y0] = p[i], [x1, y1] = p[i + 1], d = hypot(x1 - x0, y1 - y0), n = max(1, floor(d / (w * 1.15))), a = atan2(y1 - y0, x1 - x0); for (let q = 0; q < n; q++) { const x = lp(x0, x1, q / n), y = lp(y0, y1, q / n); L(c, x - cos(a + 0.9) * w * 0.38, y - sin(a + 0.9) * w * 0.38, x + cos(a + 0.9) * w * 0.38, y + sin(a + 0.9) * w * 0.38, sh(k, 0.3), w * 0.24); } } };
const DRAW = (c, t) => {
  const mn = (u) => [lp(110, 1810, u), 190 + 70 * sin(PI * u) + 6 * wave(t, 1, u)], N1 = 25; 
  for (let i = 0; i < N1; i++) { const u = (i + 0.7) / (N1 + 0.4), [x, y] = mn(u), k = CL2[(i * 3 + (i % 5 === 0 ? 1 : 0)) % 8], ln = 480 + 130 * sin(i * 1.7) + 70 * cos(i * 0.6), ph = u * 1.2, p = N(13, (m) => { const v = m / 12; return [x + (26 * wave(t, 1, ph - v * 0.35) + 12 * wave(t, 2, ph * 1.4 - v * 0.5)) * pow(v, 1.4) * 1.5 + (i - 12) * 4 * v, y + v * ln]; }); rope(c, p, k, 11); if (i % 4 === 2) { const b = p[4]; rope(c, N(7, (m) => [b[0] + 24 * sin(m * 0.5) + m * 4 + 16 * wave(t, 1, ph - m * 0.08) * m / 6, b[1] + m * 34]), CL2[(i + 5) % 8], 8); }
    // simpulan: turun dari atas ke kedudukan, kekal, naik semula
    N(3, (g) => { const cnt = 1 + ((i * 5 + g * 3) % 4); N(cnt, (q) => { const st = 0.06 + u * 0.34 + g * 0.045 + q * 0.012, d = ss(st, st + 0.09, t) * (1 - ss(0.82 - u * 0.0 - g * 0.02, 0.96 - g * 0.02, t)), v = 0.03 + d * (0.2 + g * 0.24 + q * 0.042), m = v * 12, j = floor(m), f = m - j, X = lp(p[j][0], p[min(12, j + 1)][0], f), Y = lp(p[j][1], p[min(12, j + 1)][1], f); if (d < 0.02) return; E(c, X + 6, Y + 8, 15, 13, al('#1a0f08', 0.4)); [-5.5, 0.5, 6.5].forEach((o, z) => { E(c, X, Y + o, 15 - abs(o) * 0.35, 6.4, sh(k, -0.35), null, 0, -0.3); E(c, X - 1.5, Y + o - 1.2, 12.5 - abs(o) * 0.3, 4.2, sh(k, 0.18), null, 0, -0.3); }); }); }); }
  rope(c, N(25, (i) => mn(i / 24)), '#c9b184', 27); for (let i = 0; i < N1; i++) { const [x, y] = mn((i + 0.7) / (N1 + 0.4)), k = CL2[(i * 3 + (i % 5 === 0 ? 1 : 0)) % 8]; [-7, 0, 7].forEach((d) => { M(c, [[x + d, y - 15], [x + d + 3, y], [x + d, y + 17]], null, sh(k, -0.4), 7.5, true); M(c, [[x + d - 1, y - 14], [x + d + 2, y], [x + d - 1, y + 16]], null, sh(k, 0.15), 4.5, true); }); } [0, 1].forEach((e) => { const [x, y] = mn(e); C(c, x + 5, y + 8, 21, al('#1a0f08', 0.4)); C(c, x, y, 20, '#8a6a44'); C(c, x - 4, y - 5, 9, '#d9b98a'); });
};
export const G0535QuipuHarvest = () => <Scene bg={BG} d={DRAW} fg={FG} />;
