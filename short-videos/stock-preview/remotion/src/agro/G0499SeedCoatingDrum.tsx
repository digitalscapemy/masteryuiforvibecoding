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
const X = 960, Y = 540, RD = 430;
const BG = (c) => { c.fillStyle = LG(c, 0, 0, 0, H, '#f6f8fb', '#e4e9f0', '#ccd4df'); c.fillRect(0, 0, W, H); E(c, X, 1020, 520, 46, RG(c, X, 1020, 520, al('#6f7f95', 0.5), al('#6f7f95', 0))); C(c, X, Y, RD + 62, LG(c, X - 400, Y - 400, X + 400, Y + 400, '#ffffff', '#c4cfdc', '#7f8fa4')); C(c, X, Y, RD + 44, LG(c, X - 400, Y - 400, X + 400, Y + 400, '#8fa0b6', '#dfe6ef', '#ffffff')); C(c, X, Y, RD + 12, RG(c, X - 60, Y - 120, 620, '#dfe7f1', '#aab8ca', '#66768c')); };
const SD = (() => { const r = mulberry32(31); return N(330, (i) => ({p: r(), d: pow(r(), 0.55), q: r(), c: r(), a: r() * 6, s: 0.85 + r() * 0.35, u: r()})); })();
const DRAW = (c, t) => {
  const a0 = TAU * t; c.save(); c.beginPath(); c.arc(X, Y, RD + 12, 0, TAU); c.clip(); N(8, (i) => at(c, X, Y, a0 + i * 0.785, 1, () => { P(c, [[120, -9], [RD + 20, -22], [RD + 20, 22], [120, 9]], LG(c, 0, -22, 0, 22, '#ffffff', '#b9c6d6', '#75869c')); })); N(6, (i) => { c.beginPath(); c.arc(X, Y, 110 + i * 56, 0, TAU); pt(c, null, al('#ffffff', 0.25), 3); });
  // semua biji: naik di dinding kanan-bawah, jatuh melalui tengah (gelung tertutup)
  const seeds = SD.map((s) => { const k = fr(s.p + t * 2), R0 = RD - 22 - (1 - s.d) * 210, aS = 2.55, aE = -0.28; let x, y, ro; if (k < 0.55) { const u = k / 0.55, e = lp(aS, aE, u); x = X + cos(e) * R0; y = Y + sin(e) * R0; ro = -e * 2; } else { const u = (k - 0.55) / 0.45, x0 = X + cos(aE) * R0, y0 = Y + sin(aE) * R0, x1 = X + cos(aS) * R0, y1 = Y + sin(aS) * R0; x = lp(x0, x1, u); y = lp(y0, y1, u) - 210 * u * (1 - u) * (0.7 + 0.8 * s.q) + 260 * u * (1 - u) * (1 - s.d) * 0.9; ro = -aE * 2 + u * 9; } return {...s, x, y, ro: ro + s.a, k}; });
  seeds.sort((m, n) => m.u - n.u).forEach((s) => { const ph = fr(t + s.c), cv = ss(0.0, 0.35, ph) * (1 - ss(0.9, 1, ph)), base = '#e9cf96', hue = s.q > 0.5 ? '#2f6bff' : '#ff4f9a', k = mix(base, hue, cv); E(c, s.x + 6, s.y + 10, 26 * s.s, 15 * s.s, al('#3a4a66', 0.28), null, 0, s.ro); at(c, s.x, s.y, s.ro, s.s, () => { const g = c.createRadialGradient(-8, -7, 1, 0, 0, 30); g.addColorStop(0, sh(k, 0.75)); g.addColorStop(0.35, k); g.addColorStop(1, sh(k, -0.45)); M(c, [[-28, 0], [-14, -15], [10, -16], [27, -4], [26, 6], [8, 16], [-14, 15]], g); }); E(c, s.x - 8, s.y - 8, 7 * s.s, 4 * s.s, al('#fff', 0.55 + 0.4 * cv), null, 0, -0.6); }); c.restore();
  // palang semburan
  R(c, X - 30, -20, 60, 330, LG(c, X - 30, 0, X + 30, 0, '#9fb0c4', '#ffffff', '#8395ac'), 14); R(c, X - 190, 268, 380, 46, LG(c, 0, 268, 0, 314, '#ffffff', '#c4cfdc', '#8395ac'), 23); [-130, 0, 130].forEach((d, i) => { const k0 = i % 2 ? '#ff4f9a' : '#2f6bff'; P(c, [[X + d - 18, 312], [X + d + 18, 312], [X + d + 9, 344], [X + d - 9, 344]], '#66768c'); P(c, [[X + d - 7, 344], [X + d + 7, 344], [X + d + 120, 690], [X + d - 120, 690]], LG(c, 0, 344, 0, 690, al(k0, 0.36), al(k0, 0))); N(34, (m) => { const k = fr(5 * t + m * 0.618), u = fr(m * 0.377 + i * 0.3) * 2 - 1; C(c, X + d + u * 112 * k, 346 + 330 * k, 2.5 + 4 * k, al(k0, 0.75 * (1 - k))); }); });
  c.beginPath(); c.arc(X, Y, RD + 28, 3.5, 4.5); pt(c, null, al('#ffffff', 0.95), 14); c.beginPath(); c.arc(X, Y, RD + 28, 0.5, 1.2); pt(c, null, al('#ffffff', 0.6), 8); N(24, (i) => { const e = a0 + i * TAU / 24; C(c, X + cos(e) * (RD + 53), Y + sin(e) * (RD + 53), 5, '#66768c'); });
};
export const G0499SeedCoatingDrum = () => <Scene bg={BG} d={DRAW} />;
