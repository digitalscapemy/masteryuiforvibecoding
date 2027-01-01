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
const BW = [[560, 330, 190, 3], [1020, 250, 130, 5], [1380, 420, 210, 7], [820, 690, 230, 11], [1220, 800, 150, 13], [430, 800, 140, 17], [1650, 760, 170, 19]];
const mkC = (sd, R0) => { const c = mk(R0 * 2 + 20, R0 * 2 + 20), r = mulberry32(sd), m = R0 + 10; c.translate(m, m); C(c, 0, 0, R0, RG(c, -R0 * 0.3, -R0 * 0.35, R0 * 1.5, '#f2c67a', '#c98436', '#7a4518', '#4a260c')); const IK = al('#3a1c0a', 0.85), sym = [8, 10, 12, 14][sd % 4]; [0.97, 0.9, 0.66, 0.6, 0.34].forEach((k) => C(c, 0, 0, R0 * k, null, IK, 3.5)); N(sym * 4, (i) => at(c, 0, 0, i * TAU / (sym * 4), 1, () => L(c, R0 * 0.9, 0, R0 * 0.97, 0, IK, 3.5))); N(sym, (i) => at(c, 0, 0, i * TAU / sym, 1, () => { const w = R0 * 0.24 * TAU / sym * 1.3; P(c, [[R0 * 0.67, 0], [R0 * 0.78, -w], [R0 * 0.89, 0], [R0 * 0.78, w]], al('#3a1c0a', 0.75)); P(c, [[R0 * 0.73, 0], [R0 * 0.78, -w * 0.45], [R0 * 0.83, 0], [R0 * 0.78, w * 0.45]], '#f2c67a'); })); const v = sd % 3; N(sym, (i) => at(c, 0, 0, (i + 0.5) * TAU / sym, 1, () => { if (v === 0) { M(c, [[R0 * 0.36, 0], [R0 * 0.47, -R0 * 0.07], [R0 * 0.58, 0], [R0 * 0.47, R0 * 0.07]], al('#3a1c0a', 0.7)); } else if (v === 1) { N(4, (q) => { c.beginPath(); c.arc(R0 * 0.35, 0, R0 * (0.05 + q * 0.06), -0.9, 0.9); pt(c, null, IK, 3); }); } else { P(c, [[R0 * 0.36, -R0 * 0.1], [R0 * 0.58, 0], [R0 * 0.36, R0 * 0.1]], null, IK, 4); } })); N(floor(R0 * 2.2), () => { const a = r() * TAU, d = R0 * (0.37 + r() * 0.2), l = 7 + r() * 8; L(c, cos(a) * d, sin(a) * d, cos(a + 0.05) * d + l * 0.5, sin(a + 0.05) * d + l, al('#3a1c0a', 0.28), 2); }); C(c, 0, 0, R0 * 0.3, RG(c, R0 * 0.1, R0 * 0.1, R0 * 0.4, '#8a5220', '#5a300f')); N(7, (i) => C(c, 0, 0, R0 * 0.04 * (i + 1), null, al('#f2c67a', 0.25), 2)); return [c.canvas, m]; };
let SPR; const BG = (c) => { c.fillStyle = RG(c, 960, 480, 1250, '#2f5f66', '#173a44', '#0a1c24'); c.fillRect(0, 0, W, H); };
const DRAW = (c, t) => {
  SPR ??= BW.map(([, , r, s]) => mkC(s, r)); const ps = BW.map(([x, y, r, s], i) => [x + 34 * wave(t, 1, i * 0.37), y + 26 * wave(t, 1, i * 0.37 + 0.25), r, (i % 2 ? 1 : -1) * TAU * t + 0]);
  // kaustik dan riak
  N(26, (i) => { const k = fr(i / 26 + t), y = i * 43, p = N(33, (m) => [m * 62 - 20, y + 16 * sin(m * 0.7 + i * 1.7 + TAU * t) + 9 * sin(m * 1.9 - i + TAU * 2 * t)]); M(c, p, null, al('#8fd0cc', 0.07 + 0.05 * (i % 3)), 5, true); }); ps.forEach(([x, y, r], i) => N(5, (q) => { const k = fr(t * 2 + q / 5 + i * 0.13); C(c, x, y, r + 10 + 150 * k, null, al('#bfeae4', 0.34 * pow(1 - k, 1.5)), 6 * (1 - k) + 1); }));
  ps.forEach(([x, y, r, a], i) => { glow(c, x + 26, y + 40, r * 1.32, '#02090c', 0.85); at(c, x, y, a, 1, () => c.drawImage(SPR[i][0], -SPR[i][1], -SPR[i][1], SPR[i][1] * 2, SPR[i][1] * 2)); c.beginPath(); c.arc(x, y, r - 7, 3.5, 4.7); pt(c, null, al('#fff0cf', 0.6), 8); c.beginPath(); c.arc(x, y, r * 0.3, 0.3, 1.7); pt(c, null, al('#fff0cf', 0.3), 5); });
  N(24, (i) => { const k = pow(max(0, wave(t, 2, i * 0.37)), 10), x = (i * 397) % W, y = (i * 251) % H; if (k > 0.03) { L(c, x - 13 * k, y, x + 13 * k, y, al('#e6fffa', k * 0.8), 3); L(c, x, y - 13 * k, x, y + 13 * k, al('#e6fffa', k * 0.8), 3); } });
};
export const G0516CalabashBowls = () => <Scene bg={BG} d={DRAW} />;
