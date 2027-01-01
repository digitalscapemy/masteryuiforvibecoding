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
const TQ = '#1f8a8a', RD = '#c8372d', OC = '#e5a62e', CR = '#fbf1dc', DK = '#3a2018', SA = '#e9d3a8';
const ros = (c, x, y, r, a, k) => at(c, x, y, a, 1, () => { N(8, (i) => at(c, 0, 0, i * PI / 4, 1, () => M(c, [[0, 0], [r * 0.45, -r * 0.24], [r, 0], [r * 0.45, r * 0.24]], i % 2 ? k : CR, DK, 2))); C(c, 0, 0, r * 0.26, OC, DK, 2.5); });
const tul = (c, x, y, a, s, k) => at(c, x, y, a, s, () => { M(c, [[0, 0], [-16, -16], [-18, -42], [-6, -30], [0, -50], [6, -30], [18, -42], [16, -16]], k, DK, 2.5); [-1, 1].forEach((q) => M(c, [[0, 4], [q * 20, 2], [q * 36, -14], [q * 16, 14]], '#4f8a4a', DK, 2)); });
const BG = (c) => { c.fillStyle = SA; c.fillRect(0, 0, W, H); for (let j = 0; j < 7; j++) for (let i = 0; i < 13; i++) { const x = i * 160 + (j % 2) * 80, y = j * 180; at(c, x, y, 0, 1, () => { N(4, (q) => at(c, 0, 0, q * PI / 2, 1, () => M(c, [[0, 0], [20, -8], [38, 0], [20, 8]], '#dfc592'))); }); } R(c, 26, 26, W - 52, H - 52, null, 18, TQ, 9); R(c, 42, 42, W - 84, H - 84, null, 12, RD, 4); [[0, 0], [1, 0], [0, 1], [1, 1]].forEach(([a, b]) => { const x = a ? W - 100 : 100, y = b ? H - 100 : 100; ros(c, x, y, 50, 0, RD); tul(c, x + (a ? -74 : 74), y, a ? -PI / 2 : PI / 2, 1, TQ); tul(c, x, y + (b ? -74 : 74), b ? 0 : PI, 1, TQ); }); };
const FG = (c) => grain(c, 0.3);
const DRAW = (c, t) => {
  const X = 960, Y = 520, o = (i, n = 1) => { const q = fr(t + 0.3 - i * 0.02); return ss(0.0, 0.2, q) * (1 - ss(0.56, 0.8, q)); }; // 1 = berkumpul
  const ring = win(fr(t + 0.3), 0.2, 0.26, 0.5, 0.58), sw = (k, p) => ring * 0.3 * sin(TAU * k * t + p);
  // tali kulit belakang
  const q0 = o(0); [-1, 1].forEach((s) => { const e = (1 - q0) * 330 * s; at(c, e, (1 - q0) * -40, s * (1 - q0) * 0.25, 1, () => {}); M(c, [[X + s * 196 + e, Y - 90], [X + s * 330 + e, Y - 40], [X + s * 480 + e, Y - 70 + 10 * wave(t, 2, s * 0.2)], [X + s * 640 + e, Y - 30]], null, DK, 46, true); M(c, [[X + s * 196 + e, Y - 90], [X + s * 330 + e, Y - 40], [X + s * 480 + e, Y - 70 + 10 * wave(t, 2, s * 0.2)], [X + s * 640 + e, Y - 30]], null, '#8a4a2a', 36, true); N(8, (i) => { const u = i / 7, x = X + s * lp(240, 610, u) + e, y = Y - 72 + 24 * sin(u * 5) + 6 * wave(t, 2, s * 0.2) * u; C(c, x, y + 8, 9, OC, DK, 2.5); }); C(c, X + s * 660 + e, Y - 28, 34, null, DK, 20); C(c, X + s * 660 + e, Y - 28, 34, null, OC, 11); });
  // dua bilah kolar
  [-1, 1].forEach((s) => { const q = o(1), e = (1 - q) * 250 * s; at(c, X + e, Y - (1 - q) * 30, s * (1 - q) * 0.35, [s, 1], () => {
    M(c, [[16, -330], [56, -400], [96, -378], [92, -318], [170, -210], [226, -30], [214, 150], [140, 290], [22, 352], [14, 276], [96, 226], [146, 110], [146, -40], [104, -170], [40, -262]], LG(c, 0, -400, 240, 300, '#2fa3a0', TQ, '#14605f'), DK, 9); M(c, [[30, -300], [72, -290], [140, -192], [186, -30], [178, 130], [116, 246], [36, 312]], null, CR, 4, true); C(c, 70, -378, 24, OC, DK, 5); ros(c, 116, -226, 40, 0, RD); ros(c, 180, 52, 44, 0.3, RD); tul(c, 156, -84, -0.25, 1.05, RD); tul(c, 170, -66, PI - 0.25, 0.8, OC); tul(c, 150, 196, PI + 0.55, 0.95, RD); tul(c, 92, 284, PI + 1, 0.75, OC); N(6, (i) => C(c, [60, 84, 196, 200, 168, 60][i], [-330, -290, -130, 130, 180, 322][i], 6, CR, DK, 1.5)); }); });
  // alas lembut dalam
  { const q = o(2), s = lp(0.3, 1, q); ga(c, ss(0.0, 0.25, q), () => at(c, X, Y + 6, 0, s, () => { M(c, [[0, -262], [84, -172], [122, -40], [122, 100], [76, 206], [0, 250], [-76, 206], [-122, 100], [-122, -40], [-84, -172]], null, DK, 46); M(c, [[0, -262], [84, -172], [122, -40], [122, 100], [76, 206], [0, 250], [-76, 206], [-122, 100], [-122, -40], [-84, -172]], null, RD, 35); N(36, (i) => { const a = i * TAU / 36, r = 1 / sqrt(pow(cos(a) / 122, 2) + pow(sin(a) / 256, 2)); at(c, cos(a) * r, sin(a) * r - 2, a, 1, () => L(c, -12, -5, 12, 5, CR, 4)); }); })); }
  // gandar loceng atas
  { const q = o(3), y = Y - 410 - (1 - q) * 330; M(c, [[X - 190, y + 26], [X - 90, y - 24], [X, y - 40], [X + 90, y - 24], [X + 190, y + 26]], null, DK, 40, true); M(c, [[X - 190, y + 26], [X - 90, y - 24], [X, y - 40], [X + 90, y - 24], [X + 190, y + 26]], null, RD, 29, true); N(9, (i) => { const u = (i - 4) / 4; C(c, X + u * 176, y - 40 + 64 * u * u, 6, CR, DK, 1.5); }); ros(c, X, y - 44, 42, TAU * t / 1, TQ); }
  // loceng dalam kolar
  const bell = (x, y, s, a) => at(c, x, y, a, s, () => { C(c, 0, 0, 10, null, DK, 7); C(c, 0, 74, 13, DK); at(c, 0, 20, -a * 1.5, 1, () => C(c, 0, 62, 12, '#8a4a1a', DK, 3)); M(c, [[-16, 12], [16, 12], [30, 34], [36, 60], [48, 76], [0, 82], [-48, 76], [-36, 60], [-30, 34]], LG(c, -44, 0, 44, 0, '#fbe08a', OC, '#a8681a'), DK, 5); M(c, [[-34, 58], [0, 65], [34, 58]], null, DK, 3, true); E(c, -14, 38, 5, 15, al('#fff', 0.8), null, 0, 0.2); });
  N(3, (i) => { const q = o(4 + i), x = X + (i - 1) * 66, y = Y - 120 + abs(i - 1) * 18 + (1 - q) * 640; L(c, x, y - 66 * q, x, y, DK, 7); bell(x, y, i === 1 ? 1.25 : 0.95, sw(6 + (i % 2) * 2, i * 1.7)); if (ring > 0.2) N(3, (m) => { const r = 78 + m * 16; [-1, 1].forEach((s) => { c.beginPath(); c.arc(x, y + 50, r, s > 0 ? -0.22 : PI - 0.22, s > 0 ? 0.22 : PI + 0.22); pt(c, null, al(RD, i === 1 && m < 2 ? ring * (0.5 + 0.5 * sin(TAU * 6 * t - m)) : 0), 5); }); }); });
  // jumbai bawah
  N(5, (i) => { const q = o(6 + i * 0.6), x = X + (i - 2) * 92, y = Y + 312 - abs(i - 2) * 44 + (1 - q) * 420, a = 0.1 * wave(t, 2, i * 0.14) + sw(4, i); at(c, x, y, a, 1, () => { L(c, 0, -20, 0, 26, DK, 6); ball(c, 0, 32, 17, i % 2 ? TQ : RD, 0.35); N(9, (m) => L(c, (m - 4) * 2.4, 46, (m - 4) * 5.2, 112 + 5 * sin(m * 2), m % 2 ? OC : i % 2 ? TQ : RD, 6)); R(c, -14, 46, 28, 11, OC, 4, DK, 2.5); }); });
};
export const G0541HorseCollarHarness = () => <Scene bg={BG} d={DRAW} fg={FG} />;
