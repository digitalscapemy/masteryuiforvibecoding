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
const I = iso(830, 400, 60), pq = (c, a, k, w) => { const p = a.map((q) => I(...q)); P(c, p, null, sh(k, -0.3), w, true); P(c, p.map(([x, y]) => [x - w * 0.08, y - w * 0.16]), null, k, w * 0.66, true); P(c, p.map(([x, y]) => [x - w * 0.12, y - w * 0.27]), null, sh(k, 0.6), w * 0.15, true); };
const BG = (c) => { c.fillStyle = LG(c, 0, 0, W, H, '#fdeee6', '#f6d5cb'); c.fillRect(0, 0, W, H); P(c, [I(-5.6, -3.2), I(9.4, -3.2), I(9.4, 6.4), I(-5.6, 6.4)], '#fff8f2', '#eab9aa', 4); for (let i = -5; i < 9; i++) L(c, ...I(i, -3.2), ...I(i, 6.4), '#f6e0d6', 2); for (let j = -3; j < 6; j++) L(c, ...I(-5.6, j), ...I(9.4, j), '#f6e0d6', 2); };
const DRAW = (c, t) => {
  const NB = 5, ys = [-1.3, 2.7], pw = (r) => { const q = fr(t * 2 + r * 0.5); return win(q, 0.03, 0.1, 0.5, 0.58); };
  ys.forEach((yy, r) => {
    const sh2 = (x) => { const [a, b] = I(x + 0.9, yy + 1.1, 0); E(c, a, b, 84, 34, al('#b5705f', 0.22)); }; N(NB, (i) => sh2(-4.6 + i * 2.35));
    // pelantar
    box(c, I, -5.1, yy - 0.15, 0, 11.9, 1.9, 0.42, '#e9ecef', '#b9c2c9');
    N(NB, (i) => { const x = -4.6 + i * 2.35, z = 0.42; // baldi
      box(c, I, x, yy, z, 1.45, 1.45, 1.35, '#ffffff', '#b9c2c9'); P(c, [I(x + 0.13, yy + 0.13, z + 1.35), I(x + 1.32, yy + 0.13, z + 1.35), I(x + 1.32, yy + 1.32, z + 1.35), I(x + 0.13, yy + 1.32, z + 1.35)], '#c9793f'); N(16, (m) => { const [a, b] = I(x + 0.24 + fr(m * 0.618) * 0.96, yy + 0.24 + fr(m * 0.377) * 0.96, z + 1.37); C(c, a, b, 7, m % 2 ? '#d98a50' : '#a85a2c'); });
      const [bx, by] = I(x + 0.72, yy + 0.72, z + 1.35), ht = 265, sw = (u) => 9 * u * wave(t, 1, i * 0.17 + r * 0.4) + 12 * sin(u * 6 + i), st = N(14, (m) => [bx + sw(m / 13), by - ht * m / 13]); L(c, bx + 3, by, bx + 3, by - ht - 30, '#c9b8a8', 4); M(c, st, null, '#3f8a3f', 8, true); const g = (m) => st[m];
      N(10, (m) => { const [a, b] = g(2 + m), d = m % 2 ? 1 : -1, an = (d > 0 ? -0.32 : PI + 0.32) + 0.07 * wave(t, 2, m * 0.13 + i * 0.2), l = 74 - m * 3; at(c, a, b, an, 1, () => { L(c, 0, 0, l, 0, '#3f8a3f', 3.5); N(3, (q) => [-1, 1].forEach((s) => leaf(c, l * (0.3 + q * 0.24), 0, s * 0.85, 27, 8.5, ['#58ad4e', '#6cc05c', '#479a45'][(m + q) % 3]))); leaf(c, l * 0.9, 0, 0, 30, 9.5, '#7acb66'); }); });
      N(3, (m) => { const [a, b] = g(4 + m * 3), d = m % 2 ? -1 : 1, k = ['#e5352b', '#f2683a', '#a8c94a'][m]; M(c, [[a, b], [a + d * 26, b + 6], [a + d * 30, b + 42]], null, '#3f8a3f', 3.5, true); N(4, (q) => { const px = a + d * 30 + (q % 2 ? 10 : -10), py = b + 20 + q * 14; ball(c, px, py, 12.5 - m * 1.3, q === 3 && m < 2 ? '#f2a03a' : k, 0.5); }); });
      // titisan
      const p = pw(r), [dx, dy] = I(x + 0.25, yy + 0.95, z + 2.0), [ex, ey] = I(x + 0.25, yy + 0.95, z + 1.4); N(4, (m) => { const k = fr(12 * t + m / 4 + i * 0.3); ga(c, p * (1 - ss(0.85, 1, k)), () => E(c, dx, lp(dy, ey, k * k), 3.6, 6.5, '#2f9fe0')); }); E(c, ex, ey, 13, 6, al('#2f9fe0', 0.45 * p)); pq(c, [[x + 0.25, yy + 1.9, z + 2.1], [x + 0.25, yy + 0.95, z + 2.1], [x + 0.25, yy + 0.95, z + 1.98]], '#3a4a5a', 7);
      // salur keluar
      pq(c, [[x + 0.7, yy + 1.45, z + 0.35], [x + 0.7, yy + 1.95, z + 0.35], [x + 0.7, yy + 1.95, 0.4]], '#dfe5e9', 15);
    });
    // paip suapan dan paip saliran
    pq(c, [[-5.4, yy + 1.95, 0.25], [7.2, yy + 1.95, 0.25], [7.2, 1.1 + r * 0.8, 0.25]], '#dfe5e9', 25); pq(c, [[7.5, 1.1 + r * 0.8, 2.52], [7.5, yy + 1.9, 2.52], [-4.6, yy + 1.9, 2.52]], '#3a4a5a', 12);
    const pa = (pts, n, v, k, a, ph = 0) => { const ls = []; let T = 0; for (let i = 1; i < pts.length; i++) { const d = hypot(...pts[i].map((q, m) => q - pts[i - 1][m])); ls.push(d); T += d; } N(n, (i) => { let d = fr(v * t + i / n + ph) * T, j = 0; const q = fr(v * t + i / n + ph); while (j < ls.length - 1 && d > ls[j]) d -= ls[j++]; const u = d / ls[j], [x, y] = I(...pts[j].map((z, m) => lp(z, pts[j + 1][m], u))); ga(c, a * sin(PI * q) * 1.4, () => E(c, x, y - 2, 9, 5.5, k)); }); };
    pa([[-5.4, yy + 1.95, 0.25], [7.2, yy + 1.95, 0.25], [7.2, 1.1 + r * 0.8, 0.25]], 22, 2, '#4fc3f2', 0.9); pa([[7.5, 1.1 + r * 0.8, 2.52], [7.5, yy + 1.9, 2.52], [-4.6, yy + 1.9, 2.52]], 24, 3, '#9fe6ff', 0.95 * pw(r));
  });
  // tangki
  box(c, I, 7.0, 0.5, 0, 2.1, 2.1, 1.9, '#3f6f8f', '#24465c'); P(c, [I(7.15, 0.65, 1.9), I(8.95, 0.65, 1.9), I(8.95, 2.45, 1.9), I(7.15, 2.45, 1.9)], '#1f8fd0'); N(3, (i) => { const k = fr(2 * t + i / 3), [x, y] = I(8.05, 1.55, 1.9); clip(c, (q) => { [I(7.15, 0.65, 1.9), I(8.95, 0.65, 1.9), I(8.95, 2.45, 1.9), I(7.15, 2.45, 1.9)].forEach((p, m) => (m ? q.lineTo(...p) : q.moveTo(...p))); }, () => E(c, x, y, 90 * k, 46 * k, null, al('#c9f0ff', 0.9 * (1 - k)), 4)); }); box(c, I, 8.2, 2.6, 0, 0.9, 0.8, 0.9, '#e5533f', '#a8321f'); { const [x, y] = I(8.65, 3.4, 0.5); C(c, x, y, 7, '#ffe08a'); }
};
export const G0554DutchBucketDrip = () => <Scene bg={BG} d={DRAW} />;
