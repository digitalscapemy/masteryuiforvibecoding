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
const OR = '#f27b2c', BK = '#1d1b1c', TN = '#e9d3a8';
const BG = (c) => { c.fillStyle = TN; c.fillRect(0, 0, W, H); C(c, 1500, 260, 150, '#f6e6c4'); c.fillStyle = '#f0deb8'; for (let i = 0; i < 12; i++) P(c, [[i * 200 - 200, 560], [i * 200 - 60, 560], [i * 200 + 240, 0], [i * 200 + 100, 0]], al('#f6e6c4', 0.5)); c.fillStyle = '#a8643a'; c.fillRect(0, 900, W, 200); c.fillStyle = '#7f4526'; c.fillRect(0, 960, W, 200); };
const WH = [[430, 690, 190], [700, 800, 80], [890, 800, 80], [1080, 800, 80], [1300, 540, 250]];
const PTH = (() => { const o = []; const seg = (a, b) => { const n = Math.ceil(hypot(b[0] - a[0], b[1] - a[1]) / 4); N(n, (i) => o.push([lp(a[0], b[0], i / n), lp(a[1], b[1], i / n)])); }; const arc = (cx, cy, r, a0, a1) => { const n = Math.ceil(abs(a1 - a0) * r / 4); N(n, (i) => { const a = lp(a0, a1, i / n); o.push([cx + cos(a) * r, cy + sin(a) * r]); }); };
  const [x1, y1, r1] = WH[0], [x2, y2, r2] = WH[4], d = atan2(y2 - y1, x2 - x1), D = hypot(x2 - x1, y2 - y1), q = Math.acos((r1 - r2) / D), aT = d - q; // tangen atas
  arc(x1, y1, r1, PI / 2, PI * 2 + aT); seg([x1 + cos(aT) * r1, y1 + sin(aT) * r1], [x2 + cos(aT) * r2, y2 + sin(aT) * r2]); const b0 = [1080, 880], ang = (() => { const dx = x2 - 1080, dy = y2 - 800, DD = hypot(dx, dy), d2 = atan2(dy, dx), q2 = Math.acos((80 - r2) / DD); return d2 + q2; })(); arc(x2, y2, r2, aT, ang); seg([x2 + cos(ang) * r2, y2 + sin(ang) * r2], [1080 + cos(ang) * 80, 800 + sin(ang) * 80]); arc(1080, 800, 80, ang, PI / 2); seg(b0, [x1, y1 + r1]); const cl2 = [...o, o[0]], L0 = [0]; for (let i = 1; i < cl2.length; i++) L0.push(L0[i - 1] + hypot(cl2[i][0] - cl2[i - 1][0], cl2[i][1] - cl2[i - 1][1])); const T = L0[L0.length - 1], n = 46; return {at: (s) => { s = ((s % T) + T) % T; let lo = 0, hi = L0.length - 1; while (hi - lo > 1) { const m = (lo + hi) >> 1; if (L0[m] <= s) lo = m; else hi = m; } const k = (s - L0[lo]) / (L0[hi] - L0[lo] || 1), a = cl2[lo], b = cl2[hi]; return [lp(a[0], b[0], k), lp(a[1], b[1], k), atan2(b[1] - a[1], b[0] - a[0])]; }, T, n, pts: o}; })();
const DRAW = (c, t) => {
  const lug = PTH.T / PTH.n, K = 12, s0 = -fr(t) * K * lug; const gs = K * lug; // tanah bergerak ikut trek
  N(30, (i) => { const x = fr(i / 30 - t * 2 * 0 - t * K * lug / 2400) * 2400 - 200; }); const gp = 2 * gs; N(26, (i) => { const x = W + 120 - fr(i / 26 + t * (gs / (gs)) ) * (W + 240); R(c, x, 925 + (i * 37) % 120, 50 + (i % 4) * 24, 13, i % 3 ? '#c9824f' : '#5f3018', 7); }); N(8, (i) => { const x = W + 200 - fr(i / 8 + t) * (W + 400); P(c, [[x - 40, 900], [x - 16, 878], [x + 20, 872], [x + 46, 900]], '#a8643a'); });
  E(c, 860, 905, 760, 20, al(BK, 0.3));
  // rangka
  P(c, [[430, 660], [1300, 480], [1340, 560], [1110, 760], [640, 790], [430, 730]], OR); P(c, [[430, 660], [1300, 480], [1310, 502], [436, 684]], '#ffb077'); [[620, 712, 24], [860, 690, 30], [1080, 650, 24]].forEach(([x, y, r]) => { C(c, x, y, r, BK); C(c, x, y, r * 0.5, OR); });
  // trek
  P(c, PTH.pts.filter((_, i) => i % 3 === 0), null, BK, 46); N(PTH.n, (i) => { const [x, y, a] = PTH.at(i * lug + s0); at(c, x, y, a, 1, () => { P(c, [[-20, -18], [20, -18], [15, -46], [-9, -46]].map(([p, q]) => [p, -q]), BK); P(c, [[-8, 34], [10, 34], [8, 42], [-5, 42]], '#4a4648'); R(c, -7, -46, 14, 26, BK, 5); }); }); P(c, PTH.pts.filter((_, i) => i % 3 === 0), null, '#4a4648', 6);
  WH.forEach(([x, y, r], i) => { const a = -fr(0) + -(fr(t) * gs) / r * 1; const q = i === 0 ? 8 : i === 4 ? 10 : 5, turns = Math.round(gs / r / (TAU / q)) * (TAU / q), an = -turns * t; C(c, x, y, r - 24, i === 4 ? OR : '#3a3637'); C(c, x, y, r - 24, null, BK, 7); N(q, (m) => at(c, x, y, an + (m / q) * TAU, 1, () => { if (i === 4) { P(c, [[r * 0.34, -r * 0.1], [r * 0.78, -r * 0.2], [r * 0.78, r * 0.2], [r * 0.34, r * 0.1]], BK); } else if (i === 0) { P(c, [[r * 0.34, -r * 0.1], [r * 0.74, -r * 0.16], [r * 0.74, r * 0.16], [r * 0.34, r * 0.1]], OR); } else C(c, r * 0.42, 0, r * 0.09, OR); })); C(c, x, y, r * 0.26, TN, BK, 8); C(c, x, y, r * 0.1, BK); });
  // serpihan tanah jatuh di belakang
  N(26, (i) => { const k = fr(3 * t + i * 0.618), x = 246 + (fr(i * 0.377) - 0.5) * 110 - 40 * k, y = 560 + 330 * k * k + 40 * k; P(c, N(5, (m) => [x + cos(m * 1.257 + i + k * 5) * (12 - 4 * k), y + sin(m * 1.257 + i + k * 5) * (10 - 3 * k)]), i % 2 ? '#7f4526' : '#a8643a'); });
};
export const G0482RubberTrackBelt = () => <Scene bg={BG} d={DRAW} />;
