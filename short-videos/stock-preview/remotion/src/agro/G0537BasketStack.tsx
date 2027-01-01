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
const CS = 15, NX = 128, NY = 72, KK = {s: '#d9a852', d: '#a8702a', r: '#b8302f', n: '#24406a', g: '#5a7f4a', l: '#efd08a'};
const BG = (c) => { c.fillStyle = '#f3ecdc'; c.fillRect(0, 0, W, H); for (let j = 0; j < NY; j++) for (let i = 0; i < NX; i++) { R(c, i * CS + 2, j * CS + 2, CS - 4, CS - 4, (i + j) % 2 ? '#ece3cf' : '#f0e8d6', 3); } for (let j = 0; j <= NY; j++) for (let i = 0; i <= NX; i++) C(c, i * CS, j * CS, 1.9, '#c4b698'); for (let i = 0; i < NX; i++) { [1, NY - 2].forEach((j, q) => { const m = i % 8; stX(c, i, j, 1, m === 0 || m === 4 ? KK.r : KK.n); if (m < 3) stX(c, i, j + (q ? -1 : 1), 1, KK.n); if (m === 1) stX(c, i, j + (q ? -2 : 2), 1, KK.r); }); } };
function stX(c, i, j, k, col) { const x = i * CS + 2.5, y = j * CS + 2.5, s = (CS - 5) * k; L(c, x, y + CS - 5, x + s, y + CS - 5 - s, sh(col, -0.25), 4.6); L(c, x, y, x + s, y + s, col, 4.6); }
// bentuk: [pusat x, asas y, tinggi, lebar(v) 0 bawah..1 atas, corak]
const BK2 = [[19, 60, 30, (v) => 7 + v * 5 + 1.5 * sin(v * 3), (i, r) => (r % 8 < 2 ? 'r' : r % 8 === 5 ? ((i + r) % 4 < 2 ? 'n' : 'l') : (i + r) % 2 ? 's' : 'd')], [47, 60, 17, (v) => 7 + 8 * sin(v * 2.1), (i, r) => (abs(((i + 40) % 8) - 4) === (r % 5) ? 'n' : (i + r) % 3 ? 's' : 'l')], [80, 60, 40, (v) => 4 + v * 8, (i, r) => (r % 10 > 7 ? 'n' : ((i + 40) >> 1) % 3 === (r >> 1) % 3 ? 'd' : 's')], [108, 60, 23, (v) => 11 - 3.5 * abs(v - 0.45) * 2 * v, (i, r) => (((i + 50) % 6 < 3) === (r % 6 < 3) ? 's' : r > 17 ? 'r' : 'g')]];
const DRAW = (c, t) => {
  BK2.forEach(([cx, by, h, wf, pf], b) => { const q = fr(t + 0.42 + b * 0.13), up = ss(0.02, 0.55, q) * h, dn = ss(0.74, 0.98, q) * h; // jahit naik, kemudian buka dari bawah
    for (let r = 0; r < h; r++) { const w = Math.round(wf(r / h)), k = cl(up - r) * (1 - cl(dn - r)); if (k > 0.02) for (let i = -w; i <= w; i++) { const kk = cl(k * 1.9 - 0.9 * (i + w) / (2 * w + 1)); if (kk > 0.02) stX(c, cx + i, by - r, kk, abs(i) === w || r === 0 ? KK.d : KK[pf(i, r)]); } }
    // tepi + tali + hasil tuaian muncul bila siap
    const rim = win(q, 0.5, 0.6, 0.72, 0.8), W1 = Math.round(wf(1)); if (rim > 0.02) { for (let i = -W1 - 1; i <= W1 + 1; i++) { stX(c, cx + i, by - h, rim, 'r' && KK.r); stX(c, cx + i, by - h - 1, rim, KK.l); } const cr = [['g', 'r'], ['r', 's'], ['l', 'g'], ['r', 'n']][b]; for (let i = -W1 + 1; i < W1; i++) { const hh = 2 + Math.round(2 * abs(sin(i * 0.9 + b))); for (let m = 0; m < hh; m++) stX(c, cx + i, by - h - 2 - m, cl(rim * 2.2 - 0.2 * m - 0.6 * fr(i * 0.37)), KK[cr[(i + m + 40) % 3 ? 0 : 1]]); } } });
  for (let i = 4; i < NX - 4; i++) if (i % 3) stX(c, i, 62, 1, i % 6 === 1 ? KK.g : KK.n); // lantai
  // jarum
  const b = 2, [cx, by, h, wf] = BK2[b], q = fr(t + 0.42 + b * 0.13), up = ss(0.02, 0.55, q) * h, r = min(floor(up), h - 1), w = Math.round(wf(r / h)), nx = (cx - w + fr(up) * (2 * w + 1)) * CS, ny = (by - r) * CS, o = win(q, 0.01, 0.05, 0.52, 0.56); ga(c, o, () => { at(c, nx + 12, ny + 10, -0.7, 1, () => { P(c, [[0, 0], [150, -7], [164, 0], [150, 7]], LG(c, 0, -7, 0, 7, '#fff', '#9aa4ad', '#5a646d')); E(c, 148, 0, 9, 2.4, '#3a4048'); M(c, [[148, 0], [190, 24], [180, 80], [230, 110]], null, KK.r, 4, true); }); });
};
export const G0537BasketStack = () => <Scene bg={BG} d={DRAW} />;
