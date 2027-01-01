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
const GN = '#0f5a4a', CO = '#ff8266';
const BG = (c) => { c.fillStyle = LG(c, 0, 0, 0, 700, '#ffb39a', '#ffd9bf', '#fdf0da'); c.fillRect(0, 0, W, H); C(c, 1290, 250, 120, '#fff4df'); const r = mulberry32(7);
  const ridge = (y, a, f, k, n, hh) => { const q = (x) => y + a * sin(x * f + y) + a * 0.5 * sin(x * f * 2.7 + 1); P(c, [[-10, H], ...N(98, (i) => [i * 20 - 10, q(i * 20)]), [W + 10, H]], k); N(n, () => { const x = r() * W; const yy = q(x); E(c, x, yy + 6, 14 + r() * hh, 10 + r() * hh * 0.8, k); }); }; ridge(430, 50, 0.004, '#f3b49d', 90, 20); ridge(510, 40, 0.006, '#c99c86', 90, 26); ridge(590, 30, 0.005, '#7f9684', 90, 34);
  P(c, [[820, 590], [1130, 590], [1420, H], [420, H]], '#a9d8c6'); R(c, 905, 430, 90, 170, '#fff8ea', 20); };
const FG = (c) => { const r = mulberry32(17); const bank = (s) => { const X = (x) => (s < 0 ? x : W - x); P(c, [[X(-10), 470], [X(210), 500], [X(330), 560], [X(370), 700], [X(470), 860], [X(430), H + 10], [X(-10), H + 10]], GN); N(150, () => { const x = r() * 400, y = 500 + r() * 560; if (x > 330 + (y - 560) * 0.3) return; leaf(c, X(x), y, (s < 0 ? 0 : PI) + (r() - 0.5) * 2.4 - 0.5 * (s < 0 ? 1 : -1), 60 + r() * 90, 13 + r() * 12, ['#1a7560', '#2f8f6f', '#0b4438', '#53a67e'][floor(r() * 4)], al('#a9e0b8', 0.3)); }); N(3, (j) => { const x = X(60 + j * 95), y = 510 + j * 16; L(c, x, y, x + s * 10, y - 250 + j * 40, '#0b4438', 20); N(11, (i) => { const a = -PI / 2 + (i - 5) * 0.5; leaf(c, x + s * 10, y - 250 + j * 40, a, 170, 22, i % 2 ? GN : '#1a7560', null, (cos(a) > 0 ? 1 : -1) * 50); }); }); }; bank(-1); bank(1); c.fillStyle = al(CO, 0.07); c.fillRect(0, 0, W, H); grain(c, 0.55); };
const DRAW = (c, t) => {
  N(18, (i) => { const k = fr(i / 18 + 2 * t); L(c, 915 + ((i * 29) % 70), 430 + k * 150, 915 + ((i * 29) % 70), 440 + k * 170, al('#8fd0bd', 0.7), 5); }); // air terjun
  N(34, (i) => { const k = fr(i * 0.618 + t), z = k * k, y = 600 + z * 480, hw = lp(155, 500, z), u = ((i * 0.377) % 1) * 2 - 1, x = lp(975, 920, z) + u * hw * 0.85; E(c, x, y, 16 + 90 * z, 2 + 8 * z, al(i % 3 ? '#e6fff2' : '#4fa98f', 0.6 * sin(PI * k))); });
  N(5, (i) => { const x = fr(i / 5 + t) * 2500 - 300; E(c, x, 575 + i * 13, 300, 26, al('#fff4e4', 0.4)); });
  // jambatan: lengkung rantaian dengan gelombang
  const n = 46, X0 = 250, X1 = 1670, Y = (u) => 545 + 4 * 165 * u * (1 - u) + sin(PI * u) * (16 * sin(TAU * (u * 2 - 2 * t)) + 7 * sin(TAU * (u * 3 + t))), wy = (u) => sin(PI * u) * 10 * sin(TAU * (u * 2 - 2 * t + 0.2));
  const pt0 = N(n + 1, (i) => { const u = i / n; return [lp(X0, X1, u), Y(u)]; }), rail = N(n + 1, (i) => { const u = i / n; return [lp(X0, X1, u) + 6, Y(u) - 105 - 60 * pow(abs(u - 0.5) * 2, 2.5) + wy(u)]; });
  M(c, rail.map(([x, y]) => [x, y - 24]), null, '#8a6a3a', 8, true); pt0.forEach(([x, y], i) => { if (i % 2 === 0) L(c, x, y - 22, rail[i][0], rail[i][1] - 24, '#9a7844', 4); });
  for (let i = 0; i < n; i++) { const [x, y] = pt0[i], [x2, y2] = pt0[i + 1]; P(c, [[x + 1, y - 18], [x2 - 2, y2 - 18], [x2 - 2, y2 + 22], [x + 1, y + 22]], i % 3 === 0 ? '#e2b866' : i % 3 === 1 ? '#d1a150' : '#f0cd86', '#6d4f22', 2.5); } M(c, pt0.map(([x, y]) => [x, y + 27]), null, '#6d4f22', 13, true); M(c, rail, null, '#e2b866', 13, true); M(c, rail.map(([x, y]) => [x, y + 6]), null, '#8a5f28', 4, true); pt0.forEach(([x, y], i) => { if (i % 2 === 0) L(c, x, y + 20, rail[i][0], rail[i][1], '#5d421b', 5); });
  N(6, (i) => { const k = fr(t + i * 0.17), x = -100 + k * 2100, y = 190 + i * 32 + 26 * wave(t, 2, i * 0.2), f = wave(t, 10, i * 0.3) * 16; P(c, [[x - 26, y - f], [x, y], [x + 26, y - f]], null, GN, 6, true); });
};
export const G0428BambooBridgeSway = () => <Scene bg={BG} d={DRAW} fg={FG} />;
