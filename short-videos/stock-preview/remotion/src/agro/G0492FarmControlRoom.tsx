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
const PN = [[40, 40, 560, 400], [620, 40, 680, 620], [1320, 40, 560, 300], [1320, 360, 270, 300], [1610, 360, 270, 300], [40, 460, 270, 200], [330, 460, 270, 200], [40, 680, 560, 360], [620, 680, 330, 360], [970, 680, 330, 360], [1320, 680, 560, 360]];
const TL = '#3fd6c0', OR = '#ff9a4a', DM = '#16232b';
const BG = (c) => { c.fillStyle = '#080d11'; c.fillRect(0, 0, W, H); PN.forEach(([x, y, w, h]) => { R(c, x, y, w, h, LG(c, x, y, x, y + h, '#14202a', '#0e171e'), 20, '#22343f', 2.5); R(c, x + 22, y + 20, min(120, w * 0.34), 10, '#3a5462', 5); C(c, x + w - 30, y + 25, 6, '#2f4854'); }); };
const DRAW = (c, t) => {
  const inP = (i, f) => { const [x, y, w, h] = PN[i]; clip(c, (q) => q.roundRect(x, y, w, h, 20), () => { c.save(); c.translate(x, y); f(w, h); c.restore(); }); };
  // 0: garis hasil dan kawasan
  inP(0, (w, h) => { N(4, (i) => L(c, 24, 100 + i * 70, w - 24, 100 + i * 70, '#1f2f39', 2)); const f = (x, o) => 220 - 60 * sin(TAU * (x / w * 2 - 2 * t / 2 * 1 + o)) - 34 * sin(TAU * (x / w * 3 - 2 * t + o * 2)) - o * 20; [[TL, 0], [OR, 0.4]].forEach(([k, o]) => { const p = N(53, (i) => [24 + i * (w - 48) / 52, f(i * (w - 48) / 52, o)]); P(c, [...p, [w - 24, h - 30], [24, h - 30]], LG(c, 0, 100, 0, h, al(k, 0.3), al(k, 0))); M(c, p, null, k, 5, true); C(c, p[52][0], p[52][1], 9, k); }); });
  // 1: peta ladang dengan imbasan
  inP(1, (w, h) => { const g = 31; for (let j = 0; j < 17; j++) for (let i = 0; i < 20; i++) { const x = 30 + i * g, y = 56 + j * g, v = 0.5 + 0.3 * sin(i * 0.5 + j * 0.3) + 0.25 * sin(j * 0.6 - i * 0.25 + 1); const d = fr(t * 2 - (i + 0.5) / 20), b = pow(1 - d, 5); if ((i === 9 || j === 8) ) continue; R(c, x, y, g - 4, g - 4, mix(pal(['#7a3f22', '#d9953f', '#8fb84a', '#2f8f63'], cl(v)), '#ffffff', b * 0.55), 5); } const sx = 30 + fr(t * 2) * (20 * g), so = win(fr(t * 2), 0, 0.06, 0.94, 1); c.fillStyle = LG(c, sx - 90, 0, sx, 0, al(TL, 0), al(TL, 0.4 * so)); c.fillRect(sx - 90, 50, 90, 17 * g + 8); L(c, sx, 50, sx, 56 + 17 * g, al('#c9fff5', so), 4); [[0.15, 0.12, 0], [0.72, 0.7, 0.3], [0.3, 0.78, 0.6], [0.8, 0.2, 0.8]].forEach(([u, v, p]) => { const k = fr(2 * t + p), x = 30 + u * 620, y = 60 + v * 520; C(c, x, y, 10 + 40 * k, null, al('#fff', 1 - k), 4); C(c, x, y, 9, OR, '#fff', 3); }); const a = TAU * t, px = 340 + cos(a) * 230, py = 320 + sin(2 * a) * 170; at(c, px, py, atan2(2 * cos(2 * a) * 170, -sin(a) * 230), 1, () => P(c, [[20, 0], [-14, -12], [-8, 0], [-14, 12]], '#ffffff')); });
  // 2: kamera barisan tanaman
  inP(2, (w, h) => { c.fillStyle = LG(c, 0, 0, 0, h, '#3f6a7a', '#c9a877', '#2f4a2c'); c.fillRect(0, 0, w, h); c.fillStyle = '#4a3a26'; c.fillRect(0, 130, w, h); for (let i = -6; i < 7; i++) P(c, [[w / 2 + i * 9, 130], [w / 2 + i * 9 + 5, 130], [w / 2 + i * 190 + 70, h], [w / 2 + i * 190, h]], '#3f7a3c'); N(9, (i) => { const k = fr(i / 9 + 3 * t), z = k * k; c.fillStyle = al('#2a2016', 0.5 * k); c.fillRect(0, 130 + z * 170, w, 3 + 12 * z); }); R(c, 22, 50, 90, 24, al('#000', 0.45), 8); C(c, 40, 62, 7, mix('#5f1f1a', '#ff5a4a', 0.5 + 0.5 * wave(t, 4))); R(c, 56, 57, 44, 10, al('#fff', 0.7), 4); const bx = 250 + 60 * wave(t, 1); [[-1, -1], [1, -1], [1, 1], [-1, 1]].forEach(([m, n]) => P(c, [[bx + m * 60, 190 + n * 24], [bx + m * 60, 190 + n * 44], [bx + m * 36, 190 + n * 44]], null, TL, 4, true)); });
  // 3,4: tolok
  [[3, TL, 0.62, 1], [4, OR, 0.45, 2]].forEach(([i, k, v, f]) => inP(i, (w, h) => { const q = cl(v + 0.22 * wave(t, f, i * 0.2)), cx = w / 2, cy = 172; c.beginPath(); c.arc(cx, cy, 84, PI * 0.75, PI * 2.25); pt(c, null, '#22343f', 22); c.beginPath(); c.arc(cx, cy, 84, PI * 0.75, PI * (0.75 + 1.5 * q)); pt(c, null, k, 22); at(c, cx, cy, PI * (0.75 + 1.5 * q), 1, () => P(c, [[-8, -7], [62, 0], [-8, 7]], '#eaf4f4')); C(c, cx, cy, 11, '#eaf4f4'); R(c, cx - 40, 262, 80, 12, '#3a5462', 6); }));
  // 5,6: ikon cuaca dan paras tangki
  inP(5, (w, h) => { C(c, 90, 110, 34, '#ffc65a'); N(8, (i) => { const a = TAU * t * 0.5 * 2 + i * 0.785; L(c, 90 + cos(a) * 46, 110 + sin(a) * 46, 90 + cos(a) * 58, 110 + sin(a) * 58, '#ffc65a', 6); }); [[104, 134, 26], [136, 122, 32], [168, 136, 24]].forEach(([x, y, r]) => C(c, x, y, r, '#cfdfe6')); R(c, 82, 134, 108, 26, '#cfdfe6', 13); N(3, (i) => { const k = fr(3 * t + i / 3); L(c, 108 + i * 28, 168 + k * 20, 104 + i * 28, 178 + k * 20, al('#5fb4f0', 1 - k), 5); }); N(4, (i) => R(c, 210, 80 + i * 26, 40 * (0.5 + 0.4 * wave(t, 1, i * 0.2)), 10, '#3a5462', 5)); });
  inP(6, (w, h) => { N(3, (i) => { const x = 34 + i * 74, q = 0.5 + 0.35 * wave(t, 1, i / 3), y = 180 - 120 * q; R(c, x, 56, 56, 126, '#0c151b', 12, '#2f4854', 3); clip(c, (z) => z.roundRect(x + 4, 60, 48, 118, 9), () => P(c, [[x, 190], ...N(9, (m) => [x + m * 7, y + 4 * sin(m * 0.9 + TAU * 3 * t + i)]), [x + 56, 190]], [TL, '#5fb4f0', OR][i])); }); });
  // 7: bar pam
  inP(7, (w, h) => N(22, (i) => { const v = 0.3 + 0.35 * (0.5 + 0.5 * sin(TAU * (2 * t - i / 11))) + 0.25 * fr(i * 0.618); R(c, 28 + i * 23.4, h - 34 - v * 250, 15, v * 250, LG(c, 0, h - 290, 0, h - 30, i % 5 === 2 ? OR : TL, al(i % 5 === 2 ? OR : TL, 0.25)), 6); }));
  // 8: jejari
  inP(8, (w, h) => { const cx = w / 2, cy = 200; N(4, (q) => P(c, N(6, (i) => [cx + cos(i * 1.047 - PI / 2) * 32 * (q + 1), cy + sin(i * 1.047 - PI / 2) * 32 * (q + 1)]), null, '#22343f', 2.5)); const p = N(6, (i) => { const r = 62 + 38 * wave(t, 1 + (i % 2), i * 0.17) + 16; return [cx + cos(i * 1.047 - PI / 2) * r, cy + sin(i * 1.047 - PI / 2) * r]; }); P(c, p, al(TL, 0.35), TL, 4); p.forEach(([x, y]) => C(c, x, y, 7, '#c9fff5')); });
  // 9: rangkaian injap
  inP(9, (w, h) => { const Nn = [[60, 120], [60, 200], [60, 280], [170, 160], [170, 250], [275, 205]], E1 = [[0, 3], [1, 3], [1, 4], [2, 4], [3, 5], [4, 5]]; E1.forEach(([a, b], i) => { L(c, ...Nn[a], ...Nn[b], '#2f4854', 6); N(3, (m) => { const k = fr(2 * t + m / 3 + i * 0.13); C(c, lp(Nn[a][0], Nn[b][0], k), lp(Nn[a][1], Nn[b][1], k), 5, '#8fe0ff'); }); }); Nn.forEach(([x, y], i) => { C(c, x, y, 19, DM, i === 5 ? OR : TL, 5); C(c, x, y, 7, i === 5 ? OR : TL); }); });
  // 10: garis masa jadual
  inP(10, (w, h) => { N(6, (i) => { const y = 66 + i * 46; R(c, 28, y, w - 56, 26, '#111c23', 8); const a = fr(i * 0.37) * 0.4, b = 0.25 + fr(i * 0.618) * 0.35; R(c, 28 + a * (w - 56), y, b * (w - 56), 26, [TL, '#5fb4f0', OR, '#8fb84a'][i % 4], 8); }); const x = 28 + fr(t) * (w - 56); L(c, x, 54, x, 340, al('#ffffff', 0.9 * ss(0, 0.04, fr(t)) * (1 - ss(0.96, 1, fr(t)))), 4); });
};
export const G0492FarmControlRoom = () => <Scene bg={BG} d={DRAW} />;
