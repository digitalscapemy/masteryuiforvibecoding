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
const I = iso(800, 470, 66);
const DRAW = (c, t0) => {
  const t = fr(t0 + 0.5), day = ss(0.12, 0.3, t) * (1 - ss(0.72, 0.9, t)), dk = ss(0.06, 0.2, t) * (1 - ss(0.2, 0.34, t)) + ss(0.68, 0.8, t) * (1 - ss(0.8, 0.94, t)), up = ss(0.16, 0.42, t) * (1 - ss(0.6, 0.86, t)); const N2 = (k, a = 0.68) => mix(mix(k, '#1c3070', a * 0.92 * (1 - day)), '#ff9a5a', 0.22 * dk);
  c.fillStyle = LG(c, 0, 0, W, H, mix(mix('#16234f', '#a9dcf2', day), '#ffb07a', dk * 0.75), mix(mix('#2f4580', '#f4f8ea', day), '#ffd2a4', dk * 0.6)); c.fillRect(0, 0, W, H); N(60, (i) => C(c, fr(i * 0.618) * W, fr(i * 0.377) * 460, 1.5 + (i % 3) * 0.8, al('#fff', (1 - day) * (0.5 + 0.4 * wave(t0, 3, i * 0.19)))));
  // matahari/bulan mengelilingi
  { const a = PI * (t - 0.14) / 0.72 , sx = 1560 - 560 * sin(TAU * (t - 0.5) * 0.5) * 0.4 - 200, sy = 620 - 500 * sin(cl(a, 0, PI)); if (day > 0.01) { glow(c, 1640, sy, 230, '#ffe08a', 0.7 * day); C(c, 1640, sy, 60, mix('#ff8a4a', '#ffd95a', day)); } const mn = 1 - day, my = 170 + 460 * day; if (mn > 0.02) { ga(c, mn, () => { C(c, 1640, my, 48, '#f4f0d6'); C(c, 1622, my - 12, 44, al(mix('#16234f', '#a9dcf2', day), 0.9)); }); } }
  // tanah bersalji
  P(c, [I(-6, -5), I(14, -5), I(14, 9), I(-6, 9)], N2('#f4f7f8', 0.6)); P(c, [I(-6, 9), I(14, 9), I(14, 9, -0.7), I(-6, 9, -0.7)], N2('#a9825a')); P(c, [I(14, -5), I(14, 9), I(14, 9, -0.7), I(14, -5, -0.7)], N2('#8a6644')); N(9, (i) => { const p = N(9, (m) => I(-5.4 + m * 2.35, 6.6 + i * 0.24 + 0.04 * sin(m * 2 + i))); if (i % 2) P(c, p, null, N2('#d3dee4', 0.6), 4, true); });
  // rumah: dinding utara tebal di y=-1, lengkung ke selatan y=4
  const LX = 10.4, WH = 3.1, D2 = 4.6, cv = (u) => [ -0.5 + D2 * u, WH * 1.06 * pow(cos(u * PI / 2), 0.62)]; const X0 = -1; P(c, [I(X0 + 0.3, 4.3), I(X0 + LX + 0.9, 4.3), I(X0 + LX + 1.2, 3), I(X0 + LX + 1.6, -1.4), I(X0 + LX, -1.4)].map(([a, b]) => [a + 6, b + 8]), al('#1a2a50', 0.22)); box(c, I, X0, -1.5, 0, LX, 1, WH + 0.1, N2('#c99a6a'), N2('#7a5436')); P(c, [I(X0, -1.5, WH + 0.1), I(X0 + LX, -1.5, WH + 0.1), I(X0 + LX, -0.5, WH + 0.1), I(X0, -0.5, WH + 0.1)], N2('#ffffff', 0.5));
  // isi dalam: lantai dan tanaman dilihat melalui filem
  const prof = N(13, (i) => cv(i / 12)); P(c, [I(X0, -0.5, 0), I(X0 + LX, -0.5, 0), I(X0 + LX, D2 - 0.5, 0), I(X0, D2 - 0.5, 0)], N2('#8a5f3e')); P(c, [I(X0, -0.5, 0), I(X0 + LX, -0.5, 0), I(X0 + LX, -0.5, WH), I(X0, -0.5, WH)], N2('#e2bd8c')); const gl = 1 - day; N(4, (r) => N(13, (i) => { const [x, y] = I(X0 + 0.5 + i * 0.78, 0.35 + r * 0.95, 0), h = [104, 90, 68, 42][r], s = 0.05 * wave(t0, 2, i * 0.1 + r * 0.2); at(c, x, y, s, 1, () => { L(c, 0, 0, 0, -h, N2('#3f7a3a', 0.45), 4); N(r < 2 ? 5 : 3, (m) => [-1, 1].forEach((d) => leaf(c, 0, -h * (0.24 + m * 0.18), d > 0 ? -0.35 : PI + 0.35, 27, 8.5, N2(['#4f9f4a', '#6fba55', '#3f8a48'][(m + i) % 3], 0.45)))); if (r < 3) N(3, (m) => C(c, (m % 2 ? 9 : -8), -h * (0.28 + m * 0.2), 6.5, N2(['#e8442f', '#f28a3a'][(m + i) % 2], 0.35))); }); }));
  // cahaya hangat malam
  c.save(); c.globalCompositeOperation = 'screen'; N(3, (i) => { const [x, y] = I(X0 + 2 + i * 3.2, 1.2, 1.7); glow(c, x, y, 210, '#ffb04a', 0.34 * gl * (0.85 + 0.15 * wave(t0, 2, i * 0.3))); }); c.restore();
  // filem lutsinar + gegelang besi
  for (let i = 0; i < 12; i++) P(c, [I(X0, ...prof[i]), I(X0 + LX, ...prof[i]), I(X0 + LX, ...prof[i + 1]), I(X0, ...prof[i + 1])], al(mix('#cfe9f6', '#ffffff', 0.35 + 0.4 * sin(i * 0.7 + 1)), 0.2 + 0.1 * day + (i < 3 ? 0.12 : 0))); N(10, (i) => P(c, prof.map((p) => I(X0 + i * LX / 9, ...p)), null, N2('#eef3f5', 0.4), i % 9 ? 3.4 : 6, true)); const gx = fr(t0 * 2) ; { const a = cv(0.25), b = cv(0.55); P(c, [I(X0 + LX * gx, ...a), I(X0 + LX * gx + 0.5, ...a), I(X0 + LX * gx + 0.5, ...b), I(X0 + LX * gx, ...b)], al('#fff', 0.45 * sin(PI * gx) * day)); }
  // dinding hujung kanan
  P(c, [I(X0 + LX, -0.5, 0), ...prof.map((p) => I(X0 + LX, ...p))], N2('#b98a5c'), N2('#7a5436'), 3); P(c, [I(X0 + LX, 0.6, 0), I(X0 + LX, 1.6, 0), I(X0 + LX, 1.6, 1.75), I(X0 + LX, 0.6, 1.75)], N2('#3f7f9a'), N2('#2a4a5a'), 3);
  // tikar jerami: meliputi dari atas hingga u = ue, gulungan di tepi
  const ue = lp(0.985, 0.1, up), nS = 26, mp = N(nS + 1, (i) => cv(i / nS * ue)); for (let i = 0; i < nS; i++) { const a = mp[i], b = mp[i + 1], n = 0.07, s = 0.5 + 0.5 * sin(i * 0.28 + 0.6), k = N2(mix('#b98f46', '#edcc82', s)); P(c, [I(X0 + 0.05, a[0], a[1] + n), I(X0 + LX - 0.05, a[0], a[1] + n), I(X0 + LX - 0.05, b[0], b[1] + n), I(X0 + 0.05, b[0], b[1] + n)], k, k, 1.5); if (i % 2) L(c, ...I(X0 + 0.05, a[0], a[1] + n), ...I(X0 + LX - 0.05, a[0], a[1] + n), N2('#94702f'), 2.2); } N(23, (i) => P(c, mp.map((p) => I(X0 + 0.25 + i * LX / 23, p[0], p[1] + 0.08)), null, al(N2(i % 4 ? '#a37c38' : '#7a5426'), i % 4 ? 0.55 : 0.95), i % 4 ? 2 : 4.5, true));
  const e = cv(ue), rr = 0.16 + 0.34 * up, rc = [e[0] + 0.08, e[1] + rr * 0.7], nx = 20; { const [ax, ay] = I(X0 - 0.1, rc[0], rc[1]), [bx, by] = I(X0 + LX + 0.1, rc[0], rc[1]), R1 = rr * 66 * 0.98, d = hypot(bx - ax, by - ay), px = -(by - ay) / d, py = (bx - ax) / d; P(c, [[ax + px * R1, ay + py * R1], [bx + px * R1, by + py * R1], [bx - px * R1, by - py * R1], [ax - px * R1, ay - py * R1]], LG(c, ax - px * R1, ay - py * R1, ax + px * R1, ay + py * R1, N2('#f6dc9a'), N2('#d9b262'), N2('#7f5f28'))); const ph = ue * 9; N(7, (i) => { const q = fr(i / 7 + ph), v = -cos(PI * q); L(c, ax + px * R1 * v, ay + py * R1 * v, bx + px * R1 * v, by + py * R1 * v, al(N2('#6f5220'), 0.5 * sin(PI * q)), 2.4); }); E(c, bx, by, R1 * 0.72, R1, N2('#d9b262'), N2('#6f5220'), 3, -0.5); N(3, (i) => E(c, bx, by, R1 * 0.72 * (0.25 + i * 0.25), R1 * (0.25 + i * 0.25), null, N2('#8a6628'), 2.4, -0.5)); E(c, ax, ay, R1 * 0.72, R1, null, N2('#6f5220'), 2, -0.5); }
  // cerobong asap nipis + jerami hadapan
  N(10, (i) => { const k = fr(t0 * 2 + i / 10), [x, y] = I(X0 + 1, -1, WH + 0.9); C(c, x + 76 * k * k, y - 170 * k, 10 + 30 * k, al('#ffffff', 0.34 * (1 - k) * ss(0, 0.1, k))); }); box(c, I, X0 + 0.75, -1.25, WH + 0.1, 0.5, 0.5, 0.8, N2('#a8553a'), N2('#6a3020'));
  [[11.3, 5.4], [12.4, 3.6], [-4.4, 5.6], [3.4, 7.6], [12.2, -3.4]].forEach(([x, y], i) => { const [a, b] = I(x, y), h = 120 + i * 14; E(c, a + 14, b + 2, 40, 15, al('#1a2a50', 0.22)); L(c, a, b, a, b - 26, N2('#7a5436'), 10); N(4, (m) => { const yy = b - 20 - m * h * 0.19, w = 46 - m * 10; P(c, [[a - w, yy], [a, yy - h * 0.34], [a + w, yy], [a, yy + 11]], N2('#3f7a5f')); P(c, [[a - w * 0.72, yy - 11], [a, yy - h * 0.34], [a + w * 0.2, yy - h * 0.2], [a - w * 0.1, yy - 15]], N2('#ffffff', 0.5)); }); });
};
export const G0590StrawMatSolarGreenhouse = () => <Scene d={DRAW} />;
