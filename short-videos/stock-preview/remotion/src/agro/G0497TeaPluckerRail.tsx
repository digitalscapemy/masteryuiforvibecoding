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
const CW = 22, CHH = 18, NX2 = Math.ceil(W / CW) + 1, NY2 = Math.ceil(H / CHH) + 1;
const ry = (j, x) => 470 + j * 118 + (62 + j * 5) * sin(x / 330 + 0.6) + 24 * sin(x / 150 + j * 0.2);
const DRAW = (c, t) => {
  t = fr(t + 0.45); const X = lp(-200, W + 200, t), row = 2; const px = small(NX2, NY2, (q) => { q.save(); q.scale(1 / CW, 1 / CHH); q.fillStyle = LG(q, 0, 0, 0, 460, '#f6c9a8', '#fbe9cf'); q.fillRect(0, 0, W, H); C(q, 1500, 190, 104, '#fff6dc'); P(q, [[0, 420], ...N(40, (i) => [i * 50, 350 + 50 * sin(i * 0.22 + 1)]), [W, 620], [0, 620]], '#9cc3a2'); P(q, [[0, 480], ...N(40, (i) => [i * 50, 430 + 30 * sin(i * 0.3 + 3)]), [W, 700], [0, 700]], '#78ad84'); q.fillStyle = '#5b4636'; P(q, [...N(50, (i) => [i * 40, ry(0, i * 40) - 20]), [W, H], [0, H]], '#8a6a4c');
    for (let j = 0; j < 7; j++) { const top = N(50, (i) => { const x = i * 40; const g = j === row ? 16 * ss(0.35, 0.97, fr(t - (x + 200) / (W + 400))) : 16; return [x, ry(j, x) - 10 - g + 7 * wave(t, 1, x / 900 + j * 0.2)]; }), bot = N(50, (i) => [(49 - i) * 40, ry(j, (49 - i) * 40) + 62]); P(q, [...top, ...bot], ['#3f8f56', '#4a9f5c', '#5aae60', '#4a9f5c', '#3f8f56', '#378049', '#2f7342'][j]); P(q, top.map(([x, y]) => [x, y + 7]), null, j === row ? '#b6e06a' : '#8fd06a', 17, true); P(q, top.map(([x, y]) => [x, y + 30]), null, al('#ffffff', 0.1), 12, true); if (j === row) { P(q, N(50, (i) => [i * 40, ry(j, i * 40) + 78]), null, '#e9eef0', 14, true); } }
    const y = ry(row, X), a = atan2(ry(row, X + 30) - ry(row, X - 30), 60); at(q, X, y, a, 1, () => { N(22, (i) => { const k = fr(6 * t + i / 22); R(q, -90 - k * 130, -90 - 130 * sin(PI * k) + (i % 5) * 12, 20, 18, i % 2 ? '#b6e06a' : '#7fc45a'); }); R(q, -190, -150, 130, 120, '#f4efe2'); R(q, -190, -150, 130, 26, '#d9cdb4'); R(q, -60, -130, 170, 92, '#e8573f'); R(q, -60, -130, 170, 26, '#ff8a6a'); R(q, -84, -38, 220, 22, '#3a4650'); N(7, (i) => R(q, -76 + i * 30 + 9 * sin(TAU * 20 * t), -20, 14, 18, '#dfe6ea')); R(q, 20, -190, 20, 66, '#3a4650'); C(q, 30, -200, 20, 0.5 + 0.5 * wave(t, 3) > 0.5 ? '#ffd25e' : '#c9952e'); [-50, 90].forEach((x) => { R(q, x - 10, -20, 20, 80, '#3a4650'); C(q, x, 76, 26, '#3a4650'); C(q, x, 76, 10, '#ffd25e'); }); }); q.restore(); });
  c.fillStyle = '#3a4a3c'; c.fillRect(0, 0, W, H); const pathsL = new Map(); for (let j = 0; j < NY2; j++) for (let i = 0; i < NX2; i++) { const p = px(i, j), k = ((p[0] >> 2) << 12) | ((p[1] >> 2) << 6) | (p[2] >> 2); let a = pathsL.get(k); if (!a) pathsL.set(k, (a = [p[0], p[1], p[2], []])); a[3].push(i, j); }
  const hw = CW / 2, sh3 = CHH * 1.25; pathsL.forEach(([r, g, b, l]) => { c.beginPath(); for (let q = 0; q < l.length; q += 2) c.rect(l[q] * CW - 0.5, l[q + 1] * CHH - 0.5, CW + 1, CHH + 1); c.fillStyle = `rgb(${r * 0.68},${g * 0.68},${b * 0.68})`; c.fill(); }); pathsL.forEach(([r, g, b, l]) => { for (let s = 0; s < 2; s++) { c.beginPath(); for (let q = 0; q < l.length; q += 2) { const x = l[q] * CW, y = l[q + 1] * CHH; if (s === 0) { c.moveTo(x, y - 2); c.quadraticCurveTo(x - 1, y + CHH * 0.8, x + hw, y + sh3 + 4); c.quadraticCurveTo(x + hw * 1.05, y + CHH * 0.5, x + hw * 0.9, y + 1); } else { c.moveTo(x + CW, y - 2); c.quadraticCurveTo(x + CW + 1, y + CHH * 0.8, x + hw, y + sh3 + 4); c.quadraticCurveTo(x + CW - hw * 1.05, y + CHH * 0.5, x + CW - hw * 0.9, y + 1); } c.closePath(); } c.fillStyle = s ? `rgb(${r * 0.84},${g * 0.84},${b * 0.84})` : `rgb(${min(255, r * 1.06 + 6)},${min(255, g * 1.06 + 6)},${min(255, b * 1.06 + 6)})`; c.fill(); } });
};
export const G0497TeaPluckerRail = () => <Scene d={DRAW} />;
