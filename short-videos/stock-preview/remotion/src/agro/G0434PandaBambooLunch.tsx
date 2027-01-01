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
const X = 1290;
const BG = (c) => { c.fillStyle = LG(c, 0, 0, 0, H, '#d8f5e6', '#bdebd4'); c.fillRect(0, 0, W, H); C(c, X, 560, 520, al('#ffffff', 0.35)); const r = mulberry32(6); [[0.35, '#a5dfc2'], [0.7, '#86d0a8']].forEach(([s, k], q) => N(11, (i) => { const x = i * 190 + q * 80 + r() * 50, w = 26 + q * 14; for (let y = 0; y < 900; y += 150) R(c, x, y - 20 + q * 40, w, 144, k, 9); N(4, (m) => { const y = 120 + r() * 600, d = r() > 0.5 ? 1 : -1; [0, 0.5, -0.4].forEach((a) => leaf(c, x + w / 2, y, (d > 0 ? 0 : PI) + a + 0.3 * d, 90 + r() * 40, 13, k)); }); })); c.fillStyle = '#7cc79c'; c.fillRect(0, 900, W, 180); E(c, X, 905, 900, 50, '#7cc79c'); E(c, X, 985, 400, 40, '#5fae83'); N(28, (i) => { const x = i * 72 + r() * 30, y = 905 + r() * 20; [-0.4, 0, 0.4].forEach((a) => leaf(c, x, y, -PI / 2 + a, 34, 7, '#64b489')); }); };
const K = '#2a2d3a';
const DRAW = (c, t) => {
  const chew = abs(sin(TAU * 4 * t)), bl = max(pulse(t, 0.3, 0.013), pulse(t, 0.78, 0.013)), tilt = 0.035 * wave(t, 1), nod = 5 * sin(TAU * 8 * t), ear = (p) => 0.18 * (pulse(t, p, 0.02) - pulse(t, p + 0.05, 0.02)) , bite = fr(2 * t), short = ss(0.05, 0.9, bite) * 70 * (1 - ss(0.93, 1, bite));
  // badan
  E(c, X, 800, 290, 250, '#fffdf7'); M(c, [[X - 250, 690], [X - 120, 610], [X + 120, 610], [X + 250, 690], [X + 200, 760], [X, 720], [X - 200, 760]], K); E(c, X - 190, 975, 150, 88, K, null, 0, -0.12); E(c, X + 190, 975, 150, 88, K, null, 0, 0.12); [-1, 1].forEach((s) => { E(c, X + s * 232, 972, 62, 66, '#5a5f78'); E(c, X + s * 232, 986, 30, 24, '#f7b7bd'); N(3, (i) => C(c, X + s * 232 + (i - 1) * 32, 944 + abs(i - 1) * 8, 11, '#f7b7bd')); });
  at(c, X, 560, tilt, 1, () => {
    [-1, 1].forEach((s) => at(c, s * 200, -210, s * (0.1 + ear(s > 0 ? 0.2 : 0.6)), 1, () => { C(c, 0, 0, 86, K); C(c, 0, 8, 44, '#5a5f78'); }));
    E(c, 0, 0, 290, 250, '#fffdf7'); E(c, 0, 120, 210, 110, al('#e6efe6', 0.6)); E(c, 0, 90 + chew * 6, 170, 110, '#fffdf7');
    [-1, 1].forEach((s) => { E(c, s * 118, -14, 70, 84, K, null, 0, s * 0.5); C(c, s * 108, -10, 42, '#ffffff'); if (bl > 0.5) { C(c, s * 108, -10, 44, K); c.beginPath(); c.arc(s * 108, -18, 28, 0.3, PI - 0.3); pt(c, null, '#ffffff', 8); } else { C(c, s * 106 + 5 * wave(t, 1), -8, 30, '#1b1d27'); C(c, s * 106 - 9 + 5 * wave(t, 1), -20, 11, '#fff'); C(c, s * 106 + 11 + 5 * wave(t, 1), 4, 5, '#fff'); } E(c, s * 190, 80, 42, 26, al('#ff9fa8', 0.6)); });
    M(c, [[-34, 48], [0, 38], [34, 48], [14, 74], [-14, 74]], K); E(c, -10, 50, 9, 5, '#8a8fa8'); L(c, 0, 74, 0, 92, K, 8); const m = 10 + 24 * chew; E(c, -4, 108 + m * 0.3, 42, m, '#8a3346', K, 8); E(c, -4, 118 + m * 0.5, 24, m * 0.45, '#f58a98'); });
  // buluh dipegang
  at(c, X - 10, 690 + nod * 0.5, -0.42 + 0.02 * wave(t, 4), 1, () => { const l0 = -40 + 0, l1 = -560 + short * 0.2; N(4, (i) => { const x = 20 - short - i * 128 + (i === 0 ? 0 : 0); R(c, x - 124, -28, 122, 56, '#9bd45a', 12, '#4d8f3a', 7); R(c, x - 116, -20, 104, 12, '#d0f09a', 6); R(c, x - 128, -34, 12, 68, '#4d8f3a', 6); }); [[-0.9, 130], [-2.3, 140], [2.5, 120], [-1.6, 150], [1.2, 110]].forEach(([a, l], i) => { const q = a + 0.1 * wave(t, 3, i * 0.2), x = -500 - short + i * 20; leaf(c, x, 0, q, l + 12, 26, '#4d8f3a'); leaf(c, x + cos(q) * 5, sin(q) * 5, q, l, 19, i % 2 ? '#74c25a' : '#9bd45a', '#d0f09a'); }); });
  [-1, 1].forEach((s) => { const px = X + (s < 0 ? -190 : -40), py = s < 0 ? 790 : 726; M(c, [[X + s * 235, 660], [X + s * 270, 790], [px + 30, py + 74], [px - 40, py + 40], [px - 30, py - 34], [px + 40, py - 40], [X + s * 130, 690]], K); N(3, (i) => C(c, px - 34 + i * 4, py - 20 + i * 27, 15, '#42465a')); });
  N(8, (i) => { const k = fr(4 * t + i / 8), s = i % 2 ? 1 : -1; C(c, X - 10 + s * (30 + k * 70 + (i % 3) * 12), 690 + k * k * 190 - 40 * sin(PI * k), 7 * (1 - k * 0.5), al('#8bc94f', 1 - k)); });
  N(7, (i) => { const k = fr(t + i / 7), x = 120 + i * 270 + 50 * sin(TAU * (k + i * 0.3)); at(c, x, -60 + k * 1000, TAU * k * 2 + i, [1, 0.5 + 0.5 * abs(sin(TAU * k * 2))], () => leaf(c, -26, 0, 0, 52, 10, al('#6fc07a', 0.9))); });
};
export const G0434PandaBambooLunch = () => <Scene bg={BG} d={DRAW} />;
