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
const GY = 560; const LY = [[0, '#4a2f20'], [70, '#6b4329'], [170, '#8f5c36'], [290, '#b98450'], [400, '#9c8a72']];
const BG = (c) => { c.fillStyle = LG(c, 0, 0, 0, GY, '#ff9e6a', '#ffcf9a', '#ffe9c9'); c.fillRect(0, 0, W, H); C(c, 420, 400, 110, '#fff4dc'); P(c, [[0, 480], ...N(49, (i) => [i * 41, 470 + 28 * sin(i * 0.22) + 10 * sin(i * 0.6)]), [W, GY + 10], [0, GY + 10]], '#e98a5c'); P(c, [[0, 520], ...N(49, (i) => [i * 41, 516 + 16 * sin(i * 0.3 + 2)]), [W, GY + 10], [0, GY + 10]], '#c9694a'); const r = mulberry32(7); LY.forEach(([d, k], j) => { P(c, [[0, H], ...N(49, (i) => [i * 41, GY + d + (j ? 11 * sin(i * 0.33 + j * 2) + 5 * sin(i * 0.9 + j) : 0)]), [W, H]], k); N(130, () => { const x = r() * W, y = GY + d + 20 + r() * 80; const s = 3 + r() * (j * 3 + 5); P(c, N(6, (i) => [x + cos(i * 1.05 + s) * s * (0.7 + r() * 0.5), y + sin(i * 1.05 + s) * s * 0.75]), al(r() > 0.5 ? sh(k, 0.25) : sh(k, -0.3), 0.55)); }); }); N(46, (i) => { const x = i * 42 + r() * 20; N(4, (q) => leaf(c, x, GY + 4, -PI / 2 + (q - 1.5) * 0.35, 26 + r() * 22, 5, ['#7f9a3f', '#5f7f35'][q % 2])); M(c, [[x, GY], [x + 6, GY + 30], [x - 5, GY + 60 + r() * 30]], null, al('#e9cfa4', 0.5), 2.5, true); }); };
const DRAW = (c, t0) => {
  const t = fr(t0 + 0.34), N2 = 0; const DX = 1150, drive = ss(0.86, 1, t) ; // rover bergerak setapak; tanah ikut supaya gelung bersambung
  const dep = 400 * (ss(0.06, 0.38, t) - ss(0.44, 0.66, t)), got = t > 0.4, swing = ss(0.68, 0.76, t) * (1 - ss(0.82, 0.86, t)), bob = 1.5 * wave(t, 10);
  // lubang gerudi
  const hole = t > 0.06 ? max(dep, t > 0.38 ? 400 : 0) * (1 - ss(0.86, 0.99, t)) : 0; if (hole > 2) { R(c, DX - 25, GY, 50, hole + 14, '#2a1a12', 6); R(c, DX - 25, GY, 9, hole + 10, al('#000', 0.3), 4); }
  // paip gerudi
  const top = GY - 250 + dep, LN2 = 420; const core = (x, y0, h, w, o = 1) => { let y = y0; LY.forEach(([d, k], j) => { const n = (LY[j + 1]?.[0] ?? 400) - d, hh = (n / 400) * h; if (hh > 0) { R(c, x - w, y, w * 2, hh + 1, LG(c, x - w, 0, x + w, 0, sh(k, -0.25), sh(k, 0.18), sh(k, -0.35)), 2); } y += hh; }); };
  const wagon = -0 * drive; at(c, 0, 0, 0, 1, () => {
    if (t < 0.68) { const yb = GY - 20 + dep; clip(c, (q) => q.rect(DX - 60, GY - 330, 120, 760), () => { R(c, DX - 20, yb - LN2, 40, LN2, LG(c, DX - 20, 0, DX + 20, 0, '#7d8b96', '#eef3f6', '#6d7a85'), 4); if (got) core(DX, yb - 400, 396, 11); else N(12, (i) => { const y = yb - fr(i / 12 + t * 14) * LN2; L(c, DX - 20, y, DX + 20, y - 18, al('#4f5c66', 0.8), 6); }); P(c, [[DX - 24, yb - 10], [DX + 24, yb - 10], [DX + 12, yb + 20], [DX, yb + 8], [DX - 12, yb + 20]], '#ffc23a'); }); }
    const spray = win(t, 0.07, 0.1, 0.34, 0.38); N(24, (i) => { const k = fr(6 * t + i * 0.618), a = -PI / 2 + (fr(i * 0.377) - 0.5) * 2.2; C(c, DX + cos(a) * 110 * k, GY + sin(a) * 120 * k + 130 * k * k, 6 * (1 - k) + 2, al(LY[min(4, floor(dep / 100))][1], spray * (1 - k * 0.5))); });
    // rover
    const y = GY - 62 + bob; [[DX - 330], [DX - 190], [DX + 140]].forEach(([x]) => {}); P(c, [[DX - 400, y - 150], [DX + 210, y - 150], [DX + 240, y - 100], [DX + 210, y - 62], [DX - 400, y - 62], [DX - 430, y - 100]], '#f7f4ec'); R(c, DX - 400, y - 92, 610, 14, '#ff6f3c', 6); R(c, DX - 34, y - 156, 68, 100, '#39454f', 8); P(c, [[DX - 400, y - 150], [DX - 400, y - 168], [DX - 210, y - 168], [DX - 210, y - 150]], '#39454f'); P(c, [[DX - 415, y - 232], [DX - 190, y - 262], [DX - 180, y - 250], [DX - 405, y - 220]], '#2f5f8f'); N(5, (i) => L(c, DX - 405 + i * 46, y - 233 - i * 6, DX - 398 + i * 46, y - 222 - i * 6, '#8fc4e8', 3)); L(c, DX - 300, y - 168, DX - 300, y - 244, '#39454f', 12);
    // menara gerudi
    [-44, 44].forEach((d) => R(c, DX + d - 8, GY - 440, 16, 300, '#5f6f7a', 5)); R(c, DX - 60, GY - 452, 120, 22, '#39454f', 8); const ch = GY - 300 - 120 + 0.32 * dep + 20; R(c, DX - 58, ch, 116, 62, '#ff6f3c', 10); R(c, DX - 44, ch + 10, 88, 12, '#ffb08a', 5); N(3, (i) => C(c, DX - 26 + i * 26, ch + 42, 6, i === floor(fr(t * 8) * 3) ? '#fff4dc' : '#a8401c'));
    // dulang sampel
    R(c, DX + 76, y - 262, 150, 112, '#39454f', 8); N(4, (i) => { const x = DX + 98 + i * 35; R(c, x - 13, y - 252, 26, 96, '#dfe8ec', 6); const has = i < 3 || t > 0.8; const a = i === 3 ? ss(0.8, 0.83, t) * (1 - ss(0.9, 0.98, t)) : 1; ga(c, a, () => core(x, y - 246, 84, 9)); });
    if (t >= 0.66 && t < 0.83) { const k = ss(0.68, 0.8, t), x = lp(DX, DX + 203, k), yy = lp(GY - 420 + 30, y - 246, k) - 130 * sin(PI * k), h = lp(396, 84, k); at(c, x, yy, 0, 1, () => { R(c, -lp(20, 13, k), -4, lp(40, 26, k), h + 8, al('#dfe8ec', 0.9), 6); core(0, 0, h, lp(11, 9, k)); }); }
    [DX - 350, DX - 170, DX + 160].forEach((x) => { C(c, x, GY - 48, 58, '#2a323a'); N(12, (i) => at(c, x, GY - 48, TAU * drive + (i / 12) * TAU, 1, () => R(c, 50, -7, 13, 14, '#2a323a', 3))); C(c, x, GY - 48, 32, '#f7f4ec'); N(5, (i) => C(c, x + cos(TAU * drive + i * 1.257) * 20, GY - 48 + sin(TAU * drive + i * 1.257) * 20, 5, '#ff6f3c')); C(c, x, GY - 48, 8, '#2a323a'); });
    C(c, DX + 196, y - 120, 17, '#2a323a'); C(c, DX + 200, y - 120, 8, '#7fe0ff'); L(c, DX + 150, y - 262, DX + 150, y - 350, '#39454f', 7); N(3, (i) => { const k = fr(2 * t + i / 3); c.beginPath(); c.arc(DX + 150, y - 354, 16 + k * 60, -PI * 0.8, -PI * 0.2); pt(c, null, al('#ffffff', 1 - k), 6); }); });
  // telemetri tanah
  if (got) N(5, (i) => { const k = ss(0.42 + i * 0.04, 0.47 + i * 0.04, t) * (1 - ss(0.84, 0.94, t)), yy = GY + LY[i][0] + 50; L(c, DX + 36, yy, DX + 36 + 120 * k, yy, al('#fff', 0.8 * k), 4); C(c, DX + 36, yy, 8 * k, '#ffffff'); R(c, DX + 170, yy - 10, [210, 150, 180, 90, 60][i] * k, 20, [ '#8fd06a', '#ffd25e', '#7fd8ff', '#ff9a7a', '#cfc0ff'][i], 10); });
};
export const G0470SoilCoreRover = () => <Scene bg={BG} d={DRAW} />;
