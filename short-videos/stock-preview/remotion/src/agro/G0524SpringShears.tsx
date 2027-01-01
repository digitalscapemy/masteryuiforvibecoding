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
const BG = (c) => { c.fillStyle = LG(c, 0, 0, W, H, '#cfdac6', '#b3c4aa', '#8fa588'); c.fillRect(0, 0, W, H); glow(c, 560, 300, 800, '#f4f9ee', 0.6); };
const LK = (() => { const r = mulberry32(13), o = []; N(7, (j) => N(24, (i) => o.push({x: 860 + i * 48 + r() * 24 + (j % 2) * 20, y: 620 + j * 70 + r() * 22, s: 34 + r() * 20, a: r() * 6, p: r(), d: r() > 0.5 ? 1 : -1, j}))); return o; })();
const lock = (c, x, y, s, a, d, tone = 0) => { const k = ['#fffaf0', '#f4e9d6', '#e6d6bc'][tone]; E(c, x + 4, y + 8, s * 0.95, s * 0.8, al('#7a6a4a', 0.16)); C(c, x, y, s * 0.92, RG(c, x - s * 0.3, y - s * 0.35, s * 1.3, '#ffffff', k, sh(k, -0.18))); for (let q = 0; q < 3; q++) { c.beginPath(); for (let i = 0; i <= 18; i++) { const u = i / 18, e = a + q * 2.1 + d * u * 5.4, r = s * 0.86 * (1 - u * 0.84); c[i ? 'lineTo' : 'moveTo'](x + cos(e) * r, y + sin(e) * r); } pt(c, null, al(q ? '#cdb894' : '#a8916a', 0.5), 3.5); } };
const DRAW = (c, t) => {
  const n = 2, f = fr(t * n), cl2 = f < 0.3 ? ss(0.05, 0.3, f) : 1 - ss(0.42, 0.72, f), adv = 90 * ss(0.0, 0.34, f) * (1 - ss(0.5, 0.98, f)), SX = 760 + adv, SY = 520;
  // tepi bulu: barisan lock
  LK.forEach((o) => { const w = 5 * wave(t, 1, -o.x / 900 + o.p * 0.2); lock(c, o.x, o.y + w + (o.x < 1010 ? 22 * cl2 * (1010 - o.x) / 150 : 0), o.s, o.a + 0.12 * wave(t, 1, o.p), o.d, o.j > 4 ? 2 : o.j > 2 ? 1 : 0); });
  // gulungan terpotong: satu setiap kitaran, menggolek dan jatuh ke kiri
  N(2, (i) => { const k = (f - 0.3 + i) / 1.7; if (k < 0 || k > 1) return; const x = 990 - 560 * k, y = 590 + 10 * sin(k * 9) + 480 * k * k - 60 * sin(PI * k), R0 = 92; ga(c, 1 - ss(0.86, 1, k), () => at(c, x, y, -k * 3.2, 1, () => { N(13, (q) => { const e = q * 0.48, r = R0 * (1 - q * 0.05); lock(c, cos(e) * r + R0 * 0.2, sin(e) * r * 0.85, 38 - q * 1.2, q * 1.7, q % 2 ? 1 : -1, q % 3 === 2 ? 1 : 0); }); })); });
  N(16, (i) => { const k = fr(2 * t + i * 0.618), s = f; C(c, 1000 - 200 * k * fr(i * 0.377), 560 - 120 * k + 60 * sin(k * 6 + i), 3 + (i % 3) * 2, al('#ffffff', 0.7 * sin(PI * k))); });
  // gunting pegas: dua bilah berengsel pada gelung belakang
  const gap = lp(0.27, 0.0, cl2); const bl = (s) => at(c, SX - 560, SY, s * gap, 1, () => { M(c, [[30, s * 46], [150, s * 54], [300, s * 40], [360, s * 36]], null, '#4f5c62', 34, true); M(c, [[30, s * 46], [150, s * 54], [300, s * 40], [360, s * 36]], null, '#b9c6cb', 20, true); M(c, [[30, s * 42], [150, s * 49], [300, s * 35]], null, '#ffffff', 5, true); P(c, [[330, s * 66], [420, s * 70], [770, s * 12], [800, s * -2], [420, s * -16], [330, s * 10]], LG(c, 330, s * 70, 420, s * -16, '#8f9fa6', '#eef4f6', '#ffffff', '#7a8a92'), '#3f4c52', 3.5); P(c, [[420, s * -16], [800, s * -2], [770, s * 12], [430, s * 2]], al('#ffffff', 0.85)); N(5, (i) => L(c, 430 + i * 50, s * (58 - i * 8), 440 + i * 50, s * (40 - i * 6), al('#4f5c62', 0.35), 3)); });
  c.save(); c.translate(16, 26); ga(c, 0.18, () => { [-1, 1].forEach((s) => at(c, SX - 560, SY, s * gap, 1, () => P(c, [[30, s * 30], [330, s * 66], [420, s * 70], [800, s * -2], [420, s * -16], [30, s * 60]], '#2f3f2f'))); }); c.restore();
  bl(-1); const lr = 74 + 10 * (1 - cl2); c.beginPath(); c.ellipse(SX - 560, SY, lr, 76, 0, 0.5, TAU - 0.5); pt(c, null, '#4f5c62', 36); c.beginPath(); c.ellipse(SX - 560, SY, lr, 76, 0, 0.5, TAU - 0.5); pt(c, null, '#b9c6cb', 21); c.beginPath(); c.ellipse(SX - 562, SY - 3, lr, 76, 0, 2.6, 4.4); pt(c, null, '#ffffff', 6); bl(1);
  const sn = pulse(f, 0.3, 0.035); N(5, (i) => { const e = -0.9 + i * 0.45; L(c, SX + 250 + cos(e) * 30, SY + sin(e) * 30, SX + 250 + cos(e) * (50 + 50 * sn), SY + sin(e) * (50 + 50 * sn), al('#ffffff', sn), 6); });
};
export const G0524SpringShears = () => <Scene bg={BG} d={DRAW} />;
