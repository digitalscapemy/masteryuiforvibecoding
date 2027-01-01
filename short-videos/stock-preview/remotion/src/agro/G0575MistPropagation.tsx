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
const BG = (c) => { c.fillStyle = LG(c, 0, 0, 0, H, '#eef4ee', '#d5e4d6', '#a9c4ae'); c.fillRect(0, 0, W, H); const r = mulberry32(4); N(46, () => { const x = r() * W, y = 150 + r() * 620; glow(c, x, y, 60 + r() * 170, ['#8fb596', '#bcd6bf', '#f7fbf4', '#9fc4a8'][floor(r() * 4)], 0.3 + r() * 0.2); }); N(24, () => C(c, r() * W, 100 + r() * 560, 16 + r() * 46, al('#ffffff', 0.13))); };
const mkC = (sd) => { const c = mk(420, 620), r = mulberry32(sd); c.translate(210, 600); const sgm = ['#7fa98a', '#9cc2a2', '#6a9678', '#b5d4b6']; M(c, [[0, 0], [-4, -150], [6, -300], [2, -440]], null, '#6f8a5f', 15, true); M(c, [[-3, 0], [-7, -150], [3, -300], [0, -440]], null, '#a9c48f', 5, true); const L2 = (x, y, a, l, w, k) => at(c, x, y, a, 1, () => { M(c, [[0, 0], [l * 0.25, -w * 0.72], [l * 0.6, -w * 0.9], [l, 0], [l * 0.6, w * 0.9], [l * 0.25, w * 0.72]], LG(c, 0, -w, 0, w, sh(k, 0.26), k, sh(k, -0.2))); M(c, [[0, 0], [l * 0.5, -3], [l * 0.95, 0]], null, al('#eaf6e4', 0.75), 4.5, true); N(6, (i) => [-1, 1].forEach((s) => M(c, [[l * (0.14 + i * 0.13), 0], [l * (0.22 + i * 0.13), s * w * 0.4], [l * (0.28 + i * 0.13), s * w * 0.68]], null, al('#eaf6e4', 0.4), 2.2, true))); N(7, () => { const u = 0.15 + r() * 0.7, v = (r() - 0.5) * 1.1, q = 3.5 + r() * 6.5, dx = l * u, dy = v * w; E(c, dx + 1.5, dy + 2.5, q, q * 0.9, al('#2f5a42', 0.35)); C(c, dx, dy, q, RG(c, dx - q * 0.3, dy - q * 0.3, q * 1.3, al('#ffffff', 0.75), al('#d6efe0', 0.45), al('#ffffff', 0.85))); C(c, dx - q * 0.35, dy - q * 0.35, q * 0.24, '#fff'); }); }); [[0, -170, 0.25, 140, 46], [0, -180, PI - 0.25, 150, 46], [3, -290, -0.15, 165, 52], [3, -300, PI + 0.15, 158, 50], [2, -400, -0.62, 142, 44], [2, -405, PI + 0.62, 140, 44], [2, -440, -PI / 2, 120, 34]].forEach(([x, y, a, l, w], i) => L2(x, y, a + (r() - 0.5) * 0.2, l, w, sgm[(i + sd) % 4])); return c.canvas; };
let CP;
const DRAW = (c, t) => {
  CP ??= [mkC(1), mkC(2), mkC(3)]; const pm = (q) => { const k = fr(q * 2); return ss(0.02, 0.14, k) * (1 - ss(0.42, 0.72, k)); }, p = pm(t + 0.42);
  // barisan belakang kabur ringan
  N(8, (i) => { const x = 60 + i * 262; ga(c, 0.42, () => at(c, x, 830, 0.018 * wave(t, 1, i * 0.17), 0.66, () => c.drawImage(CP[i % 3], -210, -600, 420, 620))); }); P(c, [[-10, 800], [W + 10, 800], [W + 10, 900], [-10, 900]], '#8f9f8a'); c.fillStyle = LG(c, 0, 560, 0, 880, al('#e4efe5', 0), al('#e4efe5', 0.55)); c.fillRect(0, 560, W, 330);
  // paip + muncung
  L(c, 0, 92, W, 92, '#7f958a', 24); L(c, 0, 86, W, 86, '#cfe0d6', 7); const NX = [330, 960, 1590]; NX.forEach((x) => { R(c, x - 14, 100, 28, 34, '#5f766a', 5); P(c, [[x - 22, 134], [x + 22, 134], [x + 9, 158], [x - 9, 158]], '#4a5f54'); });
  // kon semburan berdenyut
  NX.forEach((x, n) => { P(c, [[x - 8, 158], [x + 8, 158], [x + 400, 780], [x - 400, 780]], LG(c, 0, 158, 0, 780, al('#ffffff', 0.62 * p), al('#ffffff', 0.05 * p))); N(150, (i) => { const k = fr(4 * t + i * 0.7548 + n * 0.3), a = (fr(i * 0.5698) - 0.5) * 1.15, d = k * 690, px = x + sin(a) * d * 1.05 + 16 * sin(k * 7 + i), py = 158 + cos(a) * d * 0.92 + 40 * k * k; C(c, px, py, 1.5 + (i % 4) * 0.9, al('#ffffff', 0.95 * p * sin(PI * k))); }); });
  // baris depan dalam palam
  const fr3 = [[200, 1.0], [560, 1.12], [960, 1.2], [1370, 1.1], [1730, 1.02]]; fr3.forEach(([x, s], i) => { E(c, x, 966, 126, 22, al('#3f5a48', 0.35)); at(c, x, 948, 0.016 * wave(t, 1, i * 0.2) + 0.012 * p * (i % 2 ? 1 : -1), s, () => c.drawImage(CP[(i + 1) % 3], -210, -600, 420, 620)); });
  // akar di dalam plug lutsinar
  P(c, [[-10, 940], [W + 10, 940], [W + 10, H], [-10, H]], LG(c, 0, 940, 0, H, '#6f8474', '#4f6356')); fr3.forEach(([x], i) => { P(c, [[x - 104, 930], [x + 104, 930], [x + 76, 1100], [x - 76, 1100]], LG(c, x - 100, 0, x + 100, 0, '#8a6a4e', '#a5825f', '#6f5340')); E(c, x, 930, 104, 17, '#b08c68'); N(26, (m) => C(c, x - 90 + fr(m * 0.618) * 180, 936 + fr(m * 0.377) * 130, 2.5 + (m % 3), al(m % 2 ? '#d9bd98' : '#5f4634', 0.8))); N(7, (m) => { const d = (m - 3) * 17, p2 = N(7, (q) => [x + d * (0.3 + q * 0.17) + 6 * sin(q * 1.4 + m), 940 + q * (17 + (m % 3) * 3)]); M(c, p2, null, '#f9f4e6', 4, true); }); R(c, x - 108, 922, 216, 15, al('#dfeae2', 0.55), 7); });
  // titis besar jatuh dari hujung daun
  N(10, (i) => { const k = fr(2 * t + i * 0.618), [x, s] = fr3[i % 5], e = i < 5 ? 1 : -1, x0 = x + e * 150 * s, y0 = 948 - (i % 2 ? 300 : 190) * s + 20, g = ss(0, 0.6, k), f = ss(0.6, 1, k); const y = y0 + 330 * pow(max(0, (k - 0.6) / 0.4), 2), r = 8.5 * g; if (k > 0.97) return; E(c, x0, y + r * 0.3, r, r * (1.15 + 0.4 * f), RG(c, x0 - r * 0.3, y - r * 0.2, r * 1.6, '#ffffff', al('#cfe8da', 0.8), al('#7fb096', 0.9))); C(c, x0 - r * 0.3, y - r * 0.2, r * 0.26, '#fff'); });
  N(4, (i) => { const k = fr(t + i / 4); at(c, lp(-300, W + 300, k), 740 + i * 50, 0, [1, 0.26], () => glow(c, 0, 0, 430, '#ffffff', (0.22 + 0.42 * p) * sin(PI * k))); });
};
export const G0575MistPropagation = () => <Scene bg={BG} d={DRAW} />;
