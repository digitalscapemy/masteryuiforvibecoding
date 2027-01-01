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
const ZN = ['#5b3b8c', '#3f6fb0', '#2fa08c', '#8fc84a', '#f2d648'];
const fld = (x, y) => 0.5 + 0.27 * sin((x / 1920) * TAU + y / 230) + 0.2 * sin((x / 1920) * TAU * 2 - y / 170 + 2) + 0.12 * cos(y / 110 + (x / 1920) * TAU * 3);
let MAP; const DRAW = (c, t) => {
  MAP ??= (() => { const q = mk(W, H, 1), g = 30; for (let y = 0; y < H; y += g) for (let x = 0; x < W; x += g) { const v = floor(cl(fld(x, y), 0, 0.999) * 5); q.fillStyle = ZN[v]; q.fillRect(x, y, g + 1, g + 1); q.fillStyle = al('#ffffff', ((x * 7 + y * 13) % 11) / 11 * 0.06); q.fillRect(x + 1.5, y + 1.5, g - 3, g - 3); } for (let y = 0; y < H; y += g) { q.fillStyle = al('#0c1024', 0.1); q.fillRect(0, y, W, 1.5); } for (let x = 0; x < W; x += g) { q.fillStyle = al('#0c1024', 0.1); q.fillRect(x, 0, 1.5, H); } return q.canvas; })();
  const off = fr(t) * W; c.drawImage(MAP, -off, 0); c.drawImage(MAP, W - off, 0);
  // kontur
  const X = 1020, Y = 560, rate = (() => { let v = 0; N(7, (i) => (v += fld(X - 120 + off, Y - 270 + i * 90))); return cl(v / 7, 0.1, 0.95); })();
  // jalur telah ditabur
  for (let y = Y - 330; y <= Y + 330; y += 22) { const nn = 26; for (let i = 0; i < nn; i++) { const x = X - 200 - i * 46 - (((y * 7) % 46) + 46) % 46; if (x < -10) break; const k = fld(fr((x + off) / W) * W, y); const sx = (floor((x + off) / 1) * 1); C(c, x, y + 7 * sin(x / 9 + y), 2.5 + 5 * k, al('#ffffff', 0.5)); } }
  N(4, (i) => L(c, -10, Y + [-62, -40, 40, 62][i], X - 160, Y + [-62, -40, 40, 62][i], al('#0c1024', 0.28), 11));
  // kipas butiran
  const n = floor(90 + 330 * rate); [-1, 1].forEach((s) => { const D0 = [X - 190, Y + s * 46]; P(c, [D0, ...N(25, (i) => { const a = PI + s * -0.15 - s * (i / 24) * 1.75, R1 = 400; return [D0[0] + cos(a) * R1 * 0.95, D0[1] + sin(a) * R1]; })], RG(c, D0[0], D0[1], 400, al('#ffffff', 0.25 * rate + 0.1), al('#ffffff', 0))); N(n, (i) => { const k = fr(5 * t + i * 0.618), a = PI - s * (fr(i * 0.377) * 1.75 + 0.1) + k * s * -0.25, d = 30 + 380 * k; const x = D0[0] + cos(a) * d * 0.95, y = D0[1] + sin(a) * d; C(c, x, y, 3.2 + 1.8 * fr(i * 0.77), al('#ffffff', 1 - pow(k, 3))); }); at(c, D0[0], D0[1], s * TAU * 10 * t, 1, () => { C(c, 0, 0, 36, '#dfe6ee', '#3a4560', 4); N(4, (q) => at(c, 0, 0, q * 1.57, 1, () => R(c, 4, -4, 32, 8, '#3a4560', 3))); }); });
  // mesin
  at(c, X, Y, 0, 1, () => { R(c, -166, -86, 420, 190, al('#0c1024', 0.25), 24); R(c, -170, -84, 120, 168, '#ff7043', 14); R(c, -158, -72, 96, 144, '#a83a1c', 10); N(60, (i) => C(c, -152 + fr(i * 0.618) * 84, -66 + fr(i * 0.377) * 132, 8, i % 3 ? '#f4f0e4' : '#dcd4c0')); R(c, -52, -8, 60, 16, '#2a3048', 4); [[-10, -94, 110, 36], [-10, 58, 110, 36], [150, -76, 72, 26], [150, 50, 72, 26]].forEach(([x, y, w, h]) => { R(c, x, y, w, h, '#1c2133', 9); N(8, (i) => { const q = fr(i / 8 + t * 20) * (w - 8); L(c, x + 4 + q, y + 3, x + 4 + q, y + h - 3, '#4a5470', 4); }); }); P(c, [[84, -38], [226, -28], [238, -14], [238, 14], [226, 28], [84, 38]], '#ffffff'); P(c, [[84, -38], [226, -28], [234, -18], [84, -14]], '#dfe6ee'); R(c, 0, -52, 100, 104, '#2a3048', 18); R(c, 14, -38, 70, 76, '#5f7fb8', 12); R(c, 26, -28, 42, 56, '#ffffff', 10); C(c, 47, 0, 10, '#ff7043'); });
  // tolok kadar
  R(c, 90, 90, 400, 200, al('#0c1024', 0.72), 26); N(5, (i) => R(c, 124 + i * 68, 222, 60, 26, ZN[i], 8)); const px = 124 + rate * 332; P(c, [[px, 216], [px - 14, 190], [px + 14, 190]], '#ffffff'); N(20, (i) => { const v = cl(fld(X + off - 480 + i * 24, Y), 0, 1); R(c, 124 + i * 17, 176 - v * 56, 11, v * 56, i === 19 ? '#ffffff' : al('#ffffff', 0.45), 3); });
};
export const G0460PrescriptionSpreader = () => <Scene d={DRAW} />;
