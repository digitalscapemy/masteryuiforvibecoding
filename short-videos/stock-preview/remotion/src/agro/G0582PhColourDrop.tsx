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
const KL = ['#f2788a', '#f7a66a', '#f7d86a', '#8fd68a', '#6fcfd0', '#7fa4ee', '#b48ae6'];
const BG = (c) => { c.fillStyle = LG(c, 0, 0, 0, 840, '#f2f6fc', '#fbf8fd'); c.fillRect(0, 0, W, H); N(7, (i) => R(c, 60 + i * 270, 90, 220, 300, al('#dfe8f6', 0.55), 20)); N(7, (i) => R(c, 60 + i * 270, 420, 220, 300, al('#e6ecf8', 0.45), 20)); R(c, -10, 860, W + 20, 240, LG(c, 0, 860, 0, H, '#dfe5f2', '#c9d2e6')); R(c, -10, 860, W + 20, 13, '#ffffff'); };
const DRAW = (c, t) => {
  // rel penitis di atas
  R(c, 170, 96, 1580, 30, '#8f9cc0', 15); R(c, 170, 100, 1580, 9, '#c4cde6', 5);
  N(7, (i) => { const x = 300 + i * 220, q = fr(t + 0.34 - i * 0.055), K = KL[i], T0 = 470, B0 = 850, w = 62, lv = 560; // 0.06 titis jatuh, 0.14 kena, resap 0.14-0.45, pudar 0.8-0.97
    const dif = ss(0.13, 0.46, q), fade = 1 - ss(0.78, 0.97, q), col = dif * fade;
    // penitis
    const sq = win(q, 0.0, 0.03, 0.05, 0.09); R(c, x - 12, 120, 24, 30, '#6f7ca3', 4); at(c, x, 150, 0, [1 - 0.14 * sq, 1], () => R(c, -26, 0, 52, 62, LG(c, -26, 0, 26, 0, sh(K, 0.3), K, sh(K, -0.2)), 20)); P(c, [[x - 15, 210], [x + 15, 210], [x + 12, 268], [x + 5, 300], [x - 5, 300], [x - 12, 268]], al('#ffffff', 0.85), '#9fb0d0', 4); P(c, [[x - 9, 226], [x + 9, 226], [x + 7, 268], [x + 2, 294], [x - 2, 294], [x - 7, 268]], K);
    const gr = ss(0.86, 1, q) + (q < 0.05 ? 1 : 0), fl = (q - 0.05) / 0.08; if (q > 0.86 || q < 0.05) { const r = 11 * min(1, gr); E(c, x, 302 + r, r * 0.85, r * 1.1, K); C(c, x - r * 0.3, 300 + r * 0.8, r * 0.25, '#fff'); } else if (fl < 1) { const y = lp(312, lv, fl * fl); M(c, [[x, y - 24], [x + 10, y - 2], [x, y + 11], [x - 10, y - 2]], K); C(c, x - 3, y + 1, 3, '#fff'); }
    // bayang + vial
    E(c, x + 26, B0 + 16, 86, 13, al('#6f7ca3', 0.28)); P(c, [[x - 46, B0 + 10], [x + 46, B0 + 10], [x + 130, H], [x - 10, H]], al(K, 0.28 * col)); const vp = (p) => { p.moveTo(x - w, T0); p.lineTo(x - w, B0 - 40); p.quadraticCurveTo(x - w, B0 + 6, x - w + 40, B0 + 6); p.lineTo(x + w - 40, B0 + 6); p.quadraticCurveTo(x + w, B0 + 6, x + w, B0 - 40); p.lineTo(x + w, T0); p.closePath(); }; c.beginPath(); vp(c); pt(c, al('#ffffff', 0.5));
    clip(c, vp, () => { const rp = q > 0.13 && q < 0.5 ? Math.exp(-(q - 0.13) * 13) * 9 * sin((q - 0.13) * 130) : 0, sf = N(9, (m) => [x - w - 8 + m * (w * 2 + 16) / 8, lv + rp * cos((m - 4) * 0.9) + 1.6 * wave(t, 3, m * 0.13 + i * 0.2)]); M(c, [...sf, [x + w + 20, B0 + 30], [x - w - 20, B0 + 30]], mix('#d9ecf7', K, col * 0.86)); c.globalAlpha = 1;
      // gumpulan dakwat menyebar
      if (q > 0.13 && q < 0.62) { const k = (q - 0.13) / 0.4, o = (1 - ss(0.28, 0.48, q)) ; N(15, (m) => { const a = m * 2.4, sp = 12 + 78 * k * fr(m * 0.377 + 0.2), px = x + cos(a) * sp * 0.75 + 8 * sin(k * 7 + m), py = lv + 15 + 270 * (1 - Math.exp(-k * 2.6)) * fr(m * 0.618 + 0.1) + sin(a) * 12, r = (11 + 32 * k) * (0.7 + 0.6 * fr(m * 0.7)); glow(c, px, py, r * 1.9, K, 0.6 * o); }); N(3, (m) => { const y = lv + 20 + 150 * (1 - Math.exp(-k * 3)) * (1 + m * 0.5), r = 15 + 30 * k; E(c, x, y, r, r * 0.34, null, al(sh(K, -0.1), 0.5 * o), 7 * (1 - k * 0.6)); }); }
      M(c, sf, null, al('#ffffff', 0.85), 5, true); N(6, (m) => { const k = fr(2 * t + m * 0.618 + i * 0.3); C(c, x - 40 + m * 16, lp(B0 - 10, lv + 12, k), 3 + (m % 3), null, al('#ffffff', 0.85 * sin(PI * k)), 2); }); c.fillStyle = LG(c, x - w, 0, x + w, 0, al('#5f6fa0', 0.17), al('#fff', 0), al('#5f6fa0', 0.15)); c.fillRect(x - w, T0, w * 2, B0 - T0 + 10); });
    c.beginPath(); vp(c); pt(c, null, '#9fb0d0', 5); R(c, x - w - 9, T0 - 15, w * 2 + 18, 20, '#ffffff', 10, '#9fb0d0', 5); R(c, x - w + 13, T0 + 26, 11, 300, al('#ffffff', 0.85), 6); R(c, x + w - 24, T0 + 40, 6, 130, al('#ffffff', 0.7), 3); N(4, (m) => L(c, x + w - 26, 610 + m * 52, x + w - 8, 610 + m * 52, al('#7f90b8', 0.7), 3.5)); });
  // rak pemegang
  R(c, 180, 742, 1560, 26, al('#8f9cc0', 0.92), 13); R(c, 180, 745, 1560, 8, al('#dfe6f6', 0.9), 4); [196, 1700].forEach((x) => R(c, x, 742, 26, 134, '#8f9cc0', 8));
};
export const G0582PhColourDrop = () => <Scene bg={BG} d={DRAW} />;
