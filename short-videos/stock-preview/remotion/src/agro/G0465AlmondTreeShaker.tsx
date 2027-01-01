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
const PK = '#d98c84', CRM = '#f3e6cd', OL = '#5f6b3a', DK = '#3b3426', GD = '#e2b04a';
const TX = 1080;
const BG = (c) => { c.fillStyle = CRM; c.fillRect(0, 0, W, H); c.fillStyle = LG(c, 0, 0, 0, 560, '#e9b3a4', '#f3d9c0', CRM); c.fillRect(0, 0, W, 620); N(18, (i) => { const a = PI + (i / 17) * PI; P(c, [[420, 640], [420 + cos(a) * 1700, 640 + sin(a) * 1700], [420 + cos(a + 0.085) * 1700, 640 + sin(a + 0.085) * 1700]], al('#fff6e2', 0.35)); }); C(c, 420, 640, 170, '#f7c86a'); P(c, [[0, 640], [260, 540], [480, 610], [760, 500], [1020, 600], [1300, 520], [1600, 610], [W, 540], [W, 700], [0, 700]], PK); P(c, [[260, 540], [300, 570], [240, 610], [330, 640], [480, 610]], al('#a95f5c', 0.5)); P(c, [[760, 500], [810, 550], [770, 590], [880, 640], [1020, 600]], al('#a95f5c', 0.5)); c.fillStyle = '#c9a25a'; c.fillRect(0, 670, W, 410);
  N(5, (j) => { const y = 690 + j * j * 7, s = 0.24 + j * 0.07; N(15, (i) => { const x = (i - 7) * 210 * s * 2.2 + 960 + (j % 2) * 60; if (abs(x - TX) < 300 && j > 2) return; R(c, x - 6 * s * 2, y - 60 * s, 12 * s * 2, 70 * s, DK); E(c, x, y - 120 * s, 105 * s, 80 * s, OL); E(c, x - 20 * s, y - 140 * s, 70 * s, 46 * s, '#7d8a4a'); E(c, x + 30 * s, y + 10 * s, 100 * s, 12 * s, al(DK, 0.25)); }); }); N(7, (i) => P(c, [[960 + (i - 3) * 90, 760], [960 + (i - 3) * 110, 760], [960 + (i - 3) * 560 + 60, H], [960 + (i - 3) * 560 - 60, H]], al('#a8803a', 0.5))); };
const FG = (c) => grain(c, 0.42);
const CN = (() => { const r = mulberry32(15); return N(95, () => { const a = r() * TAU, d = sqrt(r()); return [cos(a) * d * 330, sin(a) * d * 210, 44 + r() * 40, floor(r() * 3), r()]; }); })();
const DRAW = (c, t) => {
  t = fr(t + 0.25); const on = win(t, 0.12, 0.2, 0.62, 0.72), j = on * 7 * sin(TAU * 50 * t), GY = 965;
  E(c, TX + 60, GY + 22, 560, 40, al(DK, 0.28));
  // traktor di kiri
  const q = -560; at(c, TX + q, GY, 0, 1, () => { R(c, 150, -150, 330, 34, '#8a3a34', 8); R(c, 150, -150, 330, 9, '#c96a5e', 4); P(c, [[-190, -130], [-180, -230], [20, -240], [20, -110], [-190, -100]], '#a8433b', DK, 7); N(4, (i) => L(c, -170 + i * 36, -210, -170 + i * 36, -140, DK, 7)); P(c, [[10, -110], [10, -370], [150, -370], [176, -110]], CRM, DK, 7); R(c, 30, -350, 104, 120, '#9fb8a8', 8, DK, 6); R(c, -8, -386, 184, 24, '#a8433b', 8, DK, 6); R(c, -140, -310, 14, 84, DK, 5); N(4, (i) => { const k = fr(2 * t + i / 4); C(c, -133 - k * 60, -320 - k * 110, 12 + k * 34, al(DK, 0.24 * (1 - k))); }); [[-130, 62], [110, 104]].forEach(([x, r]) => { C(c, x, -r, r, DK); C(c, x, -r, r * 0.56, GD); N(6, (i) => C(c, x + cos(i * 1.047) * r * 0.36, -r + sin(i * 1.047) * r * 0.36, r * 0.07, DK)); C(c, x, -r, r * 0.13, DK); }); });
  // batang + pengapit
  const sway = (h) => j * h; M(c, [[TX - 40, GY], [TX - 26 + sway(0.5), GY - 150], [TX - 34 + sway(1), GY - 330], [TX - 130 + sway(1.3), GY - 480]], null, DK, 40, true); M(c, [[TX - 6, GY], [TX + sway(0.5), GY - 150], [TX + 6 + sway(1), GY - 330], [TX + 130 + sway(1.3), GY - 500]], null, DK, 46, true); M(c, [[TX - 14, GY], [TX - 10 + sway(0.5), GY - 160], [TX - 16 + sway(1), GY - 320]], null, '#6d5a40', 16, true); R(c, TX - 90, GY - 178, 150, 62, '#a8433b', 14, DK, 7); R(c, TX - 78, GY - 168, 126, 14, '#c96a5e', 6); R(c, TX - 240, GY - 160, 160, 28, GD, 8, DK, 6);
  // kanopi
  CN.forEach(([x, y, s, k, p], i) => { const ox = sway(1.7 + p) , oy = on * 4 * sin(TAU * (50 * t + p)); C(c, TX + x + ox, GY - 620 + y + oy, s, ['#4c5830', OL, '#7d8a4a'][k]); }); CN.forEach(([x, y, s, k, p], i) => { const ox = sway(1.7 + p); N(3, (m) => leaf(c, TX + x + ox + (m - 1) * 22, GY - 620 + y + (m % 2) * 16, p * 6 + m, 40, 9, m % 2 ? '#98a65c' : '#3f4a28')); if (i % 2) { E(c, TX + x * 0.95 + ox, GY - 610 + y * 0.95, 13, 17, GD, DK, 3.5, 0.3); } });
  // badam jatuh
  N(150, (i) => { const k = fr(3 * t + i * 0.618), o = win(fr(t - k * 0.2), 0.12, 0.2, 0.62, 0.72); if (o < 0.3) return; const x0 = TX + (fr(i * 0.377) - 0.5) * 660, x = lp(x0, TX + (x0 - TX) * 0.86, k), yE = GY - 130 - 130 * pow(abs(x - TX) / 420, 1.2), y = lp(GY - 560 + 130 * fr(i * 0.91), yE, k * k); at(c, x, y, i + k * 9, 1, () => { M(c, [[0, -17], [11, -2], [7, 14], [-7, 14], [-11, -2]], i % 3 ? GD : '#c98a3a', DK, 3); }); });
  // payung terbalik
  const um = (front) => { c.beginPath(); if (!front) { c.ellipse(TX, GY - 262, 470, 62, 0, PI, 0); c.ellipse(TX, GY - 262, 470, 62, 0, 0, PI); pt(c, '#8a3a34', DK, 7); } else { c.ellipse(TX, GY - 262, 470, 62, 0, 0, PI); c.quadraticCurveTo(TX - 330, GY - 130, TX - 90, GY - 92); c.lineTo(TX + 90, GY - 92); c.quadraticCurveTo(TX + 330, GY - 130, TX + 470, GY - 262); pt(c, '#f3e6cd', DK, 7); N(7, (i) => { const u = (i + 1) / 8, a = PI * u; const x = TX + cos(a) * 470, y = GY - 262 + sin(a) * 62; c.beginPath(); c.moveTo(x, y); c.quadraticCurveTo(TX + cos(a) * 320, GY - 140 + sin(a) * 14, TX + cos(a) * 88, GY - 92); pt(c, null, i % 2 ? PK : DK, i % 2 ? 26 : 5); }); } };
  um(true); N(3, (i) => { const k = fr(3 * t + i / 3); E(c, TX + (i - 1) * 90, GY - 250, 14, 9, GD, DK, 3); }); R(c, TX - 96, GY - 96, 192, 54, '#a8433b', 10, DK, 7); [-60, 60].forEach((x) => { C(c, TX + x, GY - 22, 34, DK); C(c, TX + x, GY - 22, 14, GD); });
};
export const G0465AlmondTreeShaker = () => <Scene bg={BG} d={DRAW} fg={FG} />;
