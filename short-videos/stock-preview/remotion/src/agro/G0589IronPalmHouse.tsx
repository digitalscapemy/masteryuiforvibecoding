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
const GD2 = '#e2bd6a';
const BG = (c) => { c.fillStyle = RG(c, 960, 520, 1180, '#1f4a38', '#143528', '#0b2019'); c.fillRect(0, 0, W, H); grain(c, 0.3); [[34, 3], [50, 1.5]].forEach(([d, w]) => R(c, d, d, W - 2 * d, H - 2 * d, null, 4, al(GD2, 0.55), w)); [[50, 50, 1, 1], [W - 50, 50, -1, 1], [50, H - 50, 1, -1], [W - 50, H - 50, -1, -1]].forEach(([x, y, a, b]) => N(3, (i) => { c.beginPath(); c.arc(x, y, 30 + i * 18, a > 0 ? (b > 0 ? 0 : -PI / 2) : b > 0 ? PI / 2 : PI, a > 0 ? (b > 0 ? PI / 2 : 0) : b > 0 ? PI : PI * 1.5); pt(c, null, al(GD2, 0.5), 2); })); };
// senarai garis: {p titik, w lebar, o urutan 0..1}
const LS = []; const ad = (p, w, o) => { let T = 0; const d = [0]; for (let i = 1; i < p.length; i++) { T += hypot(p[i][0] - p[i - 1][0], p[i][1] - p[i - 1][1]); d.push(T); } LS.push({p, w, o, T, d}); };
(() => { const X = 960, GY = 880, arcP = (cx, cy, rx, ry, a0, a1, n = 26) => N(n + 1, (i) => { const a = lp(a0, a1, i / n); return [cx + cos(a) * rx, cy + sin(a) * ry]; }); ad([[130, GY], [1790, GY]], 5, 0); ad([[100, GY + 20], [1820, GY + 20]], 3, 0.02); ad([[160, GY + 38], [1760, GY + 38]], 2, 0.04);
  // sayap kiri kanan: kubah silinder
  [-1, 1].forEach((s) => { const cx = X + s * 510, rx = 240, by = 640; ad([[cx - rx, GY], [cx - rx, by]], 4, 0.08); ad([[cx + rx, GY], [cx + rx, by]], 4, 0.1); ad([[cx - rx, by], [cx + rx, by]], 4, 0.14); ad([[cx - rx, by + 12], [cx + rx, by + 12]], 2, 0.15); ad(arcP(cx, by, rx, 190, PI, TAU), 5, 0.2); [0.8, 0.6, 0.4, 0.2].forEach((k, i) => ad(arcP(cx, by, rx * k, 190, PI, TAU), 1.8, 0.24 + i * 0.02)); ad([[cx, by], [cx, by - 190]], 1.8, 0.33); [0.35, 0.68].forEach((h, i) => { const w = rx * sqrt(1 - h * h); ad([[cx - w, by - 190 * h], [cx + w, by - 190 * h]], 2, 0.3 + i * 0.02); }); N(11, (i) => ad([[cx - rx + (i + 1) * rx / 6, by + 12], [cx - rx + (i + 1) * rx / 6, GY]], (i + 1) % 2 ? 1.6 : 2.8, 0.16 + i * 0.008)); ad([[cx - rx, 760], [cx + rx, 760]], 2, 0.26); N(6, (i) => ad(arcP(cx - rx + rx / 6 + i * rx / 3, by + 44, rx / 6, 30, PI, TAU, 10), 2, 0.2 + i * 0.012)); ad([[cx, by - 190], [cx, by - 236]], 3, 0.38); ad(arcP(cx, by - 210, 8, 8, 0, TAU, 12), 2, 0.4); });
  // kubah tengah dua tingkat
  const rx = 300; ad([[X - rx, GY], [X - rx, 530]], 5, 0.12); ad([[X + rx, GY], [X + rx, 530]], 5, 0.12); ad([[X - rx - 14, 530], [X + rx + 14, 530]], 5, 0.2); ad([[X - rx, 546], [X + rx, 546]], 2, 0.22); ad(arcP(X, 530, rx, 230, PI, PI * 1.5 - 0.42), 5, 0.3); ad(arcP(X, 530, rx, 230, TAU, PI * 1.5 + 0.42), 5, 0.3); [0.82, 0.64, 0.46, 0.28, 0.1].forEach((k, i) => [-1, 1].forEach((s) => ad(N(18, (m) => { const a = m / 17 * (PI / 2 - 0.42 * (0.4 + 0.6 * k)); return [X + s * cos(a) * rx * k, 530 - sin(a) * 230]; }), 1.8, 0.32 + i * 0.018))); [0.3, 0.6, 0.84].forEach((h, i) => { const w = rx * sqrt(1 - h * h); ad([[X - w, 530 - 230 * h], [X + w, 530 - 230 * h]], 2, 0.36 + i * 0.02); });
  const w2 = 122, y2 = 318; ad([[X - w2, y2], [X + w2, y2]], 4, 0.44); ad([[X - w2, y2], [X - w2, 252]], 3.5, 0.45); ad([[X + w2, y2], [X + w2, 252]], 3.5, 0.45); N(7, (i) => ad([[X - w2 + (i + 1) * w2 / 4, y2], [X - w2 + (i + 1) * w2 / 4, 252]], 1.8, 0.46 + i * 0.005)); ad([[X - w2 - 10, 252], [X + w2 + 10, 252]], 4, 0.5); ad(arcP(X, 252, w2, 92, PI, TAU), 4.5, 0.52); [0.66, 0.33].forEach((k, i) => ad(arcP(X, 252, w2 * k, 92, PI, TAU), 1.8, 0.54 + i * 0.02)); ad([[X, 160], [X, 100]], 3.5, 0.58); ad(arcP(X, 138, 10, 10, 0, TAU, 14), 2.5, 0.6); ad([[X - 12, 112], [X, 88], [X + 12, 112]], 2.5, 0.61);
  N(15, (i) => ad([[X - rx + (i + 1) * rx / 8, 546], [X - rx + (i + 1) * rx / 8, i > 4 && i < 10 ? 690 : GY]], (i + 1) % 2 ? 1.6 : 2.8, 0.24 + i * 0.006)); ad([[X - rx, 690], [X + rx, 690]], 2.5, 0.34); N(8, (i) => ad(arcP(X - rx + rx / 8 + i * rx / 4, 588, rx / 8, 32, PI, TAU, 10), 2, 0.28 + i * 0.01)); ad([[X - 92, GY], [X - 92, 742]], 4.5, 0.36); ad([[X + 92, GY], [X + 92, 742]], 4.5, 0.36); ad(arcP(X, 742, 92, 48, PI, TAU), 4.5, 0.4); ad([[X, GY], [X, 694]], 2.5, 0.42); [-46, 46].forEach((d) => ad([[X + d, GY], [X + d, 701]], 1.6, 0.44)); ad([[X - 92, 800], [X + 92, 800]], 2, 0.45); N(3, (i) => ad([[X - 130 - i * 16, GY + 20 + i * 18], [X + 130 + i * 16, GY + 20 + i * 18]], 2.5, 0.48)); })();
const DRAW = (c, t0) => {
  const t = fr(t0 + 0.52), D = ss(0.0, 1, cl(t / 0.44)) * 1.0, E0 = cl((t - 0.8) / 0.19), life = ss(0.3, 0.48, t) * (1 - ss(0.78, 0.9, t));
  glow(c, 960, 620, 620, '#e9c46a', 0.13 * life);
  // palma di dalam
  const palm = (x, y, h, s, p) => { const a = life; if (a < 0.01) return; ga(c, a, () => { const b = 9 * wave(t0, 1, p), tr = [[x, y], [x + 4, y - h * 0.5], [x + b, y - h]]; M(c, tr, null, al(GD2, 0.9), 5 * s, true); N(floor(h / 17), (i) => { const u = (i + 1) / floor(h / 17), xx = lp(x, x + b, u * u); L(c, xx - 6 * s, y - h * u, xx + 6 * s, y - h * u - 3, al('#143528', 0.9), 2); }); N(11, (i) => { const an = -PI - 0.35 + i * (PI + 0.7) / 10, l = (74 + 12 * sin(i * 3)) * s, dr = 30 * s + 5 * wave(t0, 2, i * 0.1 + p), pf = N(8, (m) => { const u = m / 7; return [x + b + cos(an) * l * u, y - h + sin(an) * l * u * 0.9 + dr * u * u]; }); M(c, pf, null, GD2, 2.2, true); pf.forEach(([a2, b2], m) => { if (!m) return; const ll = (17 - abs(m - 4) * 2.6) * s, d = cos(an) > 0 ? 1 : -1; L(c, a2, b2, a2 + d * ll * 0.5, b2 + ll, al('#a9cf8a', 0.95), 1.9); L(c, a2, b2, a2 + d * ll * 0.8, b2 - ll * 0.5, al('#a9cf8a', 0.7), 1.7); }); }); }); };
  palm(820, 876, 240, 1.15, 0.1); palm(1110, 876, 270, 1.2, 0.4); palm(960, 690, 130, 1, 0.7); palm(350, 876, 150, 0.95, 0.2); palm(550, 876, 130, 0.85, 0.6); palm(1380, 876, 135, 0.9, 0.8); palm(1570, 876, 155, 0.95, 0.35); ga(c, life, () => N(44, (i) => { const x = 230 + i * 34; if (abs(x - 960) < 110) return; N(5, (m) => leaf(c, x, 876, -PI / 2 + (m - 2) * 0.45 + 0.05 * wave(t0, 2, i * 0.07), 44 + 15 * sin(i * 2.1), 7, al(m % 2 ? '#a9cf8a' : '#6fa57a', 0.75), null)); }));
  // garis melukis diri, kemudian padam dari mula
  LS.forEach(({p, w, o, T, d}) => { const s = o * 1.05, k = cl((D * 1.0 - s) / 0.36 + 0), e = cl((E0 * 1.45 - o) / 0.45); if (k <= e || k <= 0) return; const a = T * ss(0, 1, e), b = T * ss(0, 1, k), q = []; for (let i = 0; i < p.length; i++) { if (i && d[i] >= a && d[i - 1] < a) { const u = (a - d[i - 1]) / (d[i] - d[i - 1]); q.push([lp(p[i - 1][0], p[i][0], u), lp(p[i - 1][1], p[i][1], u)]); } if (d[i] >= a && d[i] <= b) q.push(p[i]); if (i && d[i] > b && d[i - 1] <= b) { const u = (b - d[i - 1]) / (d[i] - d[i - 1]); q.push([lp(p[i - 1][0], p[i][0], u), lp(p[i - 1][1], p[i][1], u)]); break; } } if (q.length < 2) return; P(c, q, null, GD2, w, true); const h = q[q.length - 1]; if (k < 1) { glow(c, h[0], h[1], 20, '#fff2c4', 0.9); C(c, h[0], h[1], 3.4, '#fffbe6'); } });
  const sw = lp(-400, 2300, fr(t0 * 2)); ga(c, life, () => clip(c, (q) => { q.rect(210, 640, 480, 236); q.rect(1230, 640, 480, 236); q.rect(660, 546, 600, 330); }, () => P(c, [[sw, 500], [sw + 90, 500], [sw - 70, 900], [sw - 160, 900]], al('#fff2c4', 0.1))));
};
export const G0589IronPalmHouse = () => <Scene bg={BG} d={DRAW} />;
