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
const IK = '#3a4a52';
const BG = (c) => { c.fillStyle = '#f7e7d2'; c.fillRect(0, 0, W, H); N(40, (i) => N(8, (j) => { const x = i * 56 + (j % 2) * 28, y = j * 140 + 20; leaf(c, x, y, -PI / 2, 22, 5, al('#ecd3b4', 0.9)); })); // tingkap
  R(c, 150, 40, 1060, 830, '#b9794a', 12, IK, 7); R(c, 184, 74, 992, 762, LG(c, 0, 74, 0, 836, '#9fd6f2', '#d9f0f4', '#fdf0d0'), 4, IK, 5); clip(c, (q) => q.rect(188, 78, 984, 754), () => { C(c, 980, 210, 62, '#fff2b9'); N(9, (i) => { const x = 180 + i * 120, h = 190 + (i * 83) % 220; R(c, x, 840 - h, 112, h, ['#bcd6de', '#c9dfe2', '#aecbd6'][i % 3], 0, al(IK, 0.5), 3); N(floor(h / 46), (j) => N(3, (m) => R(c, x + 16 + m * 29, 860 - h + j * 44, 16, 22, '#eef6ee', 2))); }); });
  R(c, 110, 862, 1140, 40, '#cf8f5a', 10, IK, 7); R(c, -10, 980, W + 20, 120, '#e0bd92'); L(c, -10, 980, W + 10, 980, IK, 5); N(2, (i) => { const x = i ? 1226 : 112; M(c, [[x - 46, 26], [x + 46, 26], [x + (i ? 66 : 20), 420], [x + (i ? 92 : -10), 900], [x - (i ? -10 : 92), 900], [x - (i ? 20 : 66), 420]], '#f2a07a', IK, 5); N(4, (m) => M(c, [[x - 28 + m * 18, 40], [x - 30 + m * 19, 420], [x - 50 + m * 30, 880]].map(([a, b]) => [a + (i ? 20 : -14) * b / 900, b]), null, al(IK, 0.3), 3, true)); }); R(c, 60, 20, 1240, 17, '#8a5a34', 9, IK, 5); };
const FG = (c) => grain(c, 0.25);
const DRAW = (c, t) => {
  N(2, (i) => { const x = 190 + fr(t + i * 0.5) * 1280 - 150, y = 190 + i * 130; clip(c, (q) => q.rect(188, 78, 984, 754), () => { c.beginPath(); c.arc(x, y, 24, PI / 2, PI * 1.5); c.arc(x + 34, y - 20, 32, PI, 0); c.arc(x + 88, y - 2, 27, -PI / 2, PI / 2); c.closePath(); pt(c, '#ffffff', al(IK, 0.5), 3); }); }); [0.5].forEach((u) => { R(c, 184 + 992 * u - 12, 74, 24, 762, '#b9794a', 0, IK, 5); }); R(c, 184, 420, 992, 20, '#b9794a', 0, IK, 5);
  // tiga lajur x empat botol terbalik
  const CX = [360, 680, 1000], BY = N(4, (j) => 190 + j * 168); CX.forEach((x, k) => { L(c, x - 66, 40, x - 66, 880, al(IK, 0.8), 3); L(c, x + 66, 40, x + 66, 880, al(IK, 0.8), 3); BY.forEach((y, j) => { const sw = 0, kd = (j + k) % 4; at(c, x, y, sw, 1, () => { // badan botol terbalik: lebar atas, muncung bawah
        const bp = [[-58, -44], [58, -44], [60, -6], [56, 34], [34, 64], [14, 82], [13, 104], [-13, 104], [-14, 82], [-34, 64], [-56, 34], [-60, -6]]; M(c, bp, al('#dff4f2', 0.72)); clip(c, (q) => { q.rect(-62, -12, 124, 94); }, () => M(c, [[-58, -12], [58, -12], [60, 0], [56, 34], [34, 62], [12, 80], [-12, 80], [-34, 62], [-56, 34], [-60, 0]], '#9a6844')); N(9, (i) => C(c, -38 + (i * 31) % 78, 2 + (i * 17) % 44, 6, ['#c48a5c', '#7f5234'][i % 2])); N(4, (i) => M(c, [[-16 + i * 11, 2], [-22 + i * 14, 24], [-10 + i * 7, 52]], null, '#f4ead6', 3, true)); M(c, bp, null, IK, 5.5); [-26, 14].forEach((yy) => M(c, [[-59, yy], [0, yy + 9], [59, yy]], null, al(IK, 0.3), 3, true)); M(c, [[-46, -30], [-48, 4], [-40, 34]], null, '#ffffff', 7, true); R(c, -16, 94, 32, 20, ['#e0603f', '#3f8fb0', '#f2b03a', '#5f9a5a'][kd], 5, IK, 4.5);
        // tumbuhan
        const w2 = 0.05 * wave(t, 2, j * 0.13 + k * 0.3); if (kd === 0) N(9, (i) => { const m = i % 2 ? 8 - i : i, a = -PI + 0.2 + m * (PI - 0.4) / 8 + w2, l = 70 - abs(m - 4) * 2; at(c, 0, -14, a, 1, () => { M(c, [[0, -4], [l * 0.5, -17], [l, -7], [l * 1.04, 7], [l * 0.5, 17], [0, 4]], ['#9ad36a', '#b9e386', '#7fc05a'][m % 3], IK, 3.2); L(c, 5, 0, l * 0.85, 0, '#eefad2', 2.6); }); }); else if (kd === 1) { at(c, 0, -14, w2, 1, () => { [-22, 0, 22].forEach((d, q) => { M(c, [[d * 0.4, 0], [d * 0.9, -34], [d * 1.3, -62 + abs(q - 1) * 12]], null, IK, 4, true); N(3, (m) => [-1, 1].forEach((e) => leaf(c, d * (0.5 + m * 0.3), -14 - m * 18, e > 0 ? -0.3 : PI + 0.3, 27, 11, ['#4fa35a', '#6fbd68'][m % 2], IK))); }); }); } else if (kd === 2) { at(c, 0, -14, w2, 1, () => { N(9, (i) => M(c, [[(i - 4) * 5, 0], [(i - 4) * 9, -40], [(i - 4) * 15, -76 + abs(i - 4) * 6]], null, i % 2 ? '#4fa35a' : '#7fc05a', 6, true)); }); } else { at(c, 0, -14, w2, 1, () => { N(5, (i) => { const a = -PI + 0.4 + i * (PI - 0.8) / 4; L(c, 0, 0, cos(a) * 44, sin(a) * 40, IK, 3); [-0.5, 0, 0.5].forEach((d) => leaf(c, cos(a) * 40, sin(a) * 36, a + d, 30, 10, '#6fbd68', IK)); }); [[-34, 6], [30, 10]].forEach(([a, b]) => { L(c, a * 0.5, -8, a * 1.4, b - 8, IK, 3); M(c, [[a * 1.4 - 12, b - 8], [a * 1.4, b - 13], [a * 1.4 + 12, b - 8], [a * 1.4 + 8, b + 8], [a * 1.4, b + 15], [a * 1.4 - 8, b + 8]], '#e8503f', IK, 3.2); }); }); } });
      // titis: dari muncung ke botol berikut, berjujukan ke bawah
      const q = fr(4 * t - j * 0.22 - k * 0.33), y0 = y + 118, y1 = j < 3 ? BY[j + 1] - 24 : 868; if (q < 0.45) { const s = ss(0, 0.45, q); E(c, x, y0 + 5 * s, 5.5 * s, 8 * s, '#3fb0e6', IK, 2.4 * s + 0.1); } else { const f = (q - 0.45) / 0.3; if (f < 1) { const yy = lp(y0 + 5, y1, f * f); M(c, [[x, yy - 14], [x + 6, yy], [x, yy + 7], [x - 6, yy]], '#3fb0e6', IK, 2.4); } else if (f < 1.8) { const g = (f - 1) / 0.8; N(4, (m) => { const a = -PI + 0.5 + m * (PI - 1) / 3; C(c, x + cos(a) * 30 * g, y1 - 4 + sin(a) * 22 * g + 22 * g * g, 3.6 * (1 - g) + 0.4, '#3fb0e6'); }); } } }); });
  // takungan bawah + paip pam ke atas di kanan
  R(c, 284, 862, 792, 62, al('#dff4f2', 0.95), 14, IK, 6); clip(c, (q) => q.roundRect(289, 867, 782, 52, 11), () => M(c, [...N(21, (i) => [280 + i * 40, 884 + 3.5 * sin(i * 0.9 - TAU * 3 * t)]), [1090, 940], [280, 940]], '#7fcdec')); const pp = [[1076, 900], [1136, 900], [1136, 62], [360, 62]]; M2(c, pp, IK, 14); M2(c, pp, '#c9ecf6', 7); const ls = [60, 838, 776], T = 1674; N(20, (i) => { let d = fr(3 * t + i / 20) * T, j = 0; while (j < 2 && d > ls[j]) d -= ls[j++]; const u = d / ls[j]; C(c, lp(pp[j][0], pp[j + 1][0], u), lp(pp[j][1], pp[j + 1][1], u), 3.6, '#2f9fdc'); }); CX.forEach((x, k) => { L(c, x, 62, x, 92, IK, 9); L(c, x, 62, x, 90, '#c9ecf6', 4); const q = fr(4 * t + 0.22 - k * 0.33); if (q < 0.45) E(c, x, 98 + 4 * q, 10 * q, 15 * q, '#3fb0e6'); else if (q < 0.75) { const f = (q - 0.45) / 0.3; E(c, x, lp(102, 162, f * f), 4.6, 7, '#3fb0e6', IK, 2); } });
};
const M2 = (c, p, k, w) => P(c, p, null, k, w, true);
export const G0593BottleWindowFarm = () => <Scene bg={BG} d={DRAW} fg={FG} />;
