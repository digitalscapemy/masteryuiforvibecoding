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
const BG = (c) => { c.fillStyle = LG(c, 0, 0, W, H, '#efe7fb', '#f8f1fb', '#fdeed2'); c.fillRect(0, 0, W, H); [[260, 220, 240, '#ffffff'], [1560, 860, 340, '#ffe2a8'], [1300, 160, 180, '#e3d3f9']].forEach(([x, y, s, k]) => C(c, x, y, s, al(k, 0.5))); c.save(); shadow(c, 'rgba(110,80,160,0.28)', 46, 0, 24, () => R(c, 1060, 210, 720, 520, '#ffffff', 46)); c.restore(); R(c, 1060, 210, 720, 520, LG(c, 1060, 210, 1060, 730, '#ffffff', '#fbf7ff'), 46); R(c, 1110, 262, 180, 20, '#dccff2', 10); R(c, 1110, 296, 110, 14, '#eee6fa', 7); N(5, (i) => L(c, 1110, 380 + i * 62, 1730, 380 + i * 62, '#f0e9fa', 3)); N(3, (i) => { shadow(c, 'rgba(110,80,160,0.22)', 30, 0, 16, () => R(c, 1060 + i * 246, 774, 228, 150, '#ffffff', 34)); R(c, 1096 + i * 246, 884, 110, 12, '#eee6fa', 6); }); E(c, 560, 952, 420, 34, al('#b79fd9', 0.3)); };
const DRAW = (c, t) => {
  // graf berat: bergerak ke kiri, kitaran harian
  const f = (u) => 0.5 + 0.24 * sin(TAU * (u * 2 + 2 * t)) + 0.1 * sin(TAU * (u * 4 + 4 * t) + 1) + 0.05 * sin(TAU * (u * 8 + 8 * t)); const pts = N(63, (i) => [1110 + i * 10, 620 - f(i / 62) * 250]); P(c, [...pts, [1730, 660], [1110, 660]], LG(c, 0, 380, 0, 660, al('#ffb52e', 0.5), al('#ffb52e', 0.02))); M(c, pts, null, '#f59a1a', 9, true); const e = pts[62]; C(c, e[0], e[1], 20 + 10 * fr(2 * t), al('#f59a1a', 0.3 * (1 - fr(2 * t)))); C(c, e[0], e[1], 13, '#ffffff', '#f59a1a', 7); const bars = N(12, (i) => 0.35 + 0.5 * abs(sin(i * 0.9 + TAU * t))); 
  // kad kecil
  const w0 = f(1); c.beginPath(); c.arc(1174, 850, 40, PI * 0.75, PI * 2.25); pt(c, null, '#f0e9fa', 14); c.beginPath(); c.arc(1174, 850, 40, PI * 0.75, PI * (0.75 + 1.5 * w0)); pt(c, null, '#f59a1a', 14); N(7, (i) => { const h = 20 + 44 * (0.5 + 0.5 * wave(t, 2, -i * 0.12)); R(c, 1346 + i * 22, 866 - h, 13, h, i % 2 ? '#c6aef0' : '#9f7fe0', 6); }); M(c, [[1634, 866], [1616, 838], [1634, 804], [1652, 838]], '#7fc4f5'); R(c, 1676, 812, 60, 14, '#e6defa', 7); R(c, 1676, 812, 60 * (0.5 + 0.3 * wave(t, 1)), 14, '#7fc4f5', 7); R(c, 1676, 842, 42, 12, '#eee6fa', 6);
  // sarang Langstroth
  const X = 560, dip = 3 * wave(t, 2), y0 = 860 + dip; const bx2 = (x, y, w, h, k, r = 20) => { R(c, x, y, w, h, LG(c, x, y, x + w, y + h, sh(k, 0.35), k, sh(k, -0.14)), r); R(c, x + 14, y + 10, w - 28, 7, al('#fff', 0.45), 4); }; R(c, X - 230, 898, 460, 44, LG(c, 0, 898, 0, 942, '#d5c8ee', '#a48fce'), 20); R(c, X - 60, 910, 120, 20, '#3d2f5c', 10); N(5, (i) => R(c, X - 50 + i * 21, 915, 14, 10, al('#ffce5a', i / 5 < w0 ? 1 : 0.2), 4)); R(c, X - 200, y0 + 12, 400, 24, '#8f7bc0', 12); bx2(X - 190, y0 - 190, 380, 200, '#ffc861', 22); bx2(X - 190, y0 - 372, 380, 176, '#ffd98a', 22); bx2(X - 190, y0 - 510, 380, 132, '#ffe6b0', 22); [y0 - 110, y0 - 300, y0 - 454].forEach((y) => { R(c, X - 46, y, 92, 20, al('#b97a1e', 0.5), 10); }); bx2(X - 216, y0 - 556, 432, 52, '#b49ae6', 22); R(c, X - 90, y0 - 30, 180, 26, '#4a2f14', 13); R(c, X - 130, y0 + 2, 260, 16, '#e5a83a', 8); C(c, X + 150, y0 - 480, 16, '#fff'); C(c, X + 150, y0 - 480, 8, mix('#9f7fe0', '#5fe0a8', 0.5 + 0.5 * wave(t, 4))); N(3, (i) => { const k = fr(2 * t + i / 3); c.beginPath(); c.arc(X + 190, y0 - 560, 24 + k * 90, -1.35, -0.2); pt(c, null, al('#9f7fe0', 0.9 * (1 - k)), 8); });
  // lebah masuk keluar mengikut gelung tertutup dari pintu
  N(11, (i) => { const k = fr(t * (1 + (i % 2)) + i * 0.0909 * 5), a0 = -PI * (0.15 + 0.7 * fr(i * 0.618)), R1 = 260 + (i * 67) % 260, th = TAU * k; const ex = X + (i % 5 - 2) * 26, ey = y0 - 18; const px = ex + cos(a0) * R1 * (1 - cos(th)) * 0.62 + sin(a0) * R1 * 0.45 * sin(th), py = ey + sin(a0) * R1 * (1 - cos(th)) * 0.5 - cos(a0) * R1 * 0.28 * sin(th) + 8 * sin(th * 5), dx = cos(a0) * sin(th) * 0.62 + sin(a0) * 0.45 * cos(th), d = dx > 0 ? 1 : -1, s = 1.15 * min(1, (1 - cos(th)) * 2.4 + 0.12); at(c, px, py, 0.16 * sin(th * 3), [s * d, s], () => { const w = 0.35 + 0.65 * abs(sin(TAU * 60 * t + i)); E(c, -4, -18, 13, 20 * w, al('#ffffff', 0.85), al('#b49ae6', 0.7), 2, -0.5); E(c, 9, -18, 11, 17 * w, al('#ffffff', 0.85), al('#b49ae6', 0.7), 2, 0.4); E(c, 0, 0, 24, 15, '#ffc23a'); R(c, -9, -14, 7, 28, '#3d2f5c', 3); R(c, 4, -13, 7, 26, '#3d2f5c', 3); C(c, 20, -2, 10, '#3d2f5c'); C(c, 23, -5, 3, '#fff'); L(c, -24, 0, -31, 1, '#3d2f5c', 3); }); });
};
export const G0476SmartHiveScale = () => <Scene bg={BG} d={DRAW} />;
