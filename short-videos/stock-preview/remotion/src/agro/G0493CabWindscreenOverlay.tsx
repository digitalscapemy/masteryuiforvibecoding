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
const VX = 960, VY = 430;
const BG = (c) => { c.fillStyle = LG(c, 0, 0, 0, VY, '#2a2350', '#a8487a', '#ff8a5a', '#ffd08a'); c.fillRect(0, 0, W, VY + 4); C(c, 1180, VY - 24, 62, '#fff0c0'); glow(c, 1180, VY - 24, 420, '#ffcf8a', 0.7); N(7, (i) => R(c, 100 + (i * 331) % 1600, 90 + i * 40, 260 + (i * 97) % 300, 8 + i, al('#ffd9b8', 0.25), 8)); P(c, [[0, VY + 4], [0, 392], ...N(40, (i) => [i * 50, 396 - 20 * abs(sin(i * 0.37)) - 8 * sin(i * 1.3)]), [W, 400], [W, VY + 4]], '#3a2350'); };
const FG = (c) => { const k = '#14121f'; // rangka kabin
  P(c, [[0, 0], [W, 0], [W, 46], [0, 46]], k); P(c, [[0, 0], [120, 0], [60, 860], [0, 900]], k); P(c, [[W, 0], [W - 120, 0], [W - 60, 860], [W, 900]], k); P(c, [[0, 860], [420, 810], [1500, 810], [W, 860], [W, H], [0, H]], LG(c, 0, 810, 0, H, '#2a2638', '#14121f', '#0a0912')); P(c, [[420, 810], [1500, 810], [1540, 824], [380, 824]], al('#ff9a6a', 0.35)); L(c, 118, 40, 62, 830, al('#ff9a6a', 0.4), 5); L(c, W - 118, 40, W - 62, 830, al('#ffcf9a', 0.5), 5); };
const DRAW = (c, t) => {
  const zs = N(34, (i) => i), pj = (x, z) => [VX + (x + 0.10 * sin(TAU * t) * 0) / z * 900, VY + 470 / z]; c.fillStyle = LG(c, 0, VY, 0, 830, '#6a3a4a', '#4a2a30', '#2e1a1e'); c.fillRect(0, VY, W, 420);
  const sp = 0.42, off = fr(t * 8) * sp; for (let l = -16; l <= 16; l++) P(c, [pj(l * 0.7 - 0.13, 0.9), pj(l * 0.7 + 0.13, 0.9), pj(l * 0.7 + 0.13, 30), pj(l * 0.7 - 0.13, 30)], '#3a2024');
  for (let i = 33; i >= 0; i--) { const z = 0.95 + i * sp - off + 0.0; if (z < 0.85) continue; const a = ss(15, 9, z); for (let l = -14; l <= 14; l++) { const [x, y] = pj(l * 0.7, z), s = 190 / z; if (x < -120 || x > W + 120) continue; const lit = mix('#1f4a3a', '#ff9a5a', 0.16 + 0.12 * (l > 0 ? 1 : 0)); ga(c, a, () => { [[-2.5, 1], [-0.64, 1], [-1.95, 1.1], [-1.2, 1.1], [-1.57, 1.2]].forEach(([q, m], k) => leaf(c, x, y, q, s * 0.42 * m, s * 0.085, k % 2 ? '#3f7a4a' : k === 4 ? '#6fae5a' : lit)); }); } }
  // hud
  const CY = '#5ff0ff', pu = 0.8 + 0.2 * wave(t, 4); [-0.35, 0.35].forEach((x) => { P(c, [pj(x, 1.25), pj(x, 20)], null, al(CY, 0.2), 18, true); P(c, [pj(x, 1.25), pj(x, 20)], null, al(CY, 0.95 * pu), 5, true); }); P(c, [pj(-0.35, 1.25), pj(0.35, 1.25), pj(0.35, 20), pj(-0.35, 20)], al(CY, 0.1)); N(7, (i) => { const z = 1.3 + ((i + 1 - fr(t * 4)) * 0.95), a = ss(8, 5, z) * ss(1.3, 1.6, z), b = pj(0, z), s = 130 / z; P(c, [[b[0] - s, b[1] + s * 0.3], [b[0], b[1] - s * 0.16], [b[0] + s, b[1] + s * 0.3], [b[0] + s, b[1] + s * 0.52], [b[0], b[1] + s * 0.06], [b[0] - s, b[1] + s * 0.52]], al('#c9fbff', 0.85 * a)); });
  // petak sasaran halangan di kejauhan
  const tx = 640 + 26 * wave(t, 1), b = 58 + 5 * wave(t, 2); [[-1, -1], [1, -1], [1, 1], [-1, 1]].forEach(([m, n]) => P(c, [[tx + m * b, 402 + n * b * 0.5], [tx + m * b, 402 + n * b], [tx + m * b * 0.5, 402 + n * b]], null, '#ffb04a', 5, true)); R(c, tx - 26, 372, 52, 50, '#2a1a3a', 4); P(c, [[tx - 34, 374], [tx, 348], [tx + 34, 374]], '#2a1a3a'); R(c, tx - 50, 312, 74, 10, '#ffb04a', 5);
  c.beginPath(); c.arc(1480, 210, 84, PI * 0.8, PI * 2.2); pt(c, null, al(CY, 0.25), 9); const q = 0.55 + 0.1 * wave(t, 2); c.beginPath(); c.arc(1480, 210, 84, PI * 0.8, PI * (0.8 + 1.4 * q)); pt(c, null, CY, 9); N(5, (i) => R(c, 1446 + i * 16, 228 - i * 7, 10, 14 + i * 7, al(CY, i < 4 ? 0.95 : 0.3 + 0.3 * wave(t, 3)), 3)); R(c, 1436, 268, 88, 9, al(CY, 0.5), 4); N(23, (i) => { const d = i - 11 + 1.2 * wave(t, 1), x = VX + d * 26; L(c, x, 110, x, i % 5 === 1 ? 134 : 124, al(CY, 0.8 * (1 - abs(d) / 13)), 3); }); P(c, [[VX - 11, 146], [VX + 11, 146], [VX, 136]], CY);
};
export const G0493CabWindscreenOverlay = () => <Scene bg={BG} d={DRAW} fg={FG} />;
