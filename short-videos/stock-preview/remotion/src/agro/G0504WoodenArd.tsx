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
const TC = '#c9744a';
const rel = (c, f, d = 9) => { c.save(); c.translate(-d * 0.55, -d * 0.6); f(sh(TC, 0.42)); c.restore(); c.save(); c.translate(d * 0.8, d); f(sh(TC, -0.45)); c.restore(); f(sh(TC, 0.1)); };
const BG = (c) => { c.fillStyle = LG(c, 0, 0, W, H, '#d6825a', TC, '#a8583a'); c.fillRect(0, 0, W, H); const r = mulberry32(6); N(1600, () => C(c, r() * W, r() * H, r() * 2.6, al(r() > 0.5 ? '#8f4428' : '#eba67e', 0.35))); N(9, () => { let x = r() * W, y = r() * H; const p = [[x, y]]; N(7, () => { x += (r() - 0.5) * 90; y += r() * 50; p.push([x, y]); }); P(c, p, null, al('#7a3820', 0.35), 2, true); }); rel(c, (k) => { c.fillStyle = k; c.fillRect(-10, 60, W + 20, 20); c.fillRect(-10, 1000, W + 20, 20); }); N(33, (i) => rel(c, (k) => C(c, 30 + i * 60, 33, 15, k), 5)); N(33, (i) => rel(c, (k) => P(c, [[i * 60, 1070], [i * 60 + 30, 1032], [i * 60 + 60, 1070]], k), 5)); grain(c, 0.5); };
const DRAW = (c, t) => {
  const GY = 850; // pokok berlalu ke kiri? lembu menghadap kanan, pokok ke kiri
  N(4, (i) => { const x = W + 260 - fr(i / 4 + t) * (W + 520); rel(c, (k) => { R(c, x - 16, 470, 32, GY - 470, k, 8); N(3, (r) => N(5 - r, (q) => C(c, x + (q - (4 - r) / 2) * 62, 440 - r * 56, 38, k))); }); N(3, (r) => N(5 - r, (q) => rel(c, (k) => C(c, x + (q - (4 - r) / 2) * 62, 440 - r * 56, 15, k), 4))); });
  rel(c, (k) => P(c, [[-20, 1000], ...N(50, (i) => [i * 40 - 20, GY + (i * 40 < 560 ? 18 : 0) + 4 * sin(i * 1.3 + 0)]), [W + 20, 1000]], k), 7); N(26, (i) => { const x = W + 60 - fr(i / 26 + 2 * t * 0.5 * 2) * (W + 120); const y = GY + 46 + (i % 3) * 34; rel(c, (k) => E(c, x, y, 20 + (i % 4) * 5, 9, k), 3); });
  const st = 3, ox = (X, ph, dk) => { const b = 5 * sin(TAU * st * 2 * t + ph), Y = GY - 250 + b; const lg = (x, p, far) => { const f = fr(st * t + p), sw = f < 0.6 ? lp(0.34, -0.3, f / 0.6) : lp(-0.3, 0.34, ss(0, 1, (f - 0.6) / 0.4)), lift = f < 0.6 ? 0 : sin(PI * (f - 0.6) / 0.4); const kx = x + sin(sw) * 96, ky = Y + 84 + cos(sw) * 84, fx = kx + sin(sw - lift * 0.9) * 80, fy = min(GY + 4, ky + cos(sw - lift * 0.9) * 86); return (k) => { P(c, [[x - 27, Y + 50], [x + 27, Y + 50], [kx + 14, ky], [fx + 12, fy], [fx - 14, fy], [kx - 14, ky]], k); R(c, fx - 17, fy - 14, 36, 16, k, 4); }; }; [[-130, 0.5], [118, 0]].forEach(([d, p]) => rel(c, lg(X + d, p + ph, 1), 6)); rel(c, (k) => { M(c, [[X - 200, Y - 30], [X - 170, Y - 74], [X - 40, Y - 76], [X + 50, Y - 82], [X + 92, Y - 146], [X + 140, Y - 130], [X + 168, Y - 70], [X + 196, Y - 20], [X + 180, Y + 66], [X + 60, Y + 84], [X - 80, Y + 92], [X - 180, Y + 70]], k); }); rel(c, (k) => M(c, [[X + 150, Y - 70], [X + 214, Y - 116], [X + 262, Y - 128], [X + 340, Y - 70], [X + 348, Y - 46], [X + 318, Y - 34], [X + 262, Y - 48], [X + 232, Y - 20], [X + 196, Y + 46], [X + 170, Y + 20]], k)); rel(c, (k) => { M(c, [[X + 244, Y - 122], [X + 232, Y - 190], [X + 262, Y - 242], [X + 252, Y - 190], [X + 266, Y - 126]], k); M(c, [[X + 226, Y - 108], [X + 178, Y - 104], [X + 168, Y - 86], [X + 218, Y - 88]], k); }, 6); C(c, X + 284, Y - 88, 6, sh(TC, -0.6)); const ta = 24 * wave(t, 2, ph); rel(c, (k) => { M(c, [[X - 198, Y - 30], [X - 226, Y + 40], [X - 220 + ta, Y + 120]], null, k, 9, true); E(c, X - 220 + ta, Y + 132, 9, 18, k); }, 5); [[-154, 0], [142, 0.5]].forEach(([d, p]) => rel(c, lg(X + d, p + ph, 0), 7)); N(7, (i) => rel(c, (k) => C(c, X + 176 + i * 4 - 6, Y - 40 + i * 14, 7, k), 3)); };
  ox(1250, 0.3); ox(1180, 0);
  // kuk + bajak
  const b = 4 * wave(t, 6), Y = GY - 250; rel(c, (k) => { P(c, [[1330, Y - 128], [1352, Y - 138], [1362, Y - 108], [1340, Y - 98]], k); P(c, [[560, GY - 78 + b], [566, GY - 104 + b], [1352, Y - 128], [1350, Y - 104]], k); }); rel(c, (k) => { M(c, [[690, GY + 44], [560, GY - 20 + b], [480, GY - 120 + b], [430, GY - 290 + b], [452, GY - 300 + b], [508, GY - 150 + b], [600, GY - 60 + b], [700, GY - 6]], k); R(c, 402, GY - 312 + b, 84, 26, k, 12); }); rel(c, (k) => P(c, [[650, GY + 14], [748, GY + 48], [660, GY + 54]], k), 5);
  N(12, (i) => { const k = fr(3 * t + i / 12), e = PI * (0.1 + 0.9 * k); rel(c, (q) => E(c, 640 - 60 * k + cos(e) * -30 - 60 * k, GY + 20 - sin(PI * k) * (60 + (i % 3) * 20), (19 - 6 * k), (12 - 4 * k), q), 3); });
};
export const G0504WoodenArd = () => <Scene bg={BG} d={DRAW} />;
