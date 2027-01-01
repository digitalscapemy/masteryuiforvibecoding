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
const BG = (c) => { c.fillStyle = LG(c, 0, 0, 0, H, '#e7e9ec', '#cfd4da'); c.fillRect(0, 0, W, H); const r = mulberry32(3); for (let i = 0; i < 9; i++) L(c, i * 240, 0, i * 240, 760, al('#aeb6bf', 0.35), 4); N(700, () => E(c, r() * W, r() * 760, r() * 5, r() * 2, al('#9aa3ad', 0.15))); c.fillStyle = '#b9c0c8'; c.fillRect(0, 800, W, 280); };
const FL = (() => { const r = mulberry32(14); return N(1500, () => ({x: r() * W, q: r(), a: r() * 3.1, l: 16 + r() * 20, k: ['#9fae4a', '#b9c463', '#7f9138', '#d3d184', '#c9b560'][floor(r() * 5)], w: 5 + r() * 4})).sort((a, b) => a.q - b.q); })();
const DRAW = (c, t) => {
  t = fr(t + 0.4); const X = lp(-330, W + 330, t), Y = 560;
  const sw = (x) => ss(X + 130, X - 40, x) * (1 - ss(0.84, 1, t)), yl = (x) => lp(470, 655, sw(x)), yh = 800; // tepi makanan
  // alas makanan
  const ed = N(81, (i) => [i * 24, yl(i * 24) + 9 * sin(i * 1.3) + 6 * sin(i * 0.6)]); P(c, [...ed.map(([x, y]) => [x, y - 12]), [W, 830], [0, 830]], al('#5f6a72', 0.16)); P(c, [...ed, [W, 830], [0, 830]], LG(c, 0, 460, 0, 820, '#8a9a3e', '#a7b452', '#7c8c38')); 
  FL.forEach((f) => { const y = lp(yl(f.x) - 6 + (f.q < 0.05 ? -20 * f.q * 20 : 0), yh, f.q), a = f.a + sw(f.x) * 1.4 * (1 - f.q); at(c, f.x, y, a, 1, () => { R(c, -f.l / 2 + 2, -f.w / 2 + 4, f.l, f.w, al('#4f5a22', 0.3), f.w / 2); R(c, -f.l / 2, -f.w / 2, f.l, f.w, f.k, f.w / 2); R(c, -f.l / 2 + 3, -f.w / 2 + 1, f.l * 0.5, f.w * 0.3, al('#fff', 0.3), 2); }); });
  // percikan di depan robot
  N(46, (i) => { const k = fr(6 * t + i * 0.618), u = fr(i * 0.377), an = 0.3 + u * 1.3, x = X + cos(an) * (150 + 70 * k), y = Y + 20 + sin(an) * (120 + 80 * k); at(c, x, y, i + k * 4, 1, () => R(c, -11, -3.5, 22, 7, al(['#b9c463', '#d3d184', '#9fae4a'][i % 3], 1 - k), 3)); });
  // robot
  E(c, X + 26, Y + 44, 168, 150, al('#4a545d', 0.3)); c.save(); const a = TAU * 5 * t; C(c, X, Y, 158, RG(c, X - 60, Y - 70, 260, '#8b96a0', '#5d6871', '#39434b')); N(26, (i) => { const q = a + (i / 26) * TAU, lit = 0.5 + 0.5 * cos(q + 2.3); P(c, [[X + cos(q) * 132, Y + sin(q) * 132], [X + cos(q + 0.1) * 158, Y + sin(q + 0.1) * 158], [X + cos(q + 0.17) * 158, Y + sin(q + 0.17) * 158], [X + cos(q + 0.07) * 132, Y + sin(q + 0.07) * 132]], mix('#39434b', '#c9d2d9', lit * 0.8)); }); C(c, X, Y - 8, 128, RG(c, X - 50, Y - 70, 230, '#ffe9a8', '#f6c12f', '#c98d10')); C(c, X, Y - 20, 92, RG(c, X - 36, Y - 64, 170, '#ffffff', '#eef1f4', '#b9c2ca')); E(c, X - 34, Y - 62, 34, 18, al('#fff', 0.9), null, 0, -0.5); c.restore();
  R(c, X + 6, Y - 52, 62, 62, '#2f3a42', 18); const bl = pulse(fr(t * 2), 0.5, 0.02); [24, 50].forEach((d) => E(c, X + d, Y - 26, 8, 12 * (1 - bl) + 1, '#8ff0d2')); c.beginPath(); c.arc(X + 37, Y - 12, 11, 0.3, PI - 0.3); pt(c, null, '#8ff0d2', 4); const lt = 0.5 + 0.5 * wave(t, 6); C(c, X - 44, Y - 22, 13, mix('#8a3a12', '#ff8a3a', lt)); glow(c, X - 44, Y - 22, 54, '#ff9a4a', 0.5 * lt); N(3, (i) => { const k = fr(3 * t + i / 3); c.beginPath(); c.arc(X + 60, Y - 14, 130 + k * 110, -0.5, 0.3); pt(c, null, al('#3fb89a', 0.7 * (1 - k)), 6); });
  // palang dan muncung lembu
  R(c, -20, 800, W + 40, 30, LG(c, 0, 800, 0, 830, '#f3f5f7', '#98a3ad'), 14); N(7, (i) => R(c, 60 + i * 300, 800, 26, 290, LG(c, 60 + i * 300, 0, 86 + i * 300, 0, '#f3f5f7', '#a9b3bc', '#77828c'), 12));
  N(6, (i) => { const x = 225 + i * 300, d = 12 * wave(t, 2, i * 0.23), ch = 6 * wave(t, 6, i * 0.3), y = 868 + d, k = i % 2 ? ['#f4f1ec', '#cfc8be'] : ['#a8714a', '#7c4f31']; E(c, x + 8, y + 50, 92, 120, al('#4a545d', 0.22)); [-1, 1].forEach((s) => { at(c, x + s * 76, y + 66, s * (0.5 + 0.12 * wave(t, 2, i * 0.3 + s * 0.2)), 1, () => { E(c, s * 34, 0, 46, 24, k[1]); E(c, s * 34, -2, 32, 14, '#e9b3a8'); }); }); E(c, x, y + 84, 80, 120, RG(c, x - 26, y + 40, 190, sh(k[0], 0.35), k[0], k[1])); E(c, x, y - 2 + ch * 0.4, 58, 40, RG(c, x - 16, y - 20, 90, '#ffd9cf', '#eeb0a4', '#c98678')); [-1, 1].forEach((s) => { E(c, x + s * 22, y - 10, 9, 7, '#8a4f46'); C(c, x + s * 50, y + 66, 11, '#1f1a1a'); C(c, x + s * 50 - 3, y + 62, 4, '#fff'); }); if (i % 2) E(c, x + 20, y + 110, 40, 50, '#3a3634'); at(c, x + 30, y - 30, 0.5 + 0.1 * wave(t, 6, i * 0.2), 1, () => R(c, -4, -22, 9, 40, '#b9c463', 4)); });
};
export const G0458FeedPusherRobot = () => <Scene bg={BG} d={DRAW} />;
