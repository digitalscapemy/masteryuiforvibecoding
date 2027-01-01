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
const MT = '#9fd6c4', OR = '#f0803c', CR = '#f8ecd2', DK = '#2f3a44', TE = '#3f8f8a';
const BG = (c) => { c.fillStyle = CR; c.fillRect(0, 0, W, H); P(c, [[0, 0], [W, 0], [W, 560], [0, 560]], '#e9f0dc'); N(9, (i) => { const x = i * 240 - 40; P(c, [[x, 330], [x + 240, 330], [x + 240, 210]], MT); P(c, [[x, 330], [x + 240, 210], [x + 240, 190], [x - 10, 318]], TE); R(c, x + 28, 370, 184, 130, '#cfe9dc', 6); R(c, x + 28, 370, 184, 130, null, 6, TE, 5); L(c, x + 120, 370, x + 120, 500, TE, 4); L(c, x + 28, 435, x + 212, 435, TE, 4); C(c, x + 170, 408, 16, '#ffd08a'); }); c.fillStyle = MT; c.fillRect(0, 560, W, 340); c.fillStyle = al(TE, 0.25); N(24, (i) => c.fillRect(i * 80, 560, 5, 340)); R(c, 0, 552, W, 16, TE); c.fillStyle = DK; c.fillRect(0, 900, W, 190); };
const FG = (c) => grain(c, 0.35);
const DRAW = (c, t) => {
  const n = 3, SP = 640, f = fr(t * n), mv = ss(0.55, 0.98, f) * SP, work = win(f, 0.05, 0.12, 0.46, 0.54), idx = floor(t * n + 1e-9);
  R(c, -20, 838, W + 40, 62, '#55646e', 0); N(40, (i) => { const x = fr(i / 40 + (idx % 1 + mv / SP) * 0 + (mv) / (40 * 53.33)) * (40 * 53.33) - 60; C(c, x, 869, 19, DK); C(c, x, 869, 8, CR); L(c, x, 869, x + 16 * cos(mv / 19), 869 + 16 * sin(mv / 19), CR, 4); }); R(c, -20, 826, W + 40, 14, OR);
  const wheel = (x, y, r, k) => { C(c, x, y, r, DK); N(14, (i) => at(c, x, y, i * TAU / 14, 1, () => R(c, r - 5, -6, 13, 12, DK, 3))); C(c, x, y, r * 0.58, CR); C(c, x, y, r * 0.5, OR); N(5, (i) => C(c, x + cos(i * 1.257) * r * 0.32, y + sin(i * 1.257) * r * 0.32, r * 0.07, DK)); C(c, x, y, r * 0.12, CR); };
  const trac = (x, st) => { const y = 826; // st 0 casis, 1 +enjin/hud, 2 +kabin, 3 +roda
    R(c, x - 190, y - 96, 400, 34, DK, 8); R(c, x - 196, y - 20, 420, 20, TE, 5); [-150, 170].forEach((d) => R(c, x + d - 12, y - 66, 24, 50, TE)); if (st >= 1) { P(c, [[x - 10, y - 92], [x - 10, y - 206], [x + 180, y - 190], [x + 214, y - 160], [x + 214, y - 92]], OR, DK, 6); N(5, (i) => L(c, x + 50 + i * 26, y - 168, x + 50 + i * 26, y - 120, DK, 7)); R(c, x + 96, y - 270, 15, 74, DK, 4); C(c, x + 196, y - 142, 15, '#fff3c4', DK, 4); } if (st >= 2) { P(c, [[x - 180, y - 92], [x - 172, y - 196], [x - 150, y - 320], [x - 20, y - 320], [x + 2, y - 196], [x + 2, y - 92]], OR, DK, 6); P(c, [[x - 150, y - 200], [x - 136, y - 300], [x - 34, y - 300], [x - 16, y - 200]], '#cfe9f0', DK, 5); R(c, x - 176, y - 340, 178, 24, CR, 8, DK, 5); } if (st >= 3) { wheel(x - 106, y - 104, 104); wheel(x + 168, y - 66, 66); } };
  for (let i = -1; i < 4; i++) { const x = 320 + i * SP + mv; let st = i + 1; if (i >= 0) st = i + 1 - (f < 0.3 ? 1 : 0); else st = 0; if (i === -1) st = 0; trac(x, min(3, i < 0 ? 0 : st)); }
  // pemasangan: bahagian turun dari atas pada setiap stesen
  const dn = ss(0.06, 0.3, f); if (f < 0.3) { const y = 826 - 420 * (1 - dn); [0, 1, 2].forEach((s) => { const x = 320 + s * SP; c.save(); c.translate(0, -420 * (1 - dn)); const Y = 826; if (s === 0) { P(c, [[x - 10, Y - 92], [x - 10, Y - 206], [x + 180, Y - 190], [x + 214, Y - 160], [x + 214, Y - 92]], OR, DK, 6); N(5, (i) => L(c, x + 50 + i * 26, Y - 168, x + 50 + i * 26, Y - 120, DK, 7)); R(c, x + 96, Y - 270, 15, 74, DK, 4); C(c, x + 196, Y - 142, 15, '#fff3c4', DK, 4); } if (s === 1) { P(c, [[x - 180, Y - 92], [x - 172, Y - 196], [x - 150, Y - 320], [x - 20, Y - 320], [x + 2, Y - 196], [x + 2, Y - 92]], OR, DK, 6); P(c, [[x - 150, Y - 200], [x - 136, Y - 300], [x - 34, Y - 300], [x - 16, Y - 200]], '#cfe9f0', DK, 5); R(c, x - 176, Y - 340, 178, 24, CR, 8, DK, 5); } if (s === 2) { wheel(x - 106, Y - 104, 104); wheel(x + 168, Y - 66, 66); } c.restore(); }); }
  // lengan robot
  R(c, -20, 96, W + 40, 34, TE, 0); R(c, -20, 104, W + 40, 8, MT); [0, 1, 2].forEach((s) => { const x0 = 320 + s * SP; const hx = [x0 + 100, x0 - 86, x0 + 20][s], hy0 = [620, 486, 640][s]; const ty = f < 0.3 ? hy0 - 420 * (1 - dn) - 20 : lp(hy0 - 20, 330, ss(0.52, 0.72, f)) * 1 - 0; const yy = f > 0.72 ? lp(330, hy0 - 440, ss(0.72, 1, f)) : ty; const bx = hx - 170, by = 130, L1 = 260, L2 = 260, dx = hx - bx, dy = max(60, yy - by), D = min(hypot(dx, dy), L1 + L2 - 3), a = atan2(dy, dx), q = Math.acos(D / (2 * L1)), kx = bx + cos(a + q) * L1, ky = by + sin(a + q) * L1, ex = bx + cos(a) * D, ey = by + sin(a) * D; [[bx, by, kx, ky, 44], [kx, ky, ex, ey, 32]].forEach(([p, r, u, v, w]) => { L(c, p, r, u, v, DK, w + 12); L(c, p, r, u, v, CR, w); L(c, p, r, u, v, OR, 7); }); C(c, bx, by, 38, OR, DK, 7); C(c, kx, ky, 27, OR, DK, 7); C(c, ex, ey, 18, CR, DK, 6); [-1, 1].forEach((m) => P(c, [[ex + m * 8, ey + 10], [ex + m * 34, ey + 26], [ex + m * 28, ey + 50]], null, DK, 11, true));
    const wx = x0 + [214, -184, -106][s], wy = 826 - [150, 196, 104][s], ax = wx + [150, -150, -170][s], w2 = win(f, 0.3, 0.33, 0.46, 0.5); const q2 = 1 - w2; const px = lp(wx, ax, q2 * 0.55), py = wy - 90 * q2; L(c, ax, 826, ax + (ax > wx ? 26 : -26), wy - 130, DK, 34); L(c, ax, 826, ax + (ax > wx ? 26 : -26), wy - 130, TE, 22); L(c, ax + (ax > wx ? 26 : -26), wy - 130, px, py, DK, 26); L(c, ax + (ax > wx ? 26 : -26), wy - 130, px, py, MT, 15); C(c, ax + (ax > wx ? 26 : -26), wy - 130, 21, OR, DK, 6); if (w2 > 0.3) { glow(c, wx, wy, 130, '#fff0b0', w2 * (0.6 + 0.4 * sin(TAU * 90 * t))); N(16, (i) => { const k = fr(t * 30 + i * 0.618), e = -PI * fr(i * 0.377) + (i % 2 ? 0.3 : -0.3); L(c, wx + cos(e) * 120 * k, wy + sin(e) * 110 * k + 130 * k * k, wx + cos(e) * (120 * k + 18), wy + sin(e) * (110 * k + 16) + 130 * k * k + 10 * k, al(i % 3 ? '#ffd25e' : '#ffffff', w2 * (1 - k)), 5); }); } });
};
export const G0496TractorAssembly = () => <Scene bg={BG} d={DRAW} fg={FG} />;
