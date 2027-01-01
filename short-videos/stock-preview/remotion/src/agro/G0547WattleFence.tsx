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
const INK = '#3f3326';
const BG = (c) => { c.fillStyle = LG(c, 0, 0, 0, 760, '#8fcdea', '#cfeaf2', '#f6f3dc'); c.fillRect(0, 0, W, H); M(c, [[-60, 640], [240, 560], [620, 610], [1000, 540], [1420, 600], [1980, 540], [1980, 900], [-60, 900]], '#b6d88f'); N(9, (i) => { const x = 60 + i * 232, y = 600 - (i % 3) * 22; M(c, [[x - 46, y], [x - 52, y - 46], [x - 16, y - 92], [x + 30, y - 84], [x + 54, y - 36], [x + 42, y]], ['#8fbf6a', '#7fb065', '#a0c97a'][i % 3], al(INK, 0.5), 3); }); P(c, [[-10, 820], [1930, 820], [1930, 1090], [-10, 1090]], '#8fbf5a'); };
const FG = (c) => grain(c, 0.25);
const flw = (c, x, y, h, k, sw, kind) => { const tx = x + sw; M(c, [[x, y], [x + sw * 0.35, y - h * 0.55], [tx, y - h]], null, INK, 9, true); M(c, [[x, y], [x + sw * 0.35, y - h * 0.55], [tx, y - h]], null, '#5f9a3f', 5, true); N(3, (i) => leaf(c, x + sw * 0.2 * i, y - h * (0.16 + i * 0.16), i % 2 ? -0.5 : PI + 0.5, 60, 15, '#6fae4a', INK)); if (kind) N(6, (i) => { const u = 0.44 + i * 0.112, yy = y - h * u, xx = x + sw * u * u, s = 25 - i * 3; N(5, (m) => at(c, xx, yy, m * TAU / 5 + i, 1, () => E(c, s * 0.55, 0, s * 0.6, s * 0.46, k, INK, 2.5))); C(c, xx, yy, s * 0.28, '#ffe08a', INK, 2); }); else { N(11, (m) => at(c, tx, y - h, m * TAU / 11, 1, () => E(c, 27, 0, 19, 8.5, k, INK, 2.5))); C(c, tx, y - h, 15, '#f2b93a', INK, 3); } };
const DRAW = (c, t) => {
  N(3, (i) => { const x = fr(i / 3 + 0.16) * 2000 + 60 * wave(t, 1, i * 0.3), y = 120 + i * 74; at(c, x - 60, y, 0, 0.9 + i * 0.1, () => { M(c, [[-90, 20], [-70, -18], [-20, -22], [10, -56], [64, -40], [84, -8], [120, 2], [112, 26]], '#ffffff', al(INK, 0.45), 3.5); }); });
  // bunga belakang
  [[150, 420, '#f27a9a', 1], [330, 350, '#ffffff', 0], [700, 440, '#b07ad0', 1], [900, 350, '#f2a03a', 0], [1180, 430, '#f2564a', 1], [1420, 360, '#8fb5f0', 0], [1660, 450, '#f7a8c4', 1], [1830, 350, '#ffffff', 0]].forEach(([x, h, k, d], i) => flw(c, x, 900, h, k, 16 * wave(t, 1, i * 0.17) + 6 * wave(t, 3, i * 0.3), d));
  // pancang: 9; rod 9 baris berselang; setiap baris masuk dari sisi, kemudian ditarik keluar
  const ST = N(10, (i) => 50 + i * 202), NR = 10, RY = (r) => 896 - r * 33, pr = (r) => { const q = fr(t + 0.3); return ss(0.02 + r * 0.05, 0.13 + r * 0.05, q) * (1 - ss(0.76 + (NR - 1 - r) * 0.012, 0.9 + (NR - 1 - r) * 0.01, q)); };
  const rodPts = (r, x0, x1) => { const n = max(2, floor(abs(x1 - x0) / 25)), yy = RY(r); return N(n + 1, (i) => { const x = lp(x0, x1, i / n), ph = (x - 50) / 202 * PI + (r % 2) * PI; return [x, yy - 5 * cos(ph) + 2 * sin(x * 0.02 + r), cos(ph)]; }); };
  const WC = ['#b07a42', '#8f5f34', '#c99656', '#7f6a3a', '#a86a3a']; const stake = (x, i) => { P(c, [[x - 15, 960], [x - 13, 548 - (i % 3) * 14], [x + 2, 532 - (i % 3) * 14], [x + 15, 550 - (i % 3) * 14], [x + 16, 960]], '#9a6a3c', INK, 5); L(c, x - 6, 570, x - 7, 940, al('#e0b27a', 0.8), 4); L(c, x + 6, 600, x + 7, 900, al(INK, 0.35), 3); };
  const rods = (front) => N(NR, (r) => { const k = pr(r); if (k < 0.01) return; const d = r % 2 ? 1 : -1, A = d < 0 ? -60 : W + 60, B = lp(A, d < 0 ? W + 60 : -60, k), p = rodPts(r, A, B); const tip = B, seg = (pp, w) => { M(c, pp, null, INK, w + 8, true); M(c, pp, null, WC[r % 5], w, true); M(c, pp.map(([x, y]) => [x, y - w * 0.22]), null, al('#f4d8a4', 0.55), w * 0.22, true); }; if (!front) seg(p, 17); else { // bahagian hadapan pancang sahaja
      let cur = []; p.forEach((q, i) => { if (q[2] > 0.1) cur.push(q); if ((q[2] <= 0.1 || i === p.length - 1) && cur.length) { if (cur.length > 1) seg(cur, 17); cur = []; } }); }
    // tunas daun
    if (front) N(7, (i) => { const x = 150 + i * 275 + r * 37 % 90, s = ss(0, 90, d < 0 ? B - x - 60 : x - B - 60) * win(fr(t + 0.3), 0.3 + r * 0.035, 0.5 + r * 0.035, 0.7, 0.78); if (s > 0.02 && (i + r) % 3 === 0) { const y = RY(r) - 6; [-0.9, -2.1].forEach((a, m) => leaf(c, x, y, a + 0.08 * wave(t, 2, i * 0.2), 40 * s, 10 * s, m ? '#a4d65a' : '#7fbf45', INK)); } }); });
  rods(false); ST.forEach(stake); rods(true);
  // rumput + bunga kecil depan
  N(64, (i) => { const x = i * 31 - 6, b = 8 * wave(t, 2, -i * 0.04), l = 46 + (i * 29) % 44; M(c, [[x - 7, 1000], [x + b * 0.5, 1000 - l * 0.55], [x + b, 1000 - l], [x + 7 + b * 0.4, 1000 - l * 0.5], [x + 8, 1000]], i % 2 ? '#6fae45' : '#8fc95a', INK, 2.5); }); P(c, [[-10, 992], [1930, 992], [1930, 1090], [-10, 1090]], '#7fb54f'); N(28, (i) => { const x = (i * 71) % W, y = 1010 + (i * 37) % 56; N(5, (m) => at(c, x, y, m * TAU / 5, 1, () => E(c, 8, 0, 6, 4.5, i % 3 ? '#fff' : '#ffd0e0', al(INK, 0.6), 1.5))); C(c, x, y, 4, '#f2b93a'); });
  // lebah
  N(3, (i) => { const a = TAU * (t * (1 + 0) + i / 3), x = 960 + cos(a) * (620 - i * 90) + 40 * sin(3 * a), y = 420 + sin(2 * a + i) * 70, d = -sin(a) > 0 ? 1 : -1; at(c, x, y, 0, [d * 1.0, 1], () => { const f = wave(t, 60, i * 0.3); E(c, -2, -16, 9, 15 + 4 * f, al('#fff', 0.85), INK, 2, 0.4); E(c, 0, 0, 20, 13, '#f7c23a', INK, 3); R(c, -8, -12, 6, 24, INK); R(c, 3, -12, 6, 24, INK); C(c, 15, -3, 2.5, INK); }); });
};
export const G0547WattleFence = () => <Scene bg={BG} d={DRAW} fg={FG} />;
