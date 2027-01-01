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
const BG = (c) => { c.fillStyle = LG(c, 0, 0, 0, 840, '#2a1748', '#6a2f6a', '#c9555a', '#f79a4a', '#ffd08a'); c.fillRect(0, 0, W, H); const r = mulberry32(6); N(70, () => C(c, r() * W, r() * 360, 0.8 + r() * 1.8, al('#fff', 0.3 + r() * 0.5))); C(c, 960, 800, 210, '#ffe2a0'); C(c, 960, 800, 300, al('#ffe2a0', 0.25)); N(5, (i) => R(c, 700, 660 + i * 34, 520, 4 + i * 3, '#f9a85a')); P(c, [[-10, 760], [150, 756], [176, 610], [330, 600], [352, 690], [430, 700], [460, 770], [700, 790], [1300, 790], [1420, 740], [1440, 560], [1480, 548], [1660, 552], [1686, 700], [1780, 706], [1800, 770], [1930, 776], [1930, 900], [-10, 900]], '#7a2f5a'); P(c, [[-10, 840], [600, 824], [1300, 832], [1930, 818], [1930, 1090], [-10, 1090]], '#3f1a3f'); };
const FG = (c) => { const K = '#1f0d26'; N(9, (i) => { const x = 40 + i * 230; P(c, [[x - 15, 1090], [x - 13, 838], [x - 2, 826], [x + 13, 840], [x + 15, 1090]], K); }); [878, 942, 1006].forEach((y, j) => M(c, N(11, (i) => [i * 200 - 40, y + 5 * sin(i * 2.1 + j * 2)]), null, K, 17, true)); [[1790, 1.0], [150, 0.8]].forEach(([x, s]) => at(c, x, 850, 0, s, () => { const g = (p, w) => M(c, p, null, K, w, true); g([[0, 60], [0, -160]], 46); g([[0, -20], [-62, -24], [-66, -60], [-64, -104]], 30); g([[0, -50], [56, -54], [62, -84], [60, -136]], 28); })); grain(c, 0.35); };
const DRAW = (c, t) => {
  // gelung 3D: normal berayun antara mendatar dan tegak; tali berpusing
  const X = 960, tl = 0.5 - 0.5 * cos(TAU * t), ti = lp(0.28, 1.0, ss(0.1, 0.9, tl)), Y = lp(300, 385, tl), R0 = 275 + 26 * wave(t, 2), yaw = 0.34 * wave(t, 1, 0.1), sp = TAU * 6 * t;
  const pt3 = (a) => { const wob = 1 + 0.045 * sin(3 * a - sp * 1) + 0.02 * sin(5 * a + sp * 1), x = cos(a) * R0 * wob, y = sin(a) * R0 * wob * ti + 15 * sin(2 * a - sp) * (1 - ti); return [X + x * cos(yaw) - y * sin(yaw) * 0.6, Y + y * cos(yaw) + x * sin(yaw) * 0.55, sin(a)]; };
  // jejak cahaya
  N(5, (k) => { const s = 1 + (k + 1) * 0.07, p = N(64, (i) => { const [x, y] = pt3(i * TAU / 64 - 0.0); return [X + (x - X) * s, Y + (y - Y) * s]; }); M(c, p, null, al(['#ffd08a', '#f79a4a', '#e0607a', '#a04a9a', '#6a3a8a'][k], 0.4 - k * 0.065), 9 - k); });
  N(3, (j) => { const a0 = sp * 0.5 + j * TAU / 3; M(c, N(16, (i) => { const a = a0 - i * 0.055, [x, y] = pt3(a), s = 1.045; return [X + (x - X) * s, Y + (y - Y) * s]; }), null, al('#fff2c9', 0.55), 5, true); });
  // tali: lilitan
  const rope = (p, w, cyc, closed) => { M(c, p, null, '#3a1a20', w + 9, !closed); M(c, p, null, '#e0a860', w, !closed); const n = p.length; for (let i = 0; i < (closed ? n : n - 1); i++) { const a = p[i], b = p[(i + 1) % n], d = hypot(b[0] - a[0], b[1] - a[1]), ang = atan2(b[1] - a[1], b[0] - a[0]), m = (a[0] + b[0]) / 2, mm = (a[1] + b[1]) / 2; at(c, m, mm, ang + 0.75, 1, () => { L(c, -w * 0.52, 0, w * 0.52, 0, '#8a5226', w * 0.17); L(c, -w * 0.42, -w * 0.2, w * 0.42, -w * 0.2, '#ffe0a8', w * 0.13); }); } };
  const NL = 132, sh0 = (sp / (TAU / NL)) % 1, lp3 = N(NL, (i) => pt3((i + sh0) * TAU / NL)); rope(lp3, 15, 0, true);
  // simpul + tali panjang ke bawah (melepasi pagar)
  const ha = PI / 2 + 0.5 * wave(t, 1, 0.25), h = pt3(ha), end = [1010 + 26 * wave(t, 1), 1110], ctl = N(46, (i) => { const u = i / 45, w = sin(u * 9 - TAU * 3 * t) * 34 * sin(PI * u); return [lp(h[0], end[0], u * u * (3 - 2 * u)) + w, lp(h[1], end[1], u)]; }); rope(ctl, 15, 0, false); at(c, h[0], h[1], yaw, 1, () => { N(4, (i) => { R(c, -25 + i * 12, -17, 13, 34, '#3a1a20', 6); R(c, -23 + i * 12, -14, 9, 28, '#f2c27a', 5); }); });
  // debu
  N(34, (i) => { const k = fr(t * 2 + i * 0.618), x = 960 + (fr(i * 0.377) - 0.5) * 900, y = 900 - 230 * k; C(c, x + 20 * sin(k * 5 + i), y, 2 + (i % 3) * 1.3, al('#ffd9a0', 0.6 * sin(PI * k))); });
};
export const G0546LassoLoop = () => <Scene bg={BG} d={DRAW} fg={FG} />;
