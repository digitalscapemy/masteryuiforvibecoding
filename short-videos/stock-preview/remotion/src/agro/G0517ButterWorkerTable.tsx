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
const I = iso(960, 420, 105);
const BG = (c) => { c.fillStyle = LG(c, 0, 0, W, H, '#dcebf2', '#bcd6e4'); c.fillRect(0, 0, W, H); for (let j = -3; j < 6; j++) for (let i = -4; i < 7; i++) { const p = [I(i, j, -1.6), I(i + 1, j, -1.6), I(i + 1, j + 1, -1.6), I(i, j + 1, -1.6)]; P(c, p, (i + j) % 2 ? '#6fa3c4' : '#f4f8fa', '#a9c6d6', 2); } const sd = [I(-1.8, -0.4, -1.58), I(4.2, -0.4, -1.58), I(4.2, 3.2, -1.58), I(-1.8, 3.2, -1.58)]; P(c, sd, al('#2f4f66', 0.25)); [[-1.5, 0.1], [3.6, 0.1], [-1.5, 2.3]].forEach(([x, y]) => box(c, I, x, y, -1.6, 0.26, 0.26, 1.7, '#b98450', '#8a5a30')); };
// meja condong: z menurun sepanjang x
const zt = (x) => 0.55 - 0.075 * (x + 1.7);
const DRAW = (c, t) => {
  t = fr(t + 0.1); const q = (x, y, z = 0) => I(x, y, zt(x) + z); const plank = (x0, x1, y0, y1, z0, z1, k) => { P(c, [q(x0, y1, z0), q(x1, y1, z0), q(x1, y1, z1), q(x0, y1, z1)], sh(k, -0.14), sh(k, -0.4), 2); P(c, [q(x1, y0, z0), q(x1, y1, z0), q(x1, y1, z1), q(x1, y0, z1)], sh(k, -0.34), sh(k, -0.4), 2); P(c, [q(x0, y0, z1), q(x1, y0, z1), q(x1, y1, z1), q(x0, y1, z1)], sh(k, 0.14), sh(k, -0.4), 2); };
  box(c, I, 3.6, 2.3, -1.6, 0.26, 0.26, 1.7, '#b98450', '#8a5a30'); plank(-1.8, 4.0, -0.2, 2.8, -0.24, 0, '#d9a86a'); for (let i = 1; i < 6; i++) L(c, ...q(-1.8, -0.2 + i * 0.5), ...q(4.0, -0.2 + i * 0.5), al('#8a5a30', 0.35), 2.5); plank(-1.8, 4.0, -0.2, 0.0, 0, 0.3, '#c98f52');
  // mentega: bentuk mengalir mengikut kedudukan penggelek
  const s = -cos(TAU * 2 * t), rx = 1.1 + 1.45 * s, hgt = (x) => { const d = (x - rx) / 0.52, e = cl((x + 1.0) / 0.5) * cl((3.35 - x) / 0.5); return (0.34 + 0.05 * sin(x * 9)) * pow(e, 0.5) * (1 - 0.72 * Math.exp(-d * d)) + 0.13 * e * (Math.exp(-(((x - rx - 0.75) / 0.26) ** 2)) + Math.exp(-(((x - rx + 0.75) / 0.26) ** 2))); };
  const n = 60; for (let i = 0; i < n; i++) { const x0 = -1.0 + 4.35 * i / n, x1 = -1.0 + 4.35 * (i + 1.1) / n, h0 = hgt(x0), h1 = hgt(x1), yb = 0.32 + 0.1 * sin(x0 * 3), yf = 2.28 + 0.12 * sin(x0 * 2.3 + 1), sl = cl((h1 - h0) * -6, -0.3, 0.3); P(c, [q(x0, yf, 0), q(x1, yf, 0), q(x1, yf, h1), q(x0, yf, h0)], '#eebf4a'); P(c, [q(x0, yb, h0), q(x1, yb, h1), q(x1, yf, h1), q(x0, yf, h0)], sh('#ffdf7a', sl)); } N(34, (i) => { const x = -0.9 + fr(i * 0.618) * 4.1, y = 0.5 + fr(i * 0.377) * 1.6; if (abs(x - rx) < 0.5) return; const p = q(x, y, hgt(x)); L(c, p[0], p[1], p[0] + 26, p[1] + 14, al('#fff3c0', 0.75), 4); });
  // titisan susu
  N(12, (i) => { const k = fr(t + i / 12), x = -0.8 + k * 4.8, p = q(x, 2.5 + 0.08 * sin(i * 3), 0.01); E(c, p[0], p[1], 9, 5, al('#ffffff', 0.9 * ss(0, 0.1, k))); }); 
  // penggelek beralur (paksi y)
  const R0 = 0.44, ro = (rx / R0) * 1, nf = 12, zc = zt(rx) + 0.15 + R0, qq = (a, y, r) => I(rx + cos(a) * r, y, zc + sin(a) * r); const y0 = 0.15, y1 = 2.45; const ends = []; for (let j = 0; j < nf * 2; j++) { const a0 = -ro + j * TAU / (nf * 2), a1 = -ro + (j + 1) * TAU / (nf * 2), r0 = j % 2 ? R0 : R0 * 0.8, r1 = j % 2 ? R0 * 0.8 : R0, am = (a0 + a1) / 2; ends.push([a0, r0]); if (cos(am) + sin(am) < -0.25) continue; const lit = sin(am) * 0.35 + (j % 2 ? -0.16 : 0.1); P(c, [qq(a0, y0, r0), qq(a0, y1, r0), qq(a1, y1, r1), qq(a1, y0, r1)], sh('#c98f52', lit), sh('#8a5a30', -0.1), 1.5); } P(c, ends.map(([a, r]) => qq(a, y1, r)), '#e3b67c', '#8a5a30', 3); P(c, N(20, (i) => qq(i * TAU / 20, y1 + 0.02, 0.13)), '#8a5a30'); L(c, ...I(rx, y1, zc), ...I(rx, y1 + 0.5, zc), '#7a4e28', 20); const ca = -ro, hp = [rx + cos(ca) * 0.5, zc + sin(ca) * 0.5]; L(c, ...I(rx, y1 + 0.5, zc), ...I(hp[0], y1 + 0.5, hp[1]), '#5f6f7a', 19); L(c, ...I(hp[0], y1 + 0.5, hp[1]), ...I(hp[0], y1 + 0.95, hp[1]), '#c98f52', 26); { const e = I(hp[0], y1 + 0.95, hp[1]); E(c, e[0], e[1], 13, 15, '#e3b67c', '#8a5a30', 3); }
  plank(-1.8, 4.0, 2.62, 2.8, 0, 0.3, '#c98f52');
  // muncung + baldi
  const sp = q(4.0, 1.3, 0); { const g0 = q(4.0, 1.1, 0.02), g1 = q(4.0, 1.55, 0.02), g2 = I(4.45, 1.4, zt(4) - 0.12), g3 = I(4.45, 1.2, zt(4) - 0.12); P(c, [g0, g1, g2, g3], '#e3b67c', '#8a5a30', 3); const b = I(4.6, 1.5, -1.6), o = I(4.47, 1.3, zt(4) - 0.14); const by = b[1] - 150; E(c, b[0] + 8, b[1] + 6, 104, 42, al('#2f4f66', 0.25)); E(c, b[0], by, 92, 36, '#8fa3ae'); E(c, b[0], by + 9, 80, 29, '#fffaf0'); N(6, (i) => { const k = fr(4 * t + i / 6), y = lp(o[1], by + 8, k * k); E(c, o[0] + 4 * k, y, 6, 11, '#ffffff'); }); const k = fr(4 * t); E(c, o[0] + 4, by + 9, 52 * k, 19 * k, null, al('#cfd9dd', 1 - k), 3.5); c.beginPath(); c.ellipse(b[0], by, 92, 36, 0, 0, PI); c.lineTo(b[0] - 76, b[1]); c.ellipse(b[0], b[1], 76, 29, 0, PI, 0, true); c.closePath(); pt(c, LG(c, b[0] - 92, 0, b[0] + 92, 0, '#7f95a2', '#e9f0f3', '#9fb2bd', '#62798a')); [0.3, 0.75].forEach((u) => { c.beginPath(); c.ellipse(b[0], lp(by, b[1], u), lp(92, 76, u), 31, 0, 0.1, PI - 0.1); pt(c, null, al('#4f6676', 0.6), 5); }); }
};
export const G0517ButterWorkerTable = () => <Scene bg={BG} d={DRAW} />;
