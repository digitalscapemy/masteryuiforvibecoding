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
const IK = '#22282a', GD = '#c99a3c', MS = '#7c9460';
const BG = (c) => { c.fillStyle = LG(c, 0, 0, W, H, '#f4efe2', '#ebe3cf'); c.fillRect(0, 0, W, H); const r = mulberry32(8); const wash = (x, y, sx, sy, k, a, n = 6) => N(n, () => M(c, N(11, (i) => { const e = i / 11 * TAU, q = 0.7 + r() * 0.5; return [x + cos(e) * sx * q, y + sin(e) * sy * q]; }), al(k, a))); C(c, 480, 330, 200, al(GD, 0.28)); C(c, 480, 330, 196, null, GD, 4); wash(300, 800, 620, 110, MS, 0.07); wash(1400, 880, 720, 140, MS, 0.1); N(3, (i) => { const x = 130 + i * 90; for (let y = 0; y < 760; y += 130) { P(c, [[x - 13, y + 5], [x + 13, y + 5], [x + 13, y + 124], [x - 13, y + 124]], al(IK, 0.16 - i * 0.03)); L(c, x - 15, y + 2, x + 15, y + 2, al(IK, 0.35), 3); } N(5, (q) => { const y = 100 + q * 120, d = q % 2 ? 1 : -1; [0, 0.4, -0.35].forEach((a) => leaf(c, x, y, (d > 0 ? 0.3 : PI - 0.3) + a, 100, 11, al(IK, 0.28))); }); });
  const rock = (x, y, sx, sy, sd) => { const q = mulberry32(sd), p = N(9, (i) => { const e = PI + i / 8 * PI; return [x + cos(e) * sx * (0.85 + q() * 0.25), y + sin(e) * sy * (0.8 + q() * 0.3)]; }); P(c, p, LG(c, x - sx, y - sy, x + sx, y, '#a8aaa2', '#5f6560', '#353b3b')); N(10, () => { const a = PI + q() * PI, d = q() * 0.8; L(c, x + cos(a) * sx * d, y + sin(a) * sy * d, x + cos(a) * sx * d + 20 + q() * 40, y + sin(a) * sy * d + 8, al(IK, 0.3), 3); }); P(c, [p[2], p[3], p[4], p[5], p[6], [x + sx * 0.3, y - sy * 0.66], [x, y - sy * 0.74], [x - sx * 0.35, y - sy * 0.6]], al(MS, 0.85)); N(40, () => { const u = q(); C(c, lp(p[2][0], p[6][0], u), lp(p[2][1], p[6][1], u) - sin(u * PI) * sy * 0.22 + q() * 22, 4 + q() * 7, al(q() > 0.5 ? '#93ad72' : '#5f7a48', 0.8)); }); }; rock(1640, 900, 250, 260, 3); rock(760, 930, 170, 120, 9); rock(1830, 960, 200, 170, 12);
  E(c, 1180, 950, 330, 74, '#5f6560'); E(c, 1180, 940, 322, 68, LG(c, 860, 0, 1500, 0, '#b9bab0', '#8a8f88', '#565c5a')); E(c, 1180, 938, 270, 50, LG(c, 900, 0, 1450, 0, '#6f8f92', '#3f5f66', '#2a4248')); };
const DRAW = (c, t) => {
  // isi perlahan -> tumpah -> pulang mengetuk batu
  const f = fr(t * 2), fill = f < 0.62 ? f / 0.62 : 1 - ss(0.66, 0.78, f), tip = f < 0.56 ? -0.3 + 0.03 * fill : f < 0.68 ? lp(-0.27, 0.62, ss(0.56, 0.68, f)) : f < 0.78 ? 0.62 : lp(0.62, -0.3, pow(cl((f - 0.78) / 0.1), 2)), bn = f > 0.88 ? 0.07 * Math.exp(-(f - 0.88) * 40) * abs(cos((f - 0.88) * 90)) : 0, a = tip + bn, PX = 1330, PY = 700;
  const kn = f > 0.88 ? (f - 0.88) / 0.12 : f < 0.04 ? 1 + f / 0.12 : 9; if (kn < 1.3) N(3, (i) => { const k = kn * 0.8 - i * 0.16; if (k > 0 && k < 1) { c.beginPath(); c.arc(1560, 812, 60 + 200 * k, -2.7, -0.3); pt(c, null, al(GD, 0.8 * (1 - k)), 7 * (1 - k) + 1); } });
  // saluran air atas
  const sx0 = 1120, sy0 = 500; R(c, 1640, 360, 34, 420, LG(c, 1640, 0, 1674, 0, '#5f6a48', '#a9b678', '#4a5438'), 8); N(3, (i) => L(c, 1640, 450 + i * 110, 1674, 450 + i * 110, IK, 5)); at(c, 1660, 420, PI - 0.13, 1, () => { R(c, 0, -20, 520, 40, LG(c, 0, -20, 0, 20, '#4a5438', '#b3c080', '#5f6a48'), 12); N(4, (i) => L(c, 110 + i * 120, -21, 110 + i * 120, 21, IK, 5)); E(c, 520, 0, 8, 19, '#2a3020'); });
  const mx = PX - cos(a) * 250 , my = PY - sin(a) * 250 - 10, wx = 1146, wy = 492, ey = min(my, 930); const inn = abs(mx - wx) < 46 && a < 0.1; const end = inn ? my : 930; N(3, (i) => M(c, [[wx + i * 5 - 5, wy], [wx - 4 + i * 4 + 3 * wave(t, 8, i * 0.3), (wy + end) / 2], [wx - 2 + i * 3, end]], null, al(['#8fb4bb', '#ffffff', '#b9d3d8'][i], 0.85), 7, true)); N(8, (i) => { const k = fr(8 * t + i / 8); C(c, wx - 2 + 3 * sin(i * 5), lp(wy, end, k * k), 4, '#ffffff'); });
  // tuang keluar
  const po = win(f, 0.62, 0.67, 0.75, 0.8); if (po > 0.02) { const qx = PX - cos(a) * 262, qy = PY - sin(a) * 262; M(c, [[qx, qy], [qx - 34, qy + 30], [qx - 46, 935]], null, al('#8fb4bb', po), 32 * po, true); M(c, [[qx - 4, qy], [qx - 36, qy + 34], [qx - 48, 935]], null, al('#ffffff', po * 0.8), 12 * po, true); N(14, (i) => { const k = fr(10 * t + i * 0.618), e = -PI * (0.15 + 0.7 * fr(i * 0.377)); C(c, qx - 48 + cos(e) * 90 * k, 935 + sin(e) * 90 * k + 90 * k * k, 6 * (1 - k), al('#ffffff', po)); }); }
  N(5, (i) => { const k = fr(2 * t + i / 5); E(c, 1120, 938, 150 * k, 30 * k, null, al('#dfeef0', 0.8 * (1 - k)), 4); });
  // tiang penyokong
  [PX - 40, PX + 40].forEach((x, i) => { P(c, [[x - 13, PY - 60], [x + 13, PY - 60], [x + 15, 940], [x - 15, 940]], LG(c, x - 13, 0, x + 13, 0, '#3a4038', '#7f8a68', '#2f352c')); }); 
  at(c, PX, PY, a, 1, () => { P(c, [[-256, -31], [246, -31], [246, 31], [-214, 31]], LG(c, 0, -31, 0, 31, '#7f9048', '#c9d68a', '#8fa055', '#4a5a30')); P(c, [[-256, -31], [-214, 31], [-206, 31], [-246, -31]], '#eef0c8'); [-90, 60, 200].forEach((x) => { R(c, x - 7, -35, 14, 70, '#6f7f40', 5); L(c, x + 9, -32, x + 9, 32, al('#eef0c8', 0.8), 4); }); M(c, [[-200, -18], [0, -19], [230, -17]], null, al('#ffffff', 0.5), 6, true); if (fill > 0.05 && a < 0.1) P(c, [[-250, -22], [-250 + 200 * fill, -22], [-250 + 200 * fill, 25], [-218, 25]], al('#8fb4bb', 0.55)); E(c, 246, 0, 10, 31, '#4a5a30'); R(c, -24, -38, 48, 76, GD, 8); N(4, (i) => L(c, -16 + i * 11, -36, -16 + i * 11, 36, '#8a6420', 3)); }); R(c, PX - 62, PY - 12, 124, 24, LG(c, 0, PY - 12, 0, PY + 12, '#a9b678', '#5f6a48'), 12);
  N(5, (i) => { const k = fr(t + i / 5), x = 700 + i * 220 + 50 * sin(TAU * (k + i * 0.3)); leaf(c, x, -30 + 1120 * k, TAU * k + i, 34, 11, i % 2 ? GD : '#b8573a'); });
};
export const G0508DeerScarerFountain = () => <Scene bg={BG} d={DRAW} />;
