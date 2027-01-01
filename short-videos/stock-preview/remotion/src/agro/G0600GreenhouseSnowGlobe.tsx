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
const BG = (c) => { c.fillStyle = LG(c, 0, 0, 0, 800, '#f6d3cb', '#fbe7df', '#fdf3ee'); c.fillRect(0, 0, W, H); c.fillStyle = LG(c, 0, 800, 0, H, '#f4cfc4', '#dba497'); c.fillRect(0, 800, W, 280); c.fillStyle = LG(c, 0, 760, 0, 840, al('#fdf3ee', 0), '#f8ded5', al('#f4cfc4', 0)); c.fillRect(0, 760, W, 80); const r = mulberry32(3); N(26, () => C(c, r() * W, r() * 700, 20 + r() * 60, al('#ffffff', 0.15))); E(c, 1010, 990, 420, 44, al('#7a3f38', 0.25)); E(c, 975, 984, 320, 30, al('#7a3f38', 0.35)); glow(c, 1240, 1000, 320, '#fff3c9', 0.4); };
const X = 960, Y = 450, RR = 375;
const DRAW = (c, t) => {
  const br = 0.84 + 0.16 * wave(t, 2), ry = PI / 4 + PI * 0 + 0.5 * wave(t, 1);
  // dalam glob
  C(c, X, Y, RR, RG(c, X - 70, Y - 110, RR * 1.5, '#ffffff', '#d9f2e4', '#8fc9ac', '#3f8a6c')); clip(c, (q) => q.arc(X, Y, RR - 3, 0, TAU), () => {
    glow(c, X, Y + 60, 330, '#fff0b9', 0.5 * br); E(c, X, Y + 262, 330, 88, '#2f7a50'); E(c, X, Y + 250, 322, 80, LG(c, X - 300, 0, X + 300, 0, '#8fd47a', '#5fb35a', '#2f8a4a')); N(60, (i) => { const a = i * 2.4, d = sqrt(i / 60), x = X + cos(a) * d * 300, y = Y + 250 + sin(a) * d * 68; N(3, (m) => L(c, x + m * 4, y, x + m * 6 - 4, y - 13, al(i % 2 ? '#b5ea90' : '#2f7a42', 0.7), 3)); }); E(c, X, Y + 236, 196, 44, '#d9c4a0'); E(c, X, Y + 233, 190, 40, '#efe0c4');
    // daun berpusar: separuh belakang dahulu
    const lv = N(96, (i) => { const q9 = mulberry32(i * 7 + 5), r1 = q9(), r2 = q9(), r3 = q9(), sp = 1 + (i % 2), a = TAU * (sp * t + r2), rr = 150 + 175 * r1, h = Y + 150 - fr(r3 + t) * 430; const k = fr(r3 + t); return {x: X + cos(a) * rr * sqrt(max(0.1, 1 - pow((h - Y) / RR, 2))), y: h + sin(a) * 42, z: sin(a), s: 1.05 + 0.4 * sin(a), r: a * 2 + i, f: cos(TAU * (3 * t + r1)), o: sin(PI * k), k: i % 5}; }); const dl = (l) => ga(c, l.o * (0.55 + 0.45 * (l.z + 1) / 2), () => at(c, l.x, l.y, l.r, [l.s, l.s * (0.25 + 0.75 * abs(l.f))], () => { if (l.k === 4) { C(c, 0, 0, 7, '#ffe08a'); C(c, -2, -2, 2.5, '#fff'); return; } leaf(c, -20, 0, 0, 40, 15, l.f > 0 ? ['#4fb35a', '#8fd66a', '#2f8a50', '#b9e67a'][l.k] : '#a5d98a', al('#f4ffe0', 0.9)); })); lv.filter((l) => l.z < 0).forEach(dl);
    // rumah kaca mini 3D
    const w = 1, h = 0.72, d = 0.72, rf = 0.52, cy = cos(ry), sy = sin(ry), rx = -0.2, pj = (x, y, z) => { const a = x * cy + z * sy, b = -x * sy + z * cy, yy = y * cos(rx) - b * sin(rx) * -1, zz = y * sin(rx) + b, p = 7 / (7 - b); return [X + a * 158 * p, Y + 236 - yy * 158 * p + b * 26 * 0, b]; }; const pg = (a, k, o, lw) => P(c, a.map((q) => pj(...q)), k, o, lw); const wl = [[[-w, 0, d], [w, 0, d], [w, h, d], [-w, h, d]], [[w, 0, d], [w, 0, -d], [w, h, -d], [w, h + rf, 0], [w, h, d]], [[w, 0, -d], [-w, 0, -d], [-w, h, -d], [w, h, -d]], [[-w, 0, -d], [-w, 0, d], [-w, h, d], [-w, h + rf, 0], [-w, h, -d]]], nm = [[0, 1], [1, 0], [0, -1], [-1, 0]], rfp = [[[-w - 0.07, h - 0.04, d + 0.07], [w + 0.07, h - 0.04, d + 0.07], [w + 0.07, h + rf, 0], [-w - 0.07, h + rf, 0]], [[w + 0.07, h - 0.04, -d - 0.07], [-w - 0.07, h - 0.04, -d - 0.07], [-w - 0.07, h + rf, 0], [w + 0.07, h + rf, 0]]]; const fz = nm.map(([a, b]) => -a * sy + b * cy); const BRS = '#c9973f'; const bar = (p, q, lw = 6) => { const a = pj(...p), b = pj(...q); L(c, a[0], a[1], b[0], b[1], '#7a5418', lw + 2); L(c, a[0], a[1], b[0], b[1], BRS, lw); L(c, a[0] - 1, a[1] - 1, b[0] - 1, b[1] - 1, al('#fff0b9', 0.8), lw * 0.3); };
    pg([[-w - 0.1, 0, -d - 0.1], [w + 0.1, 0, -d - 0.1], [w + 0.1, 0, d + 0.1], [-w - 0.1, 0, d + 0.1]], '#b5835a', '#7a5233', 4); [0, 1, 2, 3].filter((i) => fz[i] <= 0).forEach((i) => pg(wl[i], al('#fff3c4', 0.6), BRS, 5)); rfp.forEach((p, i) => { if ((i ? -cy : cy) <= 0) pg(p, al('#e9fff4', 0.4), BRS, 5); });
    const pts = []; for (let i = 0; i < 5; i++) for (let j = 0; j < 3; j++) pts.push([-0.76 + i * 0.38, -0.46 + j * 0.46, (i * 2 + j) % 4]); pts.map((p) => [...p, pj(p[0], 0, p[1])]).sort((a, b) => a[3][2] - b[3][2]).forEach(([px, pz, k, [x, y]], i) => { const hh = [64, 92, 52, 78][k], s = 0.05 * wave(t, 2, px * 0.3 + pz); P(c, [[x - 13, y - 15], [x + 13, y - 15], [x + 10, y], [x - 10, y]], '#e08a68'); N(7, (m) => leaf(c, x, y - 13, -PI / 2 + (m - 3) * 0.4 + s, hh * (1 - abs(m - 3) * 0.1), 10, ['#2f9a55', '#5fbf5a', '#1f7a48'][m % 3], null)); if (k % 2) N(4, (m) => ball(c, x + (m - 1.5) * 12, y - 40 - (m % 2) * 20, 7, m % 2 ? '#f2545a' : '#f7a84a')); });
    N(3, (i) => { const [x, y] = pj(-0.6 + i * 0.6, h + 0.1, 0), on = 0.55 + 0.45 * wave(t, 3, i / 3); glow(c, x, y, 74, '#ffe27a', 0.85 * on); ball(c, x, y, 9, mix('#e9b84a', '#fffbe0', on), 0.6); });
    [0, 1, 2, 3].filter((i) => fz[i] > 0).forEach((i) => { pg(wl[i], al('#e2fff0', 0.2), BRS, 7); const A = wl[i][0], B = wl[i][1]; N(3, (m) => { const u = (m + 1) / 4, x = lp(A[0], B[0], u), z = lp(A[2], B[2], u), top = i % 2 ? h + rf * (1 - abs(z) / d) : h; bar([x, 0, z], [x, top, z], 4.5); }); bar([A[0], h * 0.5, A[2]], [B[0], h * 0.5, B[2]], 4.5); bar([A[0], h, A[2]], [B[0], h, B[2]], 6); bar(A, [A[0], h, A[2]], 8); bar(B, [B[0], h, B[2]], 8); bar(A, B, 9); }); rfp.forEach((p, i) => { if ((i ? -cy : cy) > 0) { pg(p, al('#d9ffec', 0.36), BRS, 7); N(4, (m) => { const u = (m + 1) / 5; bar([lp(p[0][0], p[1][0], u), p[0][1], p[0][2]], [lp(p[0][0], p[1][0], u), p[2][1], 0], 4); }); const e = [0.28, 0.36].map((u) => [[lp(p[0][0], p[1][0], u), p[0][1], p[0][2]], [lp(p[0][0], p[1][0], u), p[2][1], 0]]); P(c, [pj(...e[0][0]), pj(...e[1][0]), pj(...e[1][1]), pj(...e[0][1])], al('#fff', 0.55)); } }); bar([-w - 0.07, h + rf, 0], [w + 0.07, h + rf, 0], 9); [-1, 1].forEach((s) => { const [x, y] = pj(s * (w + 0.07), h + rf + 0.06, 0); ball(c, x, y, 9, BRS, 0.7); });
    lv.filter((l) => l.z >= 0).forEach(dl);
    c.fillStyle = RG(c, X, Y, RR, al('#0f4a38', 0), [0.72, al('#0f4a38', 0)], [0.93, al('#0f4a38', 0.34)], [1, al('#0a3428', 0.72)]); c.fillRect(X - RR, Y - RR, RR * 2, RR * 2); });
  // kilau kaca
  c.save(); c.beginPath(); c.arc(X, Y, RR - 30, PI * 1.06, PI * 1.42); c.arc(X + 32, Y + 30, RR - 40, PI * 1.41, PI * 1.07, true); c.closePath(); pt(c, al('#ffffff', 0.72)); E(c, X + 190, Y - 236, 46, 21, al('#fff', 0.75), null, 0, 0.66); c.beginPath(); c.arc(X, Y, RR - 20, PI * 0.1, PI * 0.36); pt(c, null, al('#fff', 0.34), 13); c.restore(); C(c, X, Y, RR, null, al('#ffffff', 0.7), 4);
  // tapak loyang
  const brs = (x0, x1) => LG(c, x0, 0, x1, 0, '#7a5016', '#e9bd5f', '#fff0bd', '#d09a3f', '#8a5c1c', '#c9933c', '#6a4412'); const ring = (y, r, h, e = 0.16) => { c.beginPath(); c.ellipse(X, y, r, r * e, 0, 0, PI); c.lineTo(X - r, y - h); c.ellipse(X, y - h, r, r * e, 0, PI, 0, true); c.lineTo(X + r, y); c.closePath(); pt(c, brs(X - r, X + r)); }; c.beginPath(); c.moveTo(X - 236, 760); c.bezierCurveTo(X - 236, 850, X - 300, 870, X - 316, 950); c.ellipse(X, 950, 316, 46, 0, PI, 0, true); c.bezierCurveTo(X + 300, 870, X + 236, 850, X + 236, 760); c.ellipse(X, 760, 236, 36, 0, 0, PI); c.closePath(); pt(c, LG(c, X - 310, 0, X + 310, 0, '#0c3a2c', '#1f7a5a', '#6fd0a4', '#1f7a5a', '#0f4a38', '#2a8a66', '#08291f')); ring(966, 326, 20, 0.14); ring(776, 246, 22, 0.15); c.beginPath(); c.ellipse(X, 754, 246, 37, 0, 0, PI); pt(c, null, al('#fff3c9', 0.7), 3); N(13, (i) => { const a = PI * (i + 0.5) / 13, x = X - cos(a) * 276, y = 856 + sin(a) * 44; ga(c, 0.35 + 0.65 * sin(a), () => { leaf(c, x - 11 * sin(a), y + 7, -0.6, 25 * sin(a) + 3, 7, '#f2cf78', null); leaf(c, x + 11 * sin(a), y + 7, PI + 0.6, 25 * sin(a) + 3, 7, '#d9a748', null); ball(c, x, y - 7, 5, '#ffe7a4', 0.6); }); });
};
export const G0600GreenhouseSnowGlobe = () => <Scene bg={BG} d={DRAW} />;
