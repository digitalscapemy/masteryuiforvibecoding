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
let EM;
const BG = (c) => { c.fillStyle = LG(c, 0, 0, W, H, '#dfe5f0', '#b9c3d6', '#98a5bd'); c.fillRect(0, 0, W, H); const pn = (x, y, w, h, k = '#e9edf5') => { R(c, x + 4, y + 7, w, h, al('#44506a', 0.35), 18); R(c, x, y, w, h, LG(c, x, y, x + w, y + h, sh(k, 0.5), k, sh(k, -0.1)), 18, '#8f9cb5', 3); [[16, 16], [w - 16, 16], [16, h - 16], [w - 16, h - 16]].forEach(([a, b]) => { C(c, x + a, y + b, 6, '#8f9cb5'); L(c, x + a - 4, y + b - 2, x + a + 4, y + b + 2, '#dfe5f0', 2); }); }; pn(-40, -40, 470, 380); pn(-40, 360, 300, 380); pn(-40, 760, 560, 380); pn(1480, -40, 500, 250); pn(1680, 230, 300, 480); pn(1440, 760, 520, 380); pn(540, 820, 880, 320, '#dde3ee'); N(7, (i) => R(c, 30, 800 + i * 34, 300, 16, '#9aa8c2', 8)); N(3, (i) => { R(c, 1530, 40 + i * 50, 300 - i * 50, 20, '#c4cede', 10); }); [[1740, 330], [1740, 460], [1740, 590]].forEach(([x, y], i) => { C(c, x + 60, y, 46, '#c4cede', '#8f9cb5', 4); C(c, x + 60, y, 30, '#6a7895'); }); R(c, 60, 430, 130, 240, '#c4cede', 14, '#8f9cb5', 3); N(5, (i) => R(c, 80, 452 + i * 44, 90, 22, '#aab6cb', 6)); };
const DRAW = (c, t) => {
  // tingkap: bumi bergulir
  EM ??= (() => { const m = mk(1400, 700, 1), r = mulberry32(21); m.fillStyle = '#1f6fc0'; m.fillRect(0, 0, 1400, 700); for (let i = 0; i < 34; i++) { const x = r() * 700, y = 80 + r() * 540, s = 30 + r() * 74, p = N(9, (q) => { const a = q * TAU / 9, d = s * (0.6 + r() * 0.7); return [cos(a) * d * 1.4, sin(a) * d * 0.8]; }); [-700, 0, 700, 1400].forEach((o) => at(m, x + o, y, 0, 1, () => { M(m, p, ['#4f9a5a', '#b9a566', '#6fae62'][i % 3]); })); } for (let i = 0; i < 90; i++) { const x = r() * 700, y = r() * 700, w = 40 + r() * 110, h = 5 + r() * 12; [-700, 0, 700, 1400].forEach((o) => E(m, x + o, y, w, h, 'rgba(255,255,255,0.5)', null, 0, -0.08)); } return m.canvas; })();
  const WX = 1030, WY = 330, WR = 260; R(c, WX - 400 + 6, WY - WR - 34 + 10, 800, WR * 2 + 68, al('#44506a', 0.35), 130); R(c, WX - 400, WY - WR - 34, 800, WR * 2 + 68, LG(c, 600, 40, 1400, 640, '#f6f8fc', '#c4cede', '#93a1bb'), 130, '#8f9cb5', 4);
  clip(c, (q) => q.roundRect(WX - 364, WY - WR, 728, WR * 2, 104), () => { c.fillStyle = '#050818'; c.fillRect(600, 40, 900, 620); N(90, (i) => C(c, 640 + fr(i * 0.618) * 780, 60 + fr(i * 0.377) * 420, 1 + (i % 3) * 0.7, al('#fff', 0.55 + 0.4 * wave(t, 2, i * 0.17)))); const ex = WX + 60, ey = WY + 520, er = 560; glow(c, ex, ey, er + 90, '#6fc4ff', 0.85); clip(c, (q) => q.arc(ex, ey, er, 0, TAU), () => { const o = fr(t) * 700; c.drawImage(EM, o, 0, 700, 700, ex - 760, ey - er - 20, 1520, 760); c.drawImage(EM, 0, 0, 10, 10, 0, 0, 1, 1); c.fillStyle = RG(c, ex - 180, ey - 260, 900, al('#fff', 0.24), al('#1a4fa0', 0.0), al('#020818', 0.85)); c.fillRect(ex - er, ey - er, er * 2, er * 2); }); C(c, ex, ey, er, null, al('#aee4ff', 0.9), 5); P(c, [[690, 40], [790, 40], [620, 640], [520, 640]], al('#fff', 0.06)); P(c, [[830, 40], [860, 40], [690, 640], [660, 640]], al('#fff', 0.06)); });
  R(c, WX - 364, WY - WR, 728, WR * 2, null, 104, '#5f6d8a', 7); N(12, (i) => { const a = i * TAU / 12 + 0.26; C(c, WX + cos(a) * 384, WY + sin(a) * (WR + 17) * 1, 0.1, '#8f9cb5'); });
  // ruang tanaman ungu
  const GX = 420, GY = 520, GW = 1120, GH = 410; R(c, GX - 20 + 6, GY - 20 + 12, GW + 40, GH + 40, al('#2a3450', 0.4), 44); R(c, GX - 20, GY - 20, GW + 40, GH + 40, LG(c, GX, GY, GX, GY + GH, '#f6f8fc', '#aab6cc'), 44, '#8f9cb5', 3); const pu = 0.9 + 0.1 * wave(t, 2);
  clip(c, (q) => q.roundRect(GX, GY, GW, GH, 28), () => { c.fillStyle = LG(c, 0, GY, 0, GY + GH, '#8a3ae0', '#4f1f9a', '#2a1060'); c.fillRect(GX, GY, GW, GH); N(13, (i) => { const x = GX + 50 + i * 85; P(c, [[x - 15, GY], [x + 15, GY], [x + 74, GY + GH], [x - 74, GY + GH]], al(i % 2 ? '#ff7af0' : '#8fa4ff', 0.13 * pu)); R(c, x - 24, GY + 8, 48, 13, i % 2 ? '#ffc9fa' : '#cfd9ff', 6); });
    R(c, GX, GY + GH - 66, GW, 70, LG(c, 0, GY + GH - 66, 0, GY + GH, '#e9e0fb', '#9f86cf')); N(5, (i) => { const x = GX + 120 + i * 220, yb = GY + GH - 58; R(c, x - 62, yb - 15, 124, 36, '#fbf7ff', 13); E(c, x, yb - 15, 50, 9, '#5a3f8a'); const nl = 15, g = 1 + 0.03 * wave(t, 1, i * 0.2); N(nl, (m) => { const mm = m % 2 ? (nl - 1 - m) : m, a = -PI / 2 + (mm - (nl - 1) / 2) * 0.185 + 0.035 * wave(t, 1, m * 0.07 + i * 0.3), l = (168 - abs(mm - 7) * 5 + 15 * sin(m * 3)) * g, w = 42, k = ['#6fd98a', '#4fbf7f', '#a6f0a0', '#8fe69a'][m % 4]; at(c, x, yb - 14, a, 1, () => { M(c, [[0, -5], [l * 0.35, -w * 0.5], [l * 0.7, -w * 0.9 + 6 * sin(m)], [l * 0.95, -w * 0.5], [l, 3], [l * 0.93, w * 0.55], [l * 0.68, w * 0.88 + 6 * cos(m)], [l * 0.35, w * 0.5], [0, 5]], LG(c, 0, 0, l, 0, sh(k, -0.25), k, sh(mix(k, '#e9a0ff', 0.35), 0.2)), al('#1f4a5f', 0.55), 2.5); M(c, [[4, 0], [l * 0.5, 3], [l * 0.9, 1]], null, al('#f2fff0', 0.7), 4, true); N(3, (q) => [-1, 1].forEach((s) => L(c, l * (0.3 + q * 0.18), 2, l * (0.44 + q * 0.18), s * w * 0.5, al('#f2fff0', 0.4), 2))); }); }); }); });
  // titisan terapung
  N(20, (i) => { const q9 = mulberry32(i * 7 + 3), u = (i + q9()) / 20, v = q9(), x = 470 + u * 1020 + 46 * wave(t, 1, i * 0.37) + 12 * wave(t, 2, i * 0.2), y = 545 + v * 240 + 30 * wave(t, 1, i * 0.61 + 0.25), r = 7 + (i * 7) % 5 * 5, sq = 0.1 * wave(t, 4, i * 0.3); E(c, x, y, r * (1 + sq), r * (1 - sq), RG(c, x - r * 0.3, y - r * 0.3, r * 1.4, al('#ffffff', 0.5), al('#b9a9ff', 0.3), al('#e9d9ff', 0.75)), al('#ffffff', 0.7), 1.8); C(c, x - r * 0.36, y - r * 0.38, r * 0.22, '#fff'); E(c, x + r * 0.3, y + r * 0.38, r * 0.28, r * 0.13, al('#ffb9f6', 0.9), null, 0, -0.7); });
  P(c, [[GX + 60, GY], [GX + 190, GY], [GX + 20, GY + GH], [GX, GY + GH], [GX, GY + 150]], al('#fff', 0.1)); R(c, GX, GY, GW, GH, null, 28, al('#fff', 0.7), 5); N(4, (i) => C(c, 1610 + i * 42, 880, 12, ['#6fe09a', '#8fb4ff', '#ffc46a', '#ff8ad0'][i], '#5f6d8a', 3)); 
};
export const G0566OrbitLettuce = () => <Scene bg={BG} d={DRAW} />;
