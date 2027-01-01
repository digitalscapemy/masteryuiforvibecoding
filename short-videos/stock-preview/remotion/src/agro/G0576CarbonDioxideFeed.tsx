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
const IK = '#24423a';
const BG = (c) => { c.fillStyle = LG(c, 0, 0, 0, H, '#f4fbd9', '#dcf3b4', '#b4de86'); c.fillRect(0, 0, W, H); N(5, (i) => C(c, [200, 620, 1100, 1500, 1850][i], [260, 120, 300, 130, 340][i], [150, 90, 190, 120, 150][i], al('#ffffff', 0.35))); N(12, (i) => leaf(c, i * 180 - 60, 1090, -PI / 2 + 0.3 * sin(i * 2), 420, 80, al('#8fc862', 0.35))); };
const atom = (c, x, y, r, k) => { C(c, x, y, r, k, IK, 5); E(c, x - r * 0.32, y - r * 0.38, r * 0.3, r * 0.17, al('#fff', 0.75), null, 0, -0.6); };
const co2 = (c, x, y, a, s) => at(c, x, y, a, s, () => { [-6, 6].forEach((d) => L(c, -40, d, 40, d, IK, 5)); atom(c, -44, 0, 23, '#f2604a'); atom(c, 44, 0, 23, '#f2604a'); atom(c, 0, 0, 27, '#6f7f88'); });
const o2 = (c, x, y, a, s) => at(c, x, y, a, s, () => { [-5, 5].forEach((d) => L(c, -16, d, 16, d, IK, 5)); atom(c, -19, 0, 21, '#4fb9e6'); atom(c, 19, 0, 21, '#4fb9e6'); });
const LVS = [[330, 560, -0.12, 1.1], [1010, 470, 0.1, 1.25], [1640, 590, -0.06, 1.1]];
const DRAW = (c, t) => {
  LVS.forEach(([x, y, a, s], n) => { M(c, [[x - 210 * s, y + 40], [x - 260 * s, y + 220], [x - 220 * s, 1100]], null, IK, 26, true); M(c, [[x - 210 * s, y + 40], [x - 260 * s, y + 220], [x - 220 * s, 1100]], null, '#6fb044', 16, true); });
  // tiub berlubang
  R(c, -20, 946, W + 40, 66, '#f7fbff', 33, IK, 7); R(c, -20, 956, W + 40, 14, al('#b9cfd9', 0.7), 7); const HL = N(9, (i) => 110 + i * 215); HL.forEach((x) => { E(c, x, 952, 19, 8, IK); }); N(18, (i) => { const k = fr(2 * t + i / 18), x = k * (W + 200) - 100; C(c, x, 986, 7, al('#8fa4ae', 0.8)); });
  // stoma setiap daun
  const ST = []; LVS.forEach(([x, y, a, s], n) => { at(c, x, y + 7 * wave(t, 1, n * 0.33), a + 0.015 * wave(t, 1, n * 0.3), s, () => { M(c, [[-230, 20], [-130, -74], [40, -96], [190, -50], [268, 6], [180, 62], [30, 96], [-130, 80]], '#8fce4f', IK, 8); M(c, [[-216, 18], [-120, -62], [40, -82], [176, -44], [240, 2], [40, -14], [-120, 4]], al('#c4ec86', 0.75)); M(c, [[-230, 20], [-60, 2], [120, 2], [264, 6]], null, '#5f9a34', 8, true); N(5, (i) => [-1, 1].forEach((e) => M(c, [[-140 + i * 72, 4], [-112 + i * 72, e * 34], [-80 + i * 72, e * 58]], null, '#5f9a34', 5, true))); [[-96, 46], [16, 52], [122, 40]].forEach(([sx, sy], i) => { const op = 0.55 + 0.45 * sin(TAU * (3 * t) + i * 2.1 + n); E(c, sx, sy, 21, 5 + 7 * op, IK); M(c, [[sx - 27, sy], [sx, sy - 17 - 5 * op], [sx + 27, sy], [sx, sy - 5 - 6 * op]], '#5fae3a', IK, 4); M(c, [[sx - 27, sy], [sx, sy + 17 + 5 * op], [sx + 27, sy], [sx, sy + 5 + 6 * op]], '#5fae3a', IK, 4); }); const gl = 0.5 + 0.5 * wave(t, 3, n * 0.2); N(3, (i) => { const px = -60 + i * 76; E(c, px, -48, 9, 11, IK); C(c, px - 3, -52, 3, '#fff'); if (i === 1) return; }); M(c, [[-32, -32], [16, -18], [64, -32]], null, '#00000000', 1, true); }); [[-96, 46], [16, 52], [122, 40]].forEach(([sx, sy]) => ST.push([x + sx * s * cos(a) - sy * s * sin(a), y + sy * s * cos(a) + sx * s * sin(a)])); });
  // CO2 naik ke stoma
  N(27, (i) => { const k = fr(2 * t + i * 0.618), [tx, ty] = ST[i % 9], hx = HL[floor((i % 9) / 9 * 9)], e = ss(0.1, 1, k); const x = lp(hx, tx, e) + 36 * sin(k * 7 + i) * sin(PI * k), y = lp(948, ty, k) , s = ss(0, 0.12, k) * (1 - 0.75 * ss(0.84, 1, k)) * 0.72; if (s > 0.03) ga(c, 1 - ss(0.95, 1, k), () => co2(c, x, y, 0.8 * sin(k * 5 + i * 2), s)); });
  // O2 keluar atas daun
  N(24, (i) => { const k = fr(2 * t + i * 0.618 + 0.3), [sx, sy, , s] = LVS[i % 3], x = sx + (fr(i * 0.377) - 0.45) * 360 + 46 * sin(k * 6 + i), y = lp(sy - 80, -70, k); o2(c, x, y, k * 5 + i, 0.72 * ss(0, 0.12, k)); });
  // cahaya kecil
  N(16, (i) => { const k = fr(3 * t + i * 0.618), x = 150 + fr(i * 0.377) * 1660; L(c, x + 60 * (1 - k), 340 * k - 50, x + 60 * (1 - k) - 9, 340 * k - 8, al('#ffd34a', 0.9 * sin(PI * k)), 8); });
};
export const G0576CarbonDioxideFeed = () => <Scene bg={BG} d={DRAW} />;
