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
const CH = '#26252b', LM = '#b9e04a', CO = '#f0705a', CR = '#f6ead6';
const BG = (c) => { c.fillStyle = CR; c.fillRect(0, 0, W, H); c.fillStyle = LG(c, 0, 0, 0, 640, CO, '#f59a80', CR); c.fillRect(0, 0, W, 660); c.fillStyle = al('#d9523f', 0.5); for (let j = 0; j < 40; j++) for (let i = 0; i < 76; i++) { const x = i * 26 + (j % 2) * 13, y = j * 13; C(c, x, y, max(0, 6.5 * (1 - y / 480)), al('#d9523f', 0.5)); } C(c, 380, 330, 130, CR); P(c, [[0, 620], [300, 500], [640, 600], [1040, 470], [1500, 590], [W, 500], [W, 900], [0, 900]], '#8a6a70'); P(c, [[0, 720], [420, 640], [900, 730], [1380, 620], [W, 700], [W, H], [0, H]], '#55474f'); const r = mulberry32(7); const snag = (x, y, s, k) => { P(c, [[x - 9 * s, y], [x + 9 * s, y], [x + 3 * s, y - 270 * s], [x - 3 * s, y - 280 * s]], k); N(7, (i) => { const u = 0.3 + i * 0.09, d = i % 2 ? 1 : -1, l = (90 - i * 8) * s; L(c, x, y - 275 * s * u, x + d * l, y - 275 * s * u - l * 0.45, k, 5 * s); L(c, x + d * l * 0.6, y - 275 * s * u - l * 0.27, x + d * l * 0.8, y - 275 * s * u - l * 0.05, k, 3 * s); }); }; N(17, (i) => snag(40 + i * 120 + r() * 50, 735 - 40 * sin(i), 0.55 + r() * 0.3, '#6d5a62')); N(8, (i) => snag(60 + i * 260 + r() * 90, 850 + r() * 20, 1 + r() * 0.35, '#3a343b')); };
const FG = (c) => grain(c, 0.4);
const gy = (x) => 850 + 22 * sin(x / 210) + 9 * sin(x / 71);
const DRAW = (c, t) => {
  P(c, [[-10, H], ...N(98, (i) => [i * 20 - 10, gy(i * 20 - 10)]), [W + 10, H]], CH); const r = mulberry32(3); N(220, () => { const x = r() * W, y = gy(x) + 20 + r() * 230; L(c, x, y, x + 12 + r() * 40, y, al(r() > 0.3 ? '#4a474f' : CO, 0.7), 3.5); });
  const DX = (u) => lp(-260, W + 260, u), DY = (u) => 300 + 26 * sin(TAU * u * 2); 
  // pod: dilepaskan semasa dron melalui; pucuk tumbuh, kemudian layu sebelum kitaran berikut
  N(15, (i) => { const x = 90 + i * 124 + 24 * sin(i * 3), u0 = (x + 260) / (W + 520), age = fr(t - u0), y0 = DY(u0) + 60, yG = gy(x), T1 = 0.07; if (age < T1) { const k = age / T1, y = lp(y0, yG, k * k); at(c, x + 20 * k, y, PI / 2, 1, () => { M(c, [[28, 0], [8, -13], [-20, -11], [-20, 11], [8, 13]], LM, CH, 4); [-1, 1].forEach((s) => P(c, [[-18, s * 8], [-38, s * 18], [-30, s * 2]], CR, CH, 3)); }); L(c, x + 20 * k, y - 50, x + 20 * k, y - 50 - 120 * k, al(CR, 0.8), 5); return; } const g = ss(T1 + 0.03, 0.3, age) * (1 - ss(0.86, 0.985, age)), hit = pow(1 - cl((age - T1) / 0.06), 2); if (age < T1 + 0.06) N(9, (q) => { const a = -PI * (q + 0.5) / 9, d = 110 * (1 - hit); L(c, x + 20 + cos(a) * d * 0.6, yG + sin(a) * d * 0.6, x + 20 + cos(a) * d, yG + sin(a) * d, LM, 7 * hit + 1); });
    if (g < 0.01) return; const h = (120 + (i * 47) % 110) * g, sw = 7 * wave(t, 2, i * 0.13), X = x + 20; M(c, [[X, yG + 4], [X + sw * 0.3, yG - h * 0.5], [X + sw, yG - h]], null, LM, 11 * (0.4 + 0.6 * g), true); N(3, (q) => { const u = 0.35 + q * 0.3; [-1, 1].forEach((s) => leaf(c, X + sw * u, yG - h * u, -PI / 2 + s * (1.05 - q * 0.15), 78 * g * (1 - q * 0.18), 21 * g, s > 0 ? LM : '#8fc43a', CH)); }); leaf(c, X + sw, yG - h, -PI / 2, 48 * g, 14 * g, LM, CH); E(c, X, yG + 6, 30 * g + 8, 7, '#6d5a50'); });
  // dron
  const u = t, x = DX(u), y = DY(u); at(c, x, y, 0.1 + 0.03 * wave(t, 3), 1.15, () => { [-150, -62, 62, 150].forEach((d, i) => { const w = 54 * (0.3 + 0.7 * abs(cos(TAU * (t * 36 + i * 0.21)))); R(c, d - 6, -44, 12, 34, CH, 4); R(c, d - w, -52, w * 2, 9, CH, 5); }); R(c, -165, -22, 330, 17, CH, 8); M(c, [[-66, -26], [66, -26], [84, 4], [54, 34], [-54, 34], [-84, 4]], CR, CH, 8); R(c, -46, -10, 92, 15, CO, 7); C(c, 60, 12, 9, CH); R(c, -34, 32, 68, 34, LM, 6, CH, 7); N(3, (i) => L(c, -16 + i * 16, 38, -16 + i * 16, 60, CH, 4)); });
};
export const G0495SeedPodDrone = () => <Scene bg={BG} d={DRAW} fg={FG} />;
