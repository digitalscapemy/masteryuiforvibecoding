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
const sP = (c, f, b = 14, y = 9) => shadow(c, 'rgba(20,50,90,0.35)', b, 5, y, f);
const TXY = [1330, 430];
const FR = [[-250, 30], [-150, -130], [-40, 60], [90, -150], [210, -20], [-90, 170], [130, 130], [270, 110], [10, -240], [-310, 130], [-210, 210], [300, -110]];
const BG = (c) => { c.fillStyle = '#bfe2f4'; c.fillRect(0, 0, W, H); sP(c, () => C(c, 260, 210, 90, '#fff3cf')); [[[520, 170], 0.9], [[900, 110], 0.6], [[90, 420], 0.7]].forEach(([[x, y], s]) => sP(c, () => { [[0, 0, 60], [60, 12, 44], [-62, 14, 42], [22, -30, 46]].forEach(([a, b, d]) => C(c, x + a * s, y + b * s, d * s, '#ffffff')); R(c, x - 105 * s, y + 10 * s, 210 * s, 46 * s, '#ffffff', 23 * s); })); [['#9fcf9a', 760, 50], ['#7dbb7a', 850, 34]].forEach(([k, y, a], j) => sP(c, () => P(c, [[-20, H + 20], ...N(50, (i) => [i * 40 - 20, y + a * sin(i * 0.15 + j * 2)]), [W + 20, H + 20]], k), 18, -5)); sP(c, () => P(c, [[-20, 960], [W + 20, 950], [W + 20, H + 20], [-20, H + 20]], '#5a9f5e'), 16, -5);
  sP(c, () => P(c, [[TXY[0] - 46, 980], [TXY[0] - 30, 700], [TXY[0] - 110, 560], [TXY[0] - 84, 548], [TXY[0] - 6, 650], [TXY[0] + 60, 540], [TXY[0] + 86, 556], [TXY[0] + 34, 700], [TXY[0] + 54, 980]], '#8a5a3c')); [['#3f8f56', 400, 300, 0], ['#57ab62', 340, 245, 14], ['#74c270', 260, 180, 30]].forEach(([k, rx, ry, d], j) => sP(c, () => { const n = 19 - j * 3; c.beginPath(); N(n, (i) => { const a = (i / n) * TAU + j; c.moveTo(TXY[0] + cos(a) * rx * 0.8 + 100, TXY[1] - d + sin(a) * ry * 0.8); c.arc(TXY[0] + cos(a) * rx * 0.8, TXY[1] - d + sin(a) * ry * 0.8, 88 - j * 14, 0, TAU); }); c.ellipse(TXY[0], TXY[1] - d, rx * 0.86, ry * 0.86, 0, 0, TAU); c.fillStyle = k; c.fill(); }, 20, 12)); grain(c, 0.14); };
const two = (c, f) => { c.save(); c.translate(6, 9); ga(c, 0.25, () => f('#14325a')); c.restore(); f(null); };
const org = (c, x, y, s) => two(c, (k) => { C(c, x, y, 31 * s, k ?? '#f58a1f'); if (!k) { C(c, x - 6 * s, y - 6 * s, 22 * s, '#ffa23c'); leaf(c, x, y - 28 * s, -0.5, 30 * s, 9 * s, '#2f7a46'); C(c, x - 12 * s, y - 13 * s, 6 * s, '#ffd08a'); } });
const DRAW = (c, t) => {
  const D = N(4, (i) => ({f: [0, 9, 1, 5][i], p: i / 4}));
  const cy = (d) => fr(t + d.p); // 0..0.3 pergi, 0.3..0.4 petik, 0.4..0.75 bawa, jatuh, balik
  const taken = {}; D.forEach((d) => { const k = cy(d); taken[d.f] = k < 0.4 ? 1 : k < 0.86 ? 0 : ss(0.86, 0.98, k); });
  FR.forEach(([x, y], i) => { const s = taken[i] ?? 1; if (s > 0.02) org(c, TXY[0] + x + 3 * wave(t, 1, i * 0.13), TXY[1] + y, s); });
  // platform + tong
  const BX = 560, BY = 790; 
  D.forEach((d, q) => { const k = cy(d), F = [TXY[0] + FR[d.f][0], TXY[1] + FR[d.f][1] - 64], HOME = [BX - 120 + q * 60, 560 + (q % 2) * 46], DP = [BX - 60 + q * 40, BY - 190]; let p; if (k < 0.3) p = [lp(HOME[0], F[0], ss(0, 0.3, k)), lp(HOME[1], F[1], ss(0, 0.3, k)) - 60 * sin(PI * k / 0.3)]; else if (k < 0.4) p = F; else if (k < 0.74) { const u = ss(0.4, 0.74, k); p = [lp(F[0], DP[0], u), lp(F[1], DP[1], u) - 90 * sin(PI * u)]; } else { const u = ss(0.8, 1, k); p = [lp(DP[0], HOME[0], u), lp(DP[1], HOME[1], u)]; } p[1] += 6 * wave(t, 6, q * 0.3);
    const an = [BX + 190, BY - 120]; M(c, [[an[0], an[1]], [(an[0] + p[0]) / 2, max(an[1], p[1]) + 60 - abs(p[0] - an[0]) * 0.07], [p[0], p[1]]], null, al('#2f4a6b', 0.75), 4, true);
    if (k >= 0.33 && k < 0.76) org(c, p[0], p[1] + 62, 1); if (k >= 0.76 && k < 0.82) { const u = (k - 0.76) / 0.06; org(c, p[0], p[1] + 62 + u * u * 130, 1); }
    two(c, (z) => { [-1, 1].forEach((s) => { R(c, p[0] + (s > 0 ? 20 : -78), p[1] - 8, 58, 9, z ?? '#40566b', 4); E(c, p[0] + s * 76, p[1] - 18, 46 * (0.55 + 0.45 * abs(cos(TAU * (t * 30 + q * 0.2)))), 6, z ?? '#eaf4fa'); R(c, p[0] + s * 76 - 6, p[1] - 18, 12, 18, z ?? '#40566b', 3); }); R(c, p[0] - 34, p[1] - 22, 68, 38, z ?? ['#ff6b57', '#ffc23c', '#4aa3e0', '#8c6be0'][q], 16); if (!z) { C(c, p[0], p[1] - 2, 10, '#fff'); C(c, p[0] + 2, p[1] - 1, 5, '#22303a'); } const g = k > 0.3 && k < 0.76 ? 20 : 30; [-1, 1].forEach((s) => P(c, [[p[0] + s * 8, p[1] + 14], [p[0] + s * g, p[1] + 34], [p[0] + s * (g - 4), p[1] + 54]], null, z ?? '#40566b', 7, true)); }); });
  two(c, (z) => { R(c, BX - 210, BY - 6, 480, 30, z ?? '#40566b', 10); [-150, 30, 210].forEach((x) => { C(c, BX + x, BY + 52, 48, z ?? '#2b3a48'); if (!z) { C(c, BX + x, BY + 52, 22, '#dfe9ef'); } }); R(c, BX + 166, BY - 150, 90, 148, z ?? '#ff6b57', 12); if (!z) { R(c, BX + 180, BY - 134, 62, 40, '#fff3e8', 6); N(3, (i) => R(c, BX + 186, BY - 126 + i * 11, 30 + 20 * abs(wave(t, 2, i * 0.3)), 5, '#ff6b57', 2)); } });
  N(9, (i) => org(c, BX - 150 + i * 29, BY - 126 + (i % 2) * 12, 0.85)); two(c, (z) => { P(c, [[BX - 190, BY - 116], [BX + 130, BY - 116], [BX + 108, BY - 4], [BX - 168, BY - 4]], z ?? '#d9a15c'); if (!z) N(3, (i) => L(c, BX - 184 + i * 5, BY - 90 + i * 32, BX + 124 - i * 5, BY - 90 + i * 32, '#a8713a', 6)); });
};
export const G0456PickerDrones = () => <Scene bg={BG} d={DRAW} />;
