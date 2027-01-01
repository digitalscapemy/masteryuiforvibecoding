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
const IK = '#2a3034', JD = '#7fb5a0', PA = '#f6f1e2';
const BG = (c) => { c.fillStyle = PA; c.fillRect(0, 0, W, H); const r = mulberry32(9); N(5, (i) => N(5, () => M(c, N(10, (m) => { const e = m / 10 * TAU, q = 0.7 + r() * 0.5; return [260 + i * 360 + cos(e) * 260 * q, 360 + sin(i * 2) * 50 + sin(e) * 90 * q]; }), al(i % 2 ? JD : '#b9c9c4', 0.07)))); N(3, (j) => { const g = N(65, (i) => [i * 30, 470 + j * 46 - (70 - j * 18) * pow(abs(sin(i * 0.07 + j * 1.3)), 2)]); P(c, [[-10, 720], ...g, [W + 10, 720]], al(['#cfdcd6', '#b3cbc0', '#98bba9'][j], 0.75)); M(c, g, null, al(IK, 0.35), 2.5, true); });
  // tebing tinggi kiri + sawah
  P(c, [[0, 560], [700, 566], [780, 600], [900, 760], [960, 900], [960, H], [0, H]], '#d9cfae', IK, 5); N(70, () => { const x = r() * 880, y = 590 + r() * 470; if (y < 570 + max(0, x - 700) * 1.5) return; L(c, x, y, x + 14 + r() * 30, y + 8, al(IK, 0.3), 3); }); P(c, [[0, 560], [690, 566], [650, 610], [0, 612]], JD, IK, 4); N(40, (i) => { const x = 14 + i * 17, y = 568 + (i % 3) * 15; N(3, (q) => L(c, x, y, x + (q - 1) * 7, y - 26, '#3f7a5f', 3.5)); });
  // air terusan
  P(c, [[850, 716], [W, 712], [W, H], [960, H]], '#a9cfc6'); L(c, 850, 716, W, 712, al(IK, 0.4), 3); N(3, (q) => { const x = 1640 + q * 90; }); M(c, [[1700, 830], [1690, 640], [1740, 440], [1710, 330]], null, IK, 32, true); M(c, [[1696, 830], [1686, 640], [1736, 440], [1706, 330]], null, '#8a7a66', 20, true); P(c, [[1600, 812], [1700, 796], [1830, 800], [1930, 790], [1930, 850], [1610, 840]], '#c9bf9c', IK, 4); };
const DRAW = (c, t) => {
  N(22, (i) => { const y = 850 + i * 10.5, w = 30 + i * 5, x = 960 + fr(i * 0.618 + 0.02 * wave(t, 2, i * 0.1)) * 1000; c.beginPath(); c.moveTo(x - w, y); c.quadraticCurveTo(x, y - 6, x + w, y); pt(c, null, al(i % 2 ? '#ffffff' : IK, 0.5), 3); });
  // dahan willow
  N(13, (i) => { const x = 1520 + i * 32, y0 = 300 + abs(i - 6) * 13, l = 230 + (i * 47) % 130, p = N(7, (m) => [x + 20 * wave(t, 1, m * 0.06 - i * 0.03) * (m / 6) ** 1.5 + 14 * (m / 6), y0 + l * m / 6]); M(c, [[1716, 340], [(x + 1716) / 2, 270], [x, y0]], null, IK, 4, true); M(c, p, null, '#5f8f74', 3, true); N(9, (m) => { const u = 0.1 + m * 0.1, j = min(5, floor(u * 6)), f = u * 6 - j, q = [lp(p[j][0], p[j + 1][0], f), lp(p[j][1], p[j + 1][1], f)]; leaf(c, q[0], q[1], PI / 2 + (m % 2 ? 0.55 : -0.55), 32, 5, '#6fa586'); }); });
  // palung condong: bawah (1360,900) ke atas (620,520)
  const A = [1370, 905], B = [600, 500], an = atan2(B[1] - A[1], B[0] - A[0]), ln = hypot(B[0] - A[0], B[1] - A[1]), rr = 52; [[820, 640, 800], [1120, 790, 1000]].forEach(([x, y, b]) => { [-1, 1].forEach((s) => { L(c, x, y, x + s * 46, b + 60, IK, 17); L(c, x, y, x + s * 46, b + 60, '#b98f5a', 9); }); });
  at(c, A[0], A[1], an, [1, -1], () => { // koordinat: x naik sepanjang palung, y ke atas(normal)
    R(c, -40, -34, ln + 60, 46, '#d9b37c', 6, IK, 6); R(c, -30, -24, ln + 40, 26, JD); N(7, (i) => { const x = fr(i / 7 + 3 * t) * ln; L(c, x - 50, -6, x, -6, '#ffffff', 4); });
    const LN2 = ln * 2 + TAU * rr, PN = 32, st = LN2 / PN, pos = (s) => { s = ((s % LN2) + LN2) % LN2; if (s < ln) return [s, -8, 0]; s -= ln; if (s < PI * rr) { const e = -PI / 2 + s / rr; return [ln + cos(e) * rr, rr - 8 + sin(e) * rr, s / rr]; } s -= PI * rr; if (s < ln) return [ln - s, rr * 2 - 8, PI]; s -= ln; const e = PI / 2 + s / rr; return [cos(e) * rr, rr - 8 + sin(e) * rr, PI + s / rr]; };
    [[0, 0], [ln, 0]].forEach(([x]) => { C(c, x, rr - 8, rr - 12, '#c98f4f', IK, 6); N(6, (i) => at(c, x, rr - 8, Math.round((8 * st) / rr / (TAU / 6)) * (TAU / 6) * t + i * 1.047, 1, () => { R(c, 10, -6, rr - 4, 12, '#b9783a', 3, IK, 4); })); C(c, x, rr - 8, 12, IK); });
    N(PN, (i) => { const [x, y, a] = pos(i * st + 8 * st * t), [x2, y2] = pos((i + 1) * st + 8 * st * t); L(c, x, y + 4, x2, y2 + 4, IK, 9); L(c, x, y + 4, x2, y2 + 4, '#d9a25c', 4); at(c, x, y, a, 1, () => { R(c, -6, -20, 11, 34, '#e0b878', 2, IK, 4); }); });
    R(c, -40, 8, ln + 60, 12, '#c98f4f', 4, IK, 5); });
  // curahan di atas
  const px = B[0] - 26, py = B[1] + 8; N(4, (i) => M(c, [[px + 16, py - 4 + i * 5], [px - 30 - i * 7, py + 14], [px - 54 - i * 7 + 3 * wave(t, 8, i * 0.2), 590]], null, i % 2 ? '#ffffff' : '#8fc4b4', 9, true)); N(12, (i) => { const k = fr(6 * t + i * 0.618), e = -PI * (0.1 + 0.8 * fr(i * 0.377)); C(c, px - 64 + cos(e) * 60 * k, 590 + sin(e) * 60 * k + 50 * k * k, 6 * (1 - k), '#ffffff'); }); N(3, (i) => { const k = fr(2 * t + i / 3); E(c, px - 90, 592, 150 * k, 15 * k, null, al('#ffffff', 1 - k), 4); });
  // gandar engkol kaki di atas
  const gx = B[0] + 20, gy = B[1] - 52; L(c, gx - 190, gy - 30, gx + 190, gy + 30, IK, 19); L(c, gx - 190, gy - 30, gx + 190, gy + 30, '#c98f4f', 10); [-150, -80, 90, 160].forEach((d, i) => { const e = TAU * 2 * t + i * 1.57, x = gx + d, y = gy + d * 0.158; L(c, x, y, x + cos(e) * 34, y + sin(e) * 40, IK, 13); L(c, x, y, x + cos(e) * 34, y + sin(e) * 40, '#b98f5a', 6); R(c, x + cos(e) * 34 - 17, y + sin(e) * 40 - 9, 34, 18, '#e0b878', 6, IK, 4); }); [-196, 196].forEach((d) => { const x = gx + d, y = gy + d * 0.158; L(c, x, y - 190, x, y + (d < 0 ? 130 : 120), IK, 17); L(c, x, y - 190, x, y + (d < 0 ? 130 : 120), '#b98f5a', 9); }); L(c, gx - 196, gy - 190, gx + 196, gy - 128, IK, 16); L(c, gx - 196, gy - 190, gx + 196, gy - 128, '#d9a25c', 8);
};
const FG = (c) => grain(c, 0.3);
export const G0511DragonBonePump = () => <Scene bg={BG} d={DRAW} fg={FG} />;
