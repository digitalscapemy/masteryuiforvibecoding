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
const X = 660, Y = 800;
const BG = (c) => { c.fillStyle = RG(c, X, 700, 1300, '#1b2230', '#0c1018', '#040508'); c.fillRect(0, 0, W, H); c.fillStyle = LG(c, 0, 905, 0, H, '#1a1512', '#070605'); c.fillRect(0, 905, W, 175); E(c, X, 965, 420, 40, al('#000', 0.6)); glow(c, X, 880, 420, '#ff7a2a', 0.16); };
const DRAW = (c, t) => {
  // helaian asap: banyak garis nipis selari
  const flow = (u, s, ph) => { const k = pow(u, 1.25), A = 30 + 330 * k; return [X + ph[0] * 26 * (1 - u) + A * (0.55 * sin(TAU * (u * 1.5 - t + ph[1])) + 0.3 * sin(TAU * (u * 2.6 - 2 * t + ph[2])) * u) + s * (8 + 190 * k) * sin(TAU * (u * 1.1 - t + ph[3])) + 70 * u * u, Y - 66 - u * 820]; };
  [[-1, 0, 0.2, 0.1], [0.6, 0.42, 0.7, 0.55], [1.2, 0.72, 0.1, 0.85]].forEach((ph, b) => { const M1 = 58; for (let m = 0; m < M1; m++) { const s = (m / (M1 - 1)) * 2 - 1, n = 46, e = pow(1 - s * s, 0.6); c.beginPath(); let p = flow(0, s, ph); c.moveTo(...p); const pts = N(n + 1, (i) => flow(i / n, s, ph)); for (let q = 0; q < 4; q++) { const i0 = floor((q * n) / 4), i1 = floor(((q + 1) * n) / 4); c.beginPath(); c.moveTo(...pts[i0]); for (let i = i0; i < i1; i++) c.lineTo((pts[i][0] + pts[i + 1][0]) / 2, (pts[i][1] + pts[i + 1][1]) / 2); c.lineTo(...pts[i1]); pt(c, null, al(['#9fc0e8', '#c7d8f2', '#8fa8d8'][b], [0.2, 0.17, 0.11, 0.045][q] * (0.35 + 0.65 * e) * (1 + (m % 7 === 0 ? 0.9 : 0))), 1.6 + q * 1.3); } } });
  // bekas bara
  c.beginPath(); c.ellipse(X, Y + 30, 190, 40, 0, PI, 0); c.ellipse(X, Y + 30, 190, 40, 0, 0, PI); pt(c, '#0a0706');
  const r = mulberry32(4); N(26, () => { const a = r() * TAU, d = sqrt(r()), x = X + cos(a) * d * 160, y = Y + 24 + sin(a) * d * 26, h = cl(0.5 + 0.4 * wave(t, 1 + floor(r() * 2), r())); glow(c, x, y, 40, '#ff5a14', 0.35 * h); E(c, x, y, 22 + r() * 12, 13 + r() * 5, mix('#2a1612', '#ff7a2a', h * 0.75), null, 0, r() * 3); });
  // cip gaharu
  [[-62, 2, 0.3, 92], [34, -8, -0.5, 104], [70, 16, 0.2, 78], [-10, 14, -0.15, 96], [-20, -26, 0.75, 80]].forEach(([dx, dy, a, l], i) => at(c, X + dx, Y + dy, a, 1, () => { P(c, [[-l / 2, -12], [-l * 0.2, -19], [l * 0.35, -15], [l / 2, 0], [l * 0.3, 14], [-l * 0.35, 15]], LG(c, 0, -18, 0, 16, '#8a5a34', '#4a2a18', '#1d0f0a')); N(4, (q) => L(c, -l * 0.38, -9 + q * 6, l * 0.36, -11 + q * 6.4, al(q % 2 ? '#1a0d08' : '#c08a52', 0.6), 2.4)); L(c, -l * 0.3, 15, l * 0.3, 14, al('#ff6a1e', 0.55 + 0.35 * wave(t, 2, i * 0.2)), 4); }));
  // badan bekas gangsa
  c.beginPath(); c.ellipse(X, Y + 30, 200, 44, 0, 0, PI); c.bezierCurveTo(X - 200, Y + 110, X - 110, Y + 130, X - 60, Y + 136); c.lineTo(X + 60, Y + 136); c.bezierCurveTo(X + 110, Y + 130, X + 200, Y + 110, X + 200, Y + 30); pt(c, LG(c, X - 200, 0, X + 200, 0, '#2c1d0f', '#b98a45', '#f2d08a', '#8a5f2a', '#1f140a')); P(c, [[X - 60, Y + 134], [X + 60, Y + 134], [X + 120, Y + 178], [X - 120, Y + 178]], LG(c, X - 120, 0, X + 120, 0, '#2c1d0f', '#c99a52', '#e9c67c', '#4a3216')); c.beginPath(); c.ellipse(X, Y + 30, 197, 42, 0, 0, TAU); pt(c, null, '#e9c67c', 6); c.beginPath(); c.ellipse(X, Y + 60, 186, 40, 0, 0.3, PI - 0.3); pt(c, null, al('#3a260f', 0.7), 4); N(11, (i) => { const a = 0.35 + (i / 10) * (PI - 0.7); E(c, X + cos(a) * 176, Y + 76 + sin(a) * 36, 8 * sin(a) + 2, 13, '#1a0f07', al('#f2d08a', 0.5), 2); });
};
export const G0448OudSmoke = () => <Scene bg={BG} d={DRAW} />;
