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
const SK = (c) => { c.fillStyle = LG(c, 0, 0, 0, 900, '#3a3f7a', '#8a6a9f', '#f0a08a', '#ffd9a8'); c.fillRect(0, 0, W, H); glow(c, 1320, 760, 620, '#fff0c4', 0.8); C(c, 1320, 760, 92, '#fff6dc'); };
const BG = (c) => { SK(c); const r = mulberry32(3); N(60, () => C(c, r() * W, r() * 360, 0.8 + r() * 1.3, al('#fff', 0.5 * r()))); N(7, (i) => { const y = 430 + i * 42; R(c, r() * W - 300, y, 400 + r() * 500, 9 + r() * 10, al('#ffe3c4', 0.13), 9); }); };
const LAY = [['#b98aa4', 790, 0.5, 40, 1, 150], ['#7a5f92', 850, 0.8, 30, 2, 230], ['#3f3a6b', 915, 1.15, 24, 3, 330]];
const corn = (c, x, y, h, k, sw) => { P(c, [[x - h * 0.018, y], [x + h * 0.018, y], [x + sw + h * 0.008, y - h], [x + sw - h * 0.008, y - h]], k); N(7, (i) => { const u = 0.14 + i * 0.12, s = i % 2 ? 1 : -1, l = h * (0.42 - i * 0.02); leaf(c, x + sw * u, y - h * u, -PI / 2 + s * 0.75, l, h * 0.032, k, null, s * h * 0.17); }); N(5, (i) => L(c, x + sw, y - h * 0.97, x + sw + (i - 2) * h * 0.035, y - h * 1.13, k, h * 0.009)); leaf(c, x + sw * 0.5, y - h * 0.5, -PI / 2 + 0.35, h * 0.2, h * 0.035, k); };
const DRAW = (c, t) => {
  const row = ([k, y, s, n, v, h], j) => { const per = W + 360; c.fillStyle = k; c.fillRect(0, y - 8, W, 400); N(n, (i) => { const x = fr(i / n - t * v * 0.5 * (v === 1 ? 2 : v === 2 ? 1 : 2 / 1.5 * 1) / 1 + 0) * per - 180; const hh = h * (0.85 + 0.3 * fr(i * 0.618 + j)); corn(c, x, y, hh, k, hh * 0.05 * wave(t, 2, i * 0.17)); }); };
  row([...LAY[0].slice(0, 4), 1, 150], 0); row([...LAY[1].slice(0, 4), 2, 230], 1);
  // tanah larian
  c.fillStyle = '#1b1a3a'; c.fillRect(0, 918, W, 180); const spd = 1400; N(36, (i) => { const x = fr(i / 36 - t * 2) * (W + 200) - 100; N(3, (q) => leaf(c, x, 922, -PI / 2 + (q - 1) * 0.45, 20 + (i * 13) % 22, 4, '#1b1a3a')); });
  // robot: trot, pasangan pepenjuru
  const X = 720, G = 918, st = 6, bob = 5 * sin(TAU * st * 2 * t), BY = G - 236 + bob, DKK = '#12122c', RM = '#ffc79a';
  const leg = (hx, ph, far) => { const k = fr(st * t + ph), stance = k < 0.55, u = stance ? k / 0.55 : (k - 0.55) / 0.45, fx = hx + (stance ? lp(74, -74, u) : lp(-74, 74, ss(0, 1, u))), fy = G - (stance ? 0 : 62 * sin(PI * u)), L1 = 132, hy = BY + 34, dx = fx - hx, dy = fy - 8 - hy, D = min(hypot(dx, dy), 2 * L1 - 2), a = atan2(dy, dx), q = Math.acos(D / (2 * L1)), kx = hx + cos(a + q) * L1, ky = hy + sin(a + q) * L1, col = far ? '#2a2850' : DKK; L(c, hx, hy, kx, ky, col, 34); L(c, kx, ky, fx, fy - 8, col, 20); C(c, hx, hy, 32, col); C(c, kx, ky, 15, col); R(c, fx - 16, fy - 13, 32, 14, col, 7); if (!far) { L(c, hx + 12, hy + 2, kx + 12, ky - 2, al(RM, 0.75), 4); L(c, kx + 8, ky + 8, fx + 8, fy - 16, al(RM, 0.6), 3.5); C(c, hx, hy, 11, null, al(RM, 0.8), 4); } };
  leg(X + 170, 0.5, true); leg(X - 150, 0, true);
  P(c, [[X - 208, BY - 34], [X - 180, BY - 58], [X + 200, BY - 58], [X + 226, BY - 30], [X + 216, BY + 40], [X - 196, BY + 40]], DKK); L(c, X - 170, BY - 54, X + 196, BY - 54, RM, 5); L(c, X + 200, BY - 52, X + 224, BY - 30, RM, 5); R(c, X - 120, BY - 20, 180, 12, al(RM, 0.35), 6); N(5, (i) => C(c, X - 108 + i * 40, BY + 14, 5, al('#7ff0d0', 0.3 + 0.7 * max(0, wave(t, 4, i * 0.15)))));
  R(c, X - 40, BY - 108, 64, 52, DKK, 10); C(c, X - 8, BY - 114, 24, DKK); const sc = TAU * 2 * t; L(c, X - 30, BY - 128, X + 14, BY - 128, RM, 4);
  const hd = 0.09 * wave(t, 2); at(c, X + 226, BY - 12, hd, 1, () => { R(c, -14, -44, 96, 72, DKK, 18); L(c, 4, -42, 70, -42, RM, 5); C(c, 66, -8, 14, '#7ff0d0'); C(c, 66, -8, 6, '#fff'); P(c, [[72, -12], [760, -150], [760, 190], [72, -4]], LG(c, 72, 0, 760, 0, al('#7ff0d0', 0.5), al('#7ff0d0', 0))); N(4, (i) => { const k = fr(2 * t + i / 4), d = 90 + k * 560; L(c, d, -8 - d * 0.2, d, -8 + d * 0.28, al('#dffff4', 0.6 * (1 - k)), 4); }); });
  leg(X + 190, 0, false); leg(X - 170, 0.5, false); N(10, (i) => { const k = fr(st * t + i * 0.1), x = X - 200 - k * 200 + (i % 3) * 30; C(c, x, G - 14 - 40 * k * (1 - k) * 2, 5 + 12 * k, al('#ffc79a', 0.22 * (1 - k))); });
  // jagung depan
  N(9, (i) => { const x = fr(i / 9 - t * 3) * (W + 700) - 350; corn(c, x, H + 60, 420 + (i * 71) % 120, '#0d0d22', 18 * wave(t, 2, i * 0.3)); });
};
export const G0472PatrolRobotDog = () => <Scene bg={BG} d={DRAW} />;
