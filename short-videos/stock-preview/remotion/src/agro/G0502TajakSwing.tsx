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
const TE = '#1f6f74', RU = '#c9532c', SA = '#f2dcae', DK = '#1c2a30';
const BG = (c) => { c.fillStyle = SA; c.fillRect(0, 0, W, H); C(c, 430, 330, 170, RU); for (let i = 0; i < 9; i++) c.fillStyle = SA, c.fillRect(240, 330 + i * 20, 400, 4 + i * 1.3); P(c, [[0, 600], [260, 520], [520, 590], [820, 480], [1180, 590], [1500, 520], [W, 600], [W, 700], [0, 700]], '#8fb8a4'); N(9, (i) => { const x = 60 + i * 230; R(c, x, 430 + (i % 3) * 20, 9, 220, TE); N(8, (q) => { const a = -PI / 2 + (q - 3.5) * 0.55; leaf(c, x + 4, 434 + (i % 3) * 20, a, 92, 15, TE, null, (cos(a) > 0 ? 1 : -1) * 34); }); }); c.fillStyle = TE; c.fillRect(0, 650, W, 430); };
const FG = (c) => grain(c, 0.4);
const DRAW = (c, t) => {
  N(70, (i) => { const y = 668 + (i * 53) % 400, w = 30 + (y - 650) * 0.3, x = fr(i * 0.618 + 0.03 * wave(t, 1, i * 0.1)) * (W + 200) - 100; c.beginPath(); c.moveTo(x - w, y); c.quadraticCurveTo(x, y - 7, x + w, y); pt(c, null, al(i % 3 ? '#8fd0c4' : SA, 0.6), 4); });
  // ayunan: kitaran separuh gelung
  t = fr(t + 0.1); const n = 3, f = fr(t * n), a = 1.05 * cos(TAU * f), fw = f < 0.5, PX = 1180, PY = 60, LN2 = 760, GY = 800; // mata rendah pada a=0 (f=.25 ke kiri..)
  const hit = Math.exp(-(((f - 0.25) / 0.06) ** 2)), af = f > 0.25 ? f - 0.25 : f + 0.75;
  // rumput kercut: barisan maju, yang dipotong melayang
  const SP = 90, mv = (floor(t * n) + ss(0.5, 1, f)) * SP * 2; N(20, (i) => { const x = 1240 + i * SP / 2 * 1 + 0 * mv - (f > 0.5 ? ss(0.5, 1, f) : 0) * SP * 2 + (f > 0.25 ? 0 : 0); const ct = f > 0.25 && i < 4, h = 250 + ((i % 4) * 61) % 110; if (x < 1180 + (ct ? 400 : 0) && f > 0.5 && i < 4) return; if (i < 4 && ct) return; const sw = 12 * wave(t, 2, (i % 4) * 0.25) ; N(4, (q) => leaf(c, x + q * 9, GY + 20 + (i % 2) * 30, -PI / 2 + (q - 1.5) * 0.14 + sw * 0.004, h * (1 - q * 0.06), 11, q % 2 ? '#7fae4a' : '#4f8a4a', DK, 24)); C(c, x + 12, GY + 20 - h * 0.92 + (i % 2) * 30, 12, RU); }); N(4, (i) => { L(c, 1170 + i * 46, GY + 20, 1172 + i * 46, GY - 26, '#4f8a4a', 11); });
  if (f > 0.25) N(4, (i) => { const k = (f - 0.25) / 0.75, x = 1240 + i * 45 - (260 + i * 90) * k, y = GY - 60 - (360 + i * 30) * k * (1 - k) * 1.9 + 60 * k; ga(c, 1 - ss(0.85, 1, k), () => at(c, x, y, -k * (4 + i), 1, () => N(3, (q) => leaf(c, 0, 110, -PI / 2 + (q - 1) * 0.16, 240, 11, q % 2 ? '#7fae4a' : '#4f8a4a', DK, 24)))); });
  // percikan
  N(26, (i) => { const e = -PI * (0.15 + 0.7 * fr(i * 0.618)) - 0.3, v = 200 + (i * 47) % 260, k = af * 1.5; if (k > 1) return; const x = 1150 + cos(e) * v * k - 60 * k, y = GY + 30 + sin(e) * v * k + 430 * k * k; M(c, [[x, y - 17], [x + 10, y + 4], [x, y + 13], [x - 10, y + 4]], i % 2 ? SA : '#8fd0c4'); }); N(3, (i) => { const k = af * 1.3 - i * 0.1; if (k > 0 && k < 1) E(c, 1140, GY + 34, 340 * k, 46 * k, null, al(SA, 1 - k), 9 * (1 - k) + 1); });
  // lengkung gerak
  c.beginPath(); c.arc(PX, PY, LN2, PI / 2 + a * 1, PI / 2 + a + 0.5 * sin(TAU * f) * 1, sin(TAU * f) < 0); pt(c, null, al(SA, 0.55 * abs(sin(TAU * f))), 34);
  at(c, PX, PY, a, 1, () => { R(c, -15, -40, 30, 700, '#8a5a34', 12, DK, 7); R(c, -7, -30, 8, 680, '#c98a54', 4); R(c, -24, 40, 48, 110, RU, 14, DK, 7); N(4, (i) => L(c, -20, 62 + i * 22, 20, 62 + i * 22, DK, 5)); R(c, -22, 600, 44, 74, '#55646c', 8, DK, 7); M(c, [[-16, 650], [30, 660], [26, 712], [-60, 760], [-190, 772], [-276, 742], [-200, 724], [-80, 704], [-22, 690]], '#dfe6e4', DK, 8); M(c, [[10, 712], [-60, 744], [-190, 756], [-250, 742]], null, '#ffffff', 7, true); });
  N(8, (i) => { const y = 880 + (i % 2) * 90, x = (i * 260 + 90); N(5, (q) => leaf(c, x, y, -PI / 2 + (q - 2) * 0.34 + 0.04 * wave(t, 2, i * 0.2), 120 + (i % 2) * 40, 11, DK)); });
};
export const G0502TajakSwing = () => <Scene bg={BG} d={DRAW} fg={FG} />;
