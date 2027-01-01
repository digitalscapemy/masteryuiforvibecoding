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
const WN = '#7a1a34', OK2 = '#c9854a', CR = '#f5e7cc', BK = '#24141a';
const BG = (c) => { c.fillStyle = CR; c.fillRect(0, 0, W, H); c.fillStyle = '#3a1a24'; c.fillRect(0, 0, W, 880); for (let j = 0; j < 9; j++) for (let i = 0; i < 12; i++) { const x = i * 180 + (j % 2) * 90 - 90, y = j * 98; R(c, x + 5, y + 5, 170, 88, ['#4f2430', '#5a2a36', '#47202b'][(i * 2 + j) % 3], 14); L(c, x + 20, y + 18, x + 90 + (i * 23) % 50, y + 18, al('#8a4a58', 0.5), 4); } c.beginPath(); c.moveTo(-20, 880); c.lineTo(-20, 430); c.arc(330, 430, 300, PI, 0); c.lineTo(630, 880); c.closePath(); pt(c, '#1c0e14', '#8a4a58', 16); [[190, 700], [470, 700], [330, 480]].forEach(([x, y]) => { C(c, x, y, 128, OK2, BK, 10); C(c, x, y, 108, null, BK, 5); for (let q = -3; q < 4; q++) L(c, x + q * 31, y - sqrt(max(0, 106 * 106 - q * q * 961)), x + q * 31, y + sqrt(max(0, 106 * 106 - q * q * 961)), BK, 4); C(c, x, y + 62, 11, BK); R(c, x - 54, y - 12, 108, 24, '#a8623a', 6, BK, 5); }); c.fillStyle = '#a8703f'; c.fillRect(0, 880, W, 200); N(9, (i) => { L(c, 960 + (i - 4) * 130, 880, 960 + (i - 4) * 420, H, BK, 5); }); L(c, 0, 880, W, 880, BK, 10); glow(c, 1700, 190, 330, '#ffb84a', 0.4); R(c, 1672, 130, 56, 86, '#f6c45a', 8, BK, 8); P(c, [[1658, 132], [1742, 132], [1700, 92]], BK); L(c, 1700, 0, 1700, 96, BK, 7); };
const FG = (c) => grain(c, 0.35);
const DRAW = (c, t) => {
  const X = 1150, e = 0.5 - 0.5 * cos(TAU * t), pz = 120 * e, sq = 1 + 0.02 * sin(TAU * 8 * t) * e; glow(c, 1700, 172, 140, '#ffd98a', 0.4 + 0.1 * wave(t, 5));
  // skru pusat
  R(c, X - 21, 130, 42, 640, '#8f9aa0', 4, BK, 8); N(24, (i) => L(c, X - 20, 146 + i * 20, X + 20, 158 + i * 20, BK, 5));
  // bakul: bahagian belakang gelap + anggur
  R(c, X - 262, 450, 524, 380, '#4f1626', 0); N(70, (i) => { const x = X - 240 + fr(i * 0.618) * 480, y = 420 + pz + 40 + fr(i * 0.377) * (380 - pz - 40); C(c, x, y, 24, ['#8f2444', '#6a1630', '#a8385a'][i % 3], BK, 4); C(c, x - 7, y - 8, 6, '#d98aa0'); });
  // omboh dan kayu
  const py = 380 + pz; R(c, X - 246, py, 492, 42, '#a8623a', 6, BK, 8); L(c, X - 232, py + 12, X + 232, py + 12, '#d99a62', 5); [[-190, -52], [60, -52], [-130, -98], [40, -98]].forEach(([d, y], i) => R(c, X + d, py + y, i < 2 ? 130 : 92, 46, i % 2 ? '#b9733f' : OK2, 5, BK, 7));
  const ny = py - 150; R(c, X - 92, ny, 184, 54, '#6f7a80', 12, BK, 8); N(7, (i) => L(c, X - 72 + fr(i / 7 + 4 * t) * 144, ny + 8, X - 72 + fr(i / 7 + 4 * t) * 144, ny + 46, BK, 5)); // ratchet
  const h = 0.3 * sin(TAU * 4 * t); const hx = X + 330 * cos(h * 1.6), hy = ny + 26 + 60 * sin(h); L(c, X + 40, ny + 26, hx, hy, BK, 34); L(c, X + 40, ny + 26, hx, hy, OK2, 18); C(c, hx, hy, 23, '#a8623a', BK, 7); R(c, X - 54, ny - 32, 108, 38, '#8f9aa0', 8, BK, 8);
  // bilah bakul
  N(13, (i) => { const u = (i - 6) / 6.5, x = X + sin(u * 1.5) * 266, w = 36 * cos(u * 1.35) + 4; R(c, x - w / 2, 440, w, 398, i % 2 ? OK2 : '#b9733f', 3, BK, 7); L(c, x - w * 0.22, 460, x - w * 0.22, 820, '#e3ad74', 3.5); }); [500, 770].forEach((y) => { R(c, X - 280, y, 560, 30, '#6f7a80', 8, BK, 7); N(7, (i) => C(c, X - 234 + i * 78, y + 15, 6, BK)); });
  // jus mengalir di celah bilah
  N(12, (i) => { const u = (i - 5.5) / 6.5, x = X + sin(u * 1.5) * 266, k = fr(3 * t + i * 0.37), y = 530 + k * 310; E(c, x, y, 7 + 5 * e, 21, '#d9486a', null); E(c, x, lp(540, 838, 0.5), 4, 150, al('#b92a50', 0.35 + 0.5 * e)); });
  // dulang batu + muncung
  P(c, [[X - 330, 836], [X + 330, 836], [X + 306, 900], [X - 306, 900]], '#8f8a86', BK, 9); P(c, [[X - 312, 842], [X + 312, 842], [X + 306, 858], [X - 306, 858]], WN); N(5, (i) => { const x = X - 300 + fr(i / 5 - t) * 560; L(c, x, 850, x + 40, 850, '#d9486a', 5); }); [-250, 250].forEach((d) => P(c, [[X + d - 30, 896], [X + d + 30, 896], [X + d + 40, 1010], [X + d - 40, 1010]], '#6a3a26', BK, 8)); P(c, [[X - 316, 852], [X - 316, 886], [X - 404, 906], [X - 404, 880]], '#8f8a86', BK, 7); const fl = 9 + 12 * e; M(c, [[X - 400, 890], [X - 432, 914], [X - 440, 990]], null, BK, fl + 12, true); M(c, [[X - 400, 890], [X - 432, 914], [X - 440, 990]], null, '#b92a50', fl, true); M(c, [[X - 403, 888], [X - 436, 914], [X - 443, 990]], null, '#f08aa0', 4, true);
  // baldi
  P(c, [[X - 540, 950], [X - 340, 950], [X - 360, 1066], [X - 520, 1066]], OK2, BK, 9); E(c, X - 440, 950, 100, 21, WN, BK, 8); N(3, (i) => { const k = fr(3 * t + i / 3); E(c, X - 440, 950, 88 * k, 16 * k, null, al('#e88aa0', 1 - k), 4); }); [980, 1036].forEach((y) => L(c, X - 530 + (y - 950) * 0.17, y, X - 350 - (y - 950) * 0.17, y, '#6f7a80', 11)); N(6, (i) => { const k = fr(5 * t + i / 6), a = -PI * (0.2 + 0.6 * fr(i * 0.618)); C(c, X - 440 + cos(a) * 60 * k, 944 + sin(a) * 60 * k + 50 * k * k, 7 * (1 - k), '#d9486a'); });
};
export const G0518BasketWinePress = () => <Scene bg={BG} d={DRAW} fg={FG} />;
