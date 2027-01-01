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
const LD = '#14161c'; const TX = 960;
const SH = (() => { const r = mulberry32(31), o = [], gx = 13, gy = 8, p = (i, j) => [(i / gx) * W + (i % gx ? (sin(i * 7.3 + j * 3.1) * 46) : 0), (j / gy) * H + (j % gy ? cos(i * 4.7 + j * 9.2) * 36 : 0)]; for (let j = 0; j < gy; j++) for (let i = 0; i < gx; i++) { const a = p(i, j), b = p(i + 1, j), d = p(i + 1, j + 1), e = p(i, j + 1), f = (q) => { const x = q.reduce((s, v) => s + v[0], 0) / q.length, y = q.reduce((s, v) => s + v[1], 0) / q.length, ds = hypot(x - 1500, (y - 250) * 1.2); const k = y > 850 ? ['#2f7a4a', '#1f5f4a', '#4f9a4a'][floor(r() * 3)] : ds < 190 ? '#ffe28a' : ds < 380 ? ['#ffc06a', '#f9a65a', '#ffd78a'][floor(r() * 3)] : ['#3f9fb0', '#2f7f9f', '#67bcc0', '#8fd0c4', '#3a6fa0'][floor(r() * 5)]; o.push({q, k, x, y, p: r()}); }; if (r() > 0.45) { f([a, b, d]); f([a, d, e]); } else if (r() > 0.4) { f([a, b, e]); f([b, d, e]); } else f([a, b, d, e]); } return o; })();
const gp = (c, q, k, b, lw = 11) => { const x = q.reduce((s, v) => s + v[0], 0) / q.length, y = q.reduce((s, v) => s + v[1], 0) / q.length; P(c, q, RG(c, x - 20, y - 20, 170, sh(k, cl(0.25 + b, -1, 1)), sh(k, cl(b, -1, 1)), sh(k, cl(b - 0.3, -1, 1))), LD, lw); };
const DRAW = (c, t) => {
  c.fillStyle = LD; c.fillRect(0, 0, W, H); SH.forEach((s) => { const b = 0.16 * wave(t, 1, -(s.x - s.y * 0.5) / 1500) + 0.07 * wave(t, 2, s.p); gp(c, s.q, s.k, b); });
  // pokok jauh
  [[300, 0.9], [560, 0.7], [1420, 0.8], [1720, 1]].forEach(([x, s], i) => { N(4, (m) => { const y = 840 - m * 130 * s, w = (150 - m * 28) * s; gp(c, [[x - w, y], [x, y - 190 * s], [x, y]], '#2b6b57', 0.08 + 0.12 * wave(t, 1, i * 0.2 + m * 0.1), 9); gp(c, [[x, y], [x, y - 190 * s], [x + w, y]], '#1d5148', 0.05 + 0.12 * wave(t, 1, i * 0.2 + m * 0.1 + 0.3), 9); }); gp(c, [[x - 18, 840], [x + 18, 840], [x + 18, 930], [x - 18, 930]], '#7a4a2c', 0, 9); });
  // batang besar
  const r = mulberry32(8); for (let j = 0; j < 9; j++) for (let i = 0; i < 6; i++) { const y0 = j * 120 + (i % 2) * 50 - 40, x0 = TX - 250 + i * 83, k = ['#8a4a2c', '#6f3a24', '#a65c36', '#5c2f20'][floor(r() * 4)]; if (i > 0 && i < 5 && y0 > 150 && y0 < 800) { r(); continue; } gp(c, [[x0, y0 + 10 * sin(i)], [x0 + 83, y0 + 12], [x0 + 83, y0 + 130], [x0 + 6, y0 + 124]], k, 0.05 + 0.1 * wave(t, 1, r()), 9); }
  // muka torehan V
  for (let j = 0; j < 9; j++) { const y = 190 + j * 62; [-1, 1].forEach((s) => { const b = 0.14 * wave(t, 2, -j * 0.11); gp(c, [[TX, y + 92], [TX + s * 164, y], [TX + s * 164, y + 62], [TX, y + 154]], j % 2 ? '#f2b24a' : '#d9822e', b, 8); }); }
  // alur resin mengalir
  N(9, (j) => [-1, 1].forEach((s) => { const k = fr(2 * t + j * 0.31 + (s > 0 ? 0.5 : 0)), x = TX + s * 164 * (1 - k), y = 190 + j * 62 + 92 * k + 22; E(c, x, y, 13, 9, '#fff0b0', LD, 3, s * -0.5); }));
  P(c, [[TX - 15, 250], [TX + 15, 250], [TX + 15, 806], [TX - 15, 806]], LG(c, 0, 250, 0, 806, '#ffb52e', '#ffe08a', '#ff9a1e'), LD, 7); N(7, (i) => { const k = fr(2 * t + i / 7); E(c, TX, 260 + k * 540, 10, 22, al('#fffbe0', 0.95)); });
  const d = fr(2 * t); P(c, [[TX - 70, 800], [TX + 70, 800], [TX + 20, 836], [TX - 20, 836]], '#9fb4bd', LD, 8); E(c, TX, 846 + d * d * 50, 10, 16, '#ffcf5a', LD, 4);
  // cawan
  gp(c, [[TX - 110, 880], [TX - 36, 880], [TX - 36, 1040], [TX - 84, 1040]], '#c2492e', 0.08 * wave(t, 1), 9); gp(c, [[TX - 36, 880], [TX + 38, 880], [TX + 38, 1040], [TX - 36, 1040]], '#e06a3c', 0.08 * wave(t, 1, 0.2), 9); gp(c, [[TX + 38, 880], [TX + 110, 880], [TX + 84, 1040], [TX + 38, 1040]], '#a63a26', 0.08 * wave(t, 1, 0.4), 9); E(c, TX, 880, 110, 24, '#ffb52e', LD, 9); E(c, TX, 880, 60 * d, 12 * d, null, al('#fff6c8', 1 - d), 5);
  P(c, N(5, (i) => [1500 - 1700 + i * 20, 0]), null); const sx = -500 + fr(t) * 3200; c.fillStyle = LG(c, sx, 0, sx + 500, 200, al('#fff', 0), al('#fff6d8', 0.22), al('#fff', 0)); c.fillRect(0, 0, W, H);
};
export const G0444PineResinTap = () => <Scene d={DRAW} />;
