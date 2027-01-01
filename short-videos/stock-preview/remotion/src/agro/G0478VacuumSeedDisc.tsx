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
const X = 1250, Y = 520, NN = 30, RH = 330;
const BG = (c) => { c.fillStyle = LG(c, 0, 0, W, H, '#dfe4e8', '#b9c3cb', '#8b98a3'); c.fillRect(0, 0, W, H); shadow(c, 'rgba(20,30,40,0.5)', 50, 20, 30, () => C(c, X, Y, 452, '#b3241c')); C(c, X, Y, 452, LG(c, X - 400, Y - 400, X + 400, Y + 400, '#f0503f', '#c62c22', '#7d140f')); C(c, X, Y, 420, '#3a0d0a'); C(c, X, Y, 410, RG(c, X - 80, Y - 90, 560, '#5d6a74', '#39444d', '#1d252c')); N(8, (i) => { const a = (i / 8) * TAU + 0.39, x = X + cos(a) * 437, y = Y + sin(a) * 437; C(c, x, y, 15, '#7d140f'); C(c, x, y, 12, LG(c, x - 10, y - 10, x + 10, y + 10, '#ffffff', '#7f8b95')); L(c, x - 7, y - 3, x + 7, y + 3, '#39444d', 3); }); R(c, X - 620, 40, 200, 260, LG(c, X - 620, 0, X - 420, 0, '#8b1b14', '#e8493a', '#a8231a'), 18); P(c, [[X - 620, 290], [X - 420, 290], [X - 250, 420], [X - 330, 520]], LG(c, X - 600, 0, X - 260, 0, '#8b1b14', '#d43a2d')); };
const sd = (c, x, y, a, s = 1) => at(c, x, y, a, s, () => { M(c, [[0, -25], [17, -13], [20, 9], [9, 22], [-9, 22], [-20, 9], [-17, -13]], RG(c, -6, -8, 36, '#a8f4ff', '#3fc4e6', '#13789c')); E(c, -6, -7, 6, 9, al('#ffffff', 0.75), null, 0, 0.4); M(c, [[-4, 21], [0, 8], [4, 21]], al('#e9fbff', 0.9)); });
const PL = (() => { const r = mulberry32(5); return N(46, () => [r(), r(), r(), r()]); })();
const DRAW = (c, t) => {
  const rot = (TAU / NN) * 10 * t; // ikut arah jam
  c.save(); C(c, X, Y, 372, RG(c, X - 120, Y - 140, 620, '#ffffff', '#cdd7de', '#8d9ba6')); c.restore(); N(40, (i) => { c.beginPath(); c.arc(X, Y, 60 + i * 7.6, 0, TAU); pt(c, null, al(i % 2 ? '#fff' : '#6d7c88', 0.13), 2); }); const g = rot * 1; [0, PI].forEach((o) => { c.beginPath(); c.moveTo(X, Y); c.arc(X, Y, 370, o + 0.5, o + 0.95); c.closePath(); pt(c, al('#ffffff', 0.26)); });
  N(NN, (i) => { const a = rot + (i / NN) * TAU, x = X + cos(a) * RH, y = Y + sin(a) * RH; C(c, x, y, 11, '#1d252c'); C(c, x + 1.5, y + 2, 11, null, al('#fff', 0.5), 2); const bx2 = X + cos(a) * 372, by = Y + sin(a) * 372; }); N(NN, (i) => at(c, X, Y, rot + ((i + 0.5) / NN) * TAU, 1, () => P(c, [[366, -11], [388, 0], [366, 11]], '#aeb9c2')));
  N(6, (i) => { const a = rot + i * 1.047; C(c, X + cos(a) * 190, Y + sin(a) * 190, 44, '#39444d'); C(c, X + cos(a) * 190 + 3, Y + sin(a) * 190 + 4, 42, '#242d34'); }); C(c, X, Y, 92, LG(c, X - 80, Y - 80, X + 80, Y + 80, '#f0503f', '#a8231a')); C(c, X, Y, 54, LG(c, X - 40, Y - 40, X + 40, Y + 40, '#f4f7f9', '#8d9ba6')); N(5, (i) => { const a = rot + i * 1.257; C(c, X + cos(a) * 73, Y + sin(a) * 73, 8, '#5a0f0a'); }); C(c, X, Y, 18, '#39444d');
  // kolam biji (kiri bawah)
  clip(c, (q) => q.arc(X, Y, 408, 0, TAU), () => { PL.forEach(([p, q, s, u]) => { const a = lp(1.95, 3.35, p), d = 300 + q * 120, j = 5 * wave(t, 3 + floor(s * 3), u); sd(c, X + cos(a) * d + j, Y + sin(a) * d + 4 * wave(t, 4, s), u * 6 + 0.3 * wave(t, 2, q), 0.95); }); });
  // biji melekat: dari sudut pi (kiri) naik ke atas dan dilepas pada sudut ~0.35
  const REL = 0.42; N(NN, (i) => { const a = fr((rot + (i / NN) * TAU) / TAU) * TAU, up = a > 2.6 || a < REL; if (!up) return; sd(c, X + cos(a) * RH, Y + sin(a) * RH, a + PI / 2, 1); });
  // pemotong ganda
  N(3, (i) => { const a = -PI * 0.62 + i * 0.16; at(c, X + cos(a) * 392, Y + sin(a) * 392, a + 0.5 + 0.06 * wave(t, 10, i * 0.3), 1, () => R(c, -44, -8, 60, 16, '#ffc23a', 8)); });
  // tiub biji
  const x0 = X + cos(REL) * RH, y0 = Y + sin(REL) * RH; P(c, [[x0 - 34, y0 - 40], [x0 + 62, y0 - 40], [x0 + 50, H + 20], [x0 - 22, H + 20]], al('#eaf3f8', 0.35), al('#ffffff', 0.9), 5); N(4, (i) => { const k = (i + fr(10 * t - REL / (TAU / NN))) / 4, y = y0 + k * k * 760 + k * 40; sd(c, x0 + 6 * k, y, REL + PI / 2 + k * 3, 1); }); const ps = pow(1 - fr(10 * t - REL / (TAU / NN) + 0.4), 2); R(c, x0 + 52, y0 + 190, 60, 50, '#1d252c', 10); C(c, x0 + 82, y0 + 215, 10, mix('#1f5f3a', '#7dffb0', ps)); L(c, x0 - 26, y0 + 215, x0 + 52, y0 + 215, al('#ff5a4a', 0.35 + 0.6 * ps), 5);
  P(c, [[x0 - 34, y0 - 40], [x0 - 20, y0 - 40], [x0 - 12, H + 20], [x0 - 22, H + 20]], al('#ffffff', 0.5));
  N(8, (i) => { const k = fr(2 * t + i / 8), a = -2.4 + i * 0.35; L(c, X + cos(a) * (140 + 150 * k), Y + sin(a) * (140 + 150 * k), X + cos(a) * (170 + 150 * k), Y + sin(a) * (170 + 150 * k), al('#3fc4e6', 0.5 * sin(PI * k)), 5); });
};
export const G0478VacuumSeedDisc = () => <Scene bg={BG} d={DRAW} />;
