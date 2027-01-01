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
const PLM = '#4a2446', FR2 = '#eaf1f8';
const BG = (c) => { c.fillStyle = LG(c, 0, 0, 0, H, '#cfdff0', '#eef2f8', '#fbe6d6'); c.fillRect(0, 0, W, H); C(c, 1560, 300, 96, '#ffb27a'); glow(c, 1560, 300, 330, '#ffd0a8', 0.7); N(4, (j) => P(c, [[0, H], ...N(60, (i) => [i * 33, 560 + j * 62 + (44 - j * 8) * sin(i * 0.11 + j * 1.7) + 9 * sin(i * 0.4 + j)]), [W, H]], al(['#b9cbe0', '#c9d5e6', '#dbe3ef', '#f3f5f9'][j], 1), al(PLM, 0.25), 2)); for (let i = 0; i < 26; i++) { L(c, i * 80, 700 + (i % 3) * 6, 960 + (i * 80 - 960) * 2.6, H, al(PLM, 0.06), 3); } c.fillStyle = '#f7f8fb'; c.fillRect(0, 930, W, 160); };
const SP = 480; // pokok bergerak ke kiri, satu pokok setiap 1/2 gelung
const CAN = [-190, -128, -66, 0, 62, 124, 188];
const DRAW = (c, t) => {
  const GY = 940, WY = 640, mvS = fr(t * 2), mv = mvS * SP; L(c, 0, GY, W, GY, al(PLM, 0.6), 4); [WY, WY - 130, WY - 250].forEach((y) => L(c, 0, y, W, y, al(PLM, 0.55), 3));
  const AX = [700, 1180], st = [0.25, 0.75];
  N(7, (i) => { const x = (i - 1) * SP - mv + 120, px = x + SP / 2; R(c, px - 9, 330, 18, 620, al('#8a7a92', 1), 3, PLM, 3);
    M(c, [[x - 12, GY], [x - 20, GY - 120], [x - 4, GY - 220], [x - 30, WY + 6], [x - 210, WY - 6], [x - 214, WY - 20], [x, WY - 26], [x + 212, WY - 20], [x + 208, WY - 4], [x + 34, WY + 8], [x + 24, GY - 200], [x + 16, GY - 110], [x + 20, GY]], '#8f6a78', PLM, 4); N(5, (q) => M(c, [[x - 8 + q * 5, GY - 20], [x - 12 + q * 6, GY - 130], [x - 2 + q * 4, GY - 230]], null, al(PLM, 0.4), 2, true)); N(18, (q) => C(c, x - 190 + q * 22, WY - 24, 4, '#fff'));
    CAN.forEach((d, q) => { const cx = x + d, arm = cx > 940 ? 1 : 0; // dipotong bila melepasi lengan: ganjil oleh lengan kanan, genap oleh kiri
      const A0 = q % 2 ? AX[1] : AX[0], cut = ss(A0 + 14, A0 - 6, cx), stub = 44, full = 300 + ((q * 53) % 90), by = WY - 24; const pth = (h0, h1, off, rot) => at(c, cx + off[0], by + off[1], rot, 1, () => { const P0 = N(7, (m) => { const u = lp(h0, h1, m / 6); return [14 * sin(u / 60 + q) * (u / full) + (q - 3) * 0.06 * u, -u]; }); M(c, P0, null, PLM, 11, true); M(c, P0, null, '#c98a5a', 6.5, true); N(5, (m) => { const u = 60 + m * 58; if (u > h0 && u < h1) C(c, 14 * sin(u / 60 + q) * (u / full) + (q - 3) * 0.06 * u + (m % 2 ? 7 : -7), -u, 5.5, '#e0a06a', PLM, 2.5); }); }); pth(0, stub, [0, 0], 0); if (cut < 0.5) pth(stub, full, [0, 0], 0.02 * wave(t, 2, q * 0.1)); else { const k = cl((A0 - cx) / 300); if (k < 1) ga(c, 1 - ss(0.8, 1, k), () => pth(stub, full, [(q % 2 ? 1 : -1) * 20 * k, k * k * 620], (q % 2 ? 1 : -1) * k * 1.5)); E(c, cx + 3, by - stub, 6, 4, '#f6dcae', PLM, 2); } }); });
  // rel jentera
  R(c, 360, 90, 1160, 74, '#ffffff', 26, PLM, 6); R(c, 384, 110, 1112, 12, al('#ff8a4a', 0.9), 6); [430, 1450].forEach((x) => { R(c, x - 20, 160, 40, 690, al('#ffffff', 0.85), 10, PLM, 5); C(c, x, 880, 66, '#fff', PLM, 7); N(6, (i) => { const a = TAU * 1 * t + i * 1.047; L(c, x + cos(a) * 20, 880 + sin(a) * 20, x + cos(a) * 54, 880 + sin(a) * 54, PLM, 5); }); C(c, x, 880, 16, '#ff8a4a', PLM, 5); });
  AX.forEach((X, j) => { // sasaran: cane terdekat bagi lengan itu
    let best = 1e9, tx = X; N(7, (i) => CAN.forEach((d, q) => { if ((q % 2 ? 1 : 0) !== j) return; const cx = (i - 1) * SP - mv + 120 + d; if (abs(cx - X) < abs(best)) { best = cx - X; } })); const near = Math.exp(-((best / 30) ** 2)), follow = X + cl(best, -34, 34) * 0.9, ex = follow, ey = WY - 90 - 46 * (1 - near), sx = X + (j ? 130 : -130), sy = 200, L1 = 210, L2 = 210, dx = ex - sx, dy = ey - 40 - sy, D = min(hypot(dx, dy), L1 + L2 - 2), a = atan2(dy, dx), qq = Math.acos(D / (2 * L1)) * (j ? -1 : 1), kx = sx + cos(a + qq) * L1, ky = sy + sin(a + qq) * L1; [[sx, sy, kx, ky, 42], [kx, ky, ex, ey - 40, 32]].forEach(([x0, y0, x1, y1, w]) => { L(c, x0, y0, x1, y1, PLM, w + 10); L(c, x0, y0, x1, y1, '#ffffff', w); L(c, x0, y0, x1, y1, al('#ff8a4a', 0.75), 6); }); [[sx, sy, 34], [kx, ky, 26]].forEach(([x, y, r]) => { C(c, x, y, r, '#fff', PLM, 6); C(c, x, y, r * 0.4, '#ff8a4a'); }); C(c, ex, ey - 40, 20, '#fff', PLM, 5); const o = 0.1 + 0.5 * (1 - near); [-1, 1].forEach((s) => at(c, ex, ey - 40, s * o, 1, () => { M(c, [[0, 0], [s * 15, 30], [s * 13, 66], [0, 84], [s * 2, 40]], '#dfe6ee', PLM, 4.5); })); if (near > 0.5) N(6, (i) => { const e = i * 1.047; L(c, ex + cos(e) * 26, ey + 22 + sin(e) * 26, ex + cos(e) * (26 + 22 * near), ey + 22 + sin(e) * (26 + 22 * near), al('#ff8a4a', near), 4.5); }); R(c, sx - 46, 150, 92, 30, '#ffb27a', 8, PLM, 5); });
  N(40, (i) => { const k = fr(i * 0.618 + t), x = fr(i * 0.377 - t * 0) * W + 40 * sin(TAU * (k + i * 0.1)); C(c, x, k * 1100 - 10, 3 + (i % 3), al('#ffffff', 0.95)); });
};
export const G0487VinePruningArms = () => <Scene bg={BG} d={DRAW} />;
