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
const cylM = (x, y, z, r, h, n, k, ks, rot = 0, ax = 'z') => { const v = [], f = []; N(n, (i) => { const a = rot + (i / n) * TAU; [-h / 2, h / 2].forEach((q) => v.push(ax === 'z' ? [x + cos(a) * r, y + sin(a) * r, z + q] : [x + q, y + sin(a) * r, z + cos(a) * r])); }); N(n, (i) => { const a = i * 2, b = ((i + 1) % n) * 2; f.push({i: ax === 'z' ? [a, b, b + 1, a + 1] : [a, b, b + 1, a + 1], k: typeof k === 'function' ? k(i) : k}); }); const c0 = v.length; v.push(ax === 'z' ? [x, y, z - h / 2] : [x - h / 2, y, z], ax === 'z' ? [x, y, z + h / 2] : [x + h / 2, y, z]); N(n, (i) => { const a = i * 2, b = ((i + 1) % n) * 2; f.push({i: [c0, b, a], k: typeof ks === 'function' ? ks(i) : ks}, {i: [c0 + 1, a + 1, b + 1], k: typeof ks === 'function' ? ks(i) : ks}); }); return {v, f}; };
const bx = (x, y, z, w, h, d, k) => ({v: [[0, 0, 0], [1, 0, 0], [1, 1, 0], [0, 1, 0], [0, 0, 1], [1, 0, 1], [1, 1, 1], [0, 1, 1]].map(([a, b, e]) => [x + a * w, y + b * h, z + e * d]), f: [[0, 1, 2, 3], [5, 4, 7, 6], [4, 0, 3, 7], [1, 5, 6, 2], [4, 5, 1, 0], [3, 2, 6, 7]].map((i) => ({i, k}))});
const join = (...m) => { const v = [], f = []; m.forEach((o) => { const b = v.length; v.push(...o.v); o.f.forEach((g) => f.push({...g, i: g.i.map((q) => q + b)})); }); return {v, f}; };
const PL = (() => { const r = mulberry32(6), o = []; N(13, (j) => N(26, (i) => o.push({x: -7.5 + i * 0.6 + sin(j * 2.3) * 0.2, z: 5.6 - j * 0.68, h: 0.25 + 0.05 * sin(j * 5.1), r: fr(j * 0.618)}))); return o; })();
const BG = (c) => { c.fillStyle = LG(c, 0, 0, 0, 560, '#5fb2e6', '#bfe3f5', '#f4f4e6'); c.fillRect(0, 0, W, H); P(c, [[0, 520], [300, 470], [640, 505], [1000, 455], [1400, 500], [W, 462], [W, 560], [0, 560]], '#9fb88a'); P(c, [[300, 470], [360, 510], [640, 505]], '#86a374'); P(c, [[1000, 455], [1080, 500], [1400, 500]], '#86a374'); c.fillStyle = LG(c, 0, 530, 0, H, '#b98f62', '#8f6540'); c.fillRect(0, 530, W, 560); };
const DRAW = (c, t) => {
  const V = {x: 960, y: 560, s: 250, rx: -0.3, ry: -0.42, d: 9, cull: false, amb: 0.5, lw: 0.7}; const proj = (a, b, e) => { const cy = cos(V.ry), sy = sin(V.ry), cx = cos(V.rx), sx = sin(V.rx), X = a * cy + e * sy, Z = -a * sy + e * cy, Y = b * cx - Z * sx, z = b * sx + Z * cx, p = V.d / (V.d + z); return [V.x + X * V.s * p, V.y + Y * V.s * p, p]; };
  const G = 1.25, mv = fr(t * 3) * 0.6;
  PL.forEach((o) => { const x = o.x + mv, harvested = o.z < 1.9 && o.z > -1.6 && x > -2.1; if (o.z < -2.7) return; const [a, b, p] = proj(x, G, o.z), [a2, b2] = proj(x, G - o.h * 1.5, o.z); if (a < -60 || a > W + 60 || b > H + 90) return; const s = p * 60; P(c, [[a - s * 0.5, b], [a + s * 0.1, b2], [a + s * 0.55, b]], harvested ? '#8a6a42' : '#5f7f45'); if (!harvested) { [[-0.35, 0.1], [0.3, 0.2], [0, -0.35], [-0.1, 0.55]].forEach(([u, w], i) => { const X = a + u * s * 1.1, Y = lp(b2, b, 0.15 + w * 0.7), r = s * 0.27; P(c, N(6, (q) => [X + cos(q * 1.047 + o.r) * r, Y + sin(q * 1.047 + o.r) * r * 0.9]), '#ffffff'); P(c, [[X - r * 0.8, Y + r * 0.2], [X + r * 0.8, Y + r * 0.2], [X + r * 0.3, Y + r * 0.85], [X - r * 0.4, Y + r * 0.85]], '#d9dfe4'); }); } });
  // mesin: bahagian hadapan -x, modul di belakang +x
  const wr = ss(0.18, 0.46, t) * 1.05, drop = ss(0.5, 0.78, t), gone = ss(0.9, 1, t), spin = TAU * 3 * ss(0.02, 0.5, t) + TAU * 1 * drop; const mods = [];
  const N0 = 16, col = (i) => (fr(i / N0 + 0.01) < wr ? '#f6c52e' : '#f4f6f8'), mk1 = (x, y, al2, c1, c2, r = 0.78) => cylM(x, y, 0.15, r, 1.65, N0, c1, c2, spin);
  const parts = [bx(-1.9, -0.55, -0.85, 2.0, 0.95, 2.0, '#3f9a4f'), bx(-1.75, -1.15, -0.55, 0.95, 0.62, 1.3, '#a5dcf0'), bx(-1.82, -1.22, -0.62, 1.1, 0.1, 1.45, '#f4f6f4'), bx(-0.7, -1.35, -0.8, 1.0, 0.85, 1.9, '#4fae5d'), bx(-0.6, -1.4, -0.7, 0.8, 0.06, 1.7, '#dfe6e2')]; N(6, (i) => { const z = -1.45 + i * 0.5; parts.push({v: [[-2.9, 1.1, z + 0.12], [-2.9, 1.1, z + 0.3], [-2.0, -0.1, z], [-2.0, -0.1, z + 0.42], [-2.0, 1.1, z], [-2.0, 1.1, z + 0.42]], f: [{i: [0, 1, 3, 2], k: '#f2b632'}, {i: [0, 2, 4], k: '#d99a1c'}, {i: [1, 5, 3], k: '#d99a1c'}, {i: [2, 3, 5, 4], k: '#b97e12'}]}); });
  [[-1.35, 0.62, 1.1, 0.64], [-1.35, 0.62, -1.05, 0.64], [0.35, 0.78, 1.05, 0.48], [0.35, 0.78, -1.0, 0.48]].forEach(([x, y, z, r]) => parts.push(cylM(x, y, z, r, 0.34, 16, (i) => (i % 2 ? '#2a2e33' : '#3d434a'), '#23272b', -TAU * 2 * t), cylM(x, y, z, r * 0.52, 0.66, 12, '#d9a01c', (i) => (i % 2 ? '#f2b632' : '#e0a81f'), -TAU * 2 * t)));
  // lengan pembungkus
  parts.push(bx(0.25, -0.95, -0.78, 1.5, 0.12, 0.14, '#3f9a4f'), bx(0.25, -0.95, 0.98, 1.5, 0.12, 0.14, '#3f9a4f'), bx(1.6, -0.95, -0.78, 0.13, 0.9, 0.13, '#3f9a4f'), bx(1.6, -0.95, 0.98, 0.13, 0.9, 0.13, '#3f9a4f'));
  const mx = 1.12 + 1.55 * drop + 2.5 * gone * 0, my = -0.12 + 0.6 * drop; const grow = ss(0.86, 1, t); mods.push(mk1(mx, my, 1, col, (i) => (i % 2 ? '#ffffff' : '#e4e9ec')));
  const all = join(...parts); const shp = [proj(-2.9, G, -1.6), proj(1.9, G, -1.6), proj(1.9, G, 1.5), proj(-2.9, G, 1.5)].map((p) => [p[0], p[1]]); P(c, shp, al('#3a2412', 0.3)); const q0 = proj(mx, G, 0.1); E(c, q0[0], q0[1], 260, 50, al('#3a2412', 0.22 * (1 - gone)));
  const M0 = join(...mods); 
  const rolled = proj(4.4, G - 0.78, 0.15); // modul terdahulu menjauh bersama tanah
  const mvx = 2.67 + 3.4 * ss(0, 0.6, t); 
  if (drop < 0.03) { const s = max(0.01, ss(0, 0.2, t)); const o = cylM(mx, my, 0.15, 0.78 * s, 1.65, N0, col, (i) => (i % 2 ? '#ffffff' : '#e4e9ec'), spin); const A = join(all, o); mesh(c, A.v, A.f, V); } else { mesh(c, all.v, all.f, V); mesh(c, M0.v, M0.f, V); }
  if (t < 0.6) { const o = cylM(mvx, G - 0.77, 0.15, 0.78, 1.65, N0, '#f6c52e', (i) => (i % 2 ? '#ffffff' : '#e4e9ec'), 0); mesh(c, o.v, o.f, V); }
  N(24, (i) => { const k = fr(2 * t + i * 0.618), p = proj(-2.3 + k * 1.5, G - 0.4 - k * 1.1, -1.4 + fr(i * 0.377) * 2.6); C(c, p[0], p[1], 7 * (1 - k) + 2, al('#ffffff', 0.9 * (1 - k))); });
};
export const G0468CottonRoundModule = () => <Scene bg={BG} d={DRAW} />;
