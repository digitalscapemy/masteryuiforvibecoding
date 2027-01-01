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
const sP = (c, f, b = 12, y = 7) => shadow(c, 'rgba(20,34,26,0.42)', b, 3, y, f);
const dash = (c, p, k, w = 4) => { c.setLineDash([16, 12]); P(c, p, null, k, w, true); c.setLineDash([]); };
const fz = (c, r, n, x0, y0, w, h, k) => N(n, () => { const x = x0 + r() * w, y = y0 + r() * h, a = r() * 6; L(c, x, y, x + cos(a) * 10, y + sin(a) * 7, al(r() > 0.5 ? '#ffffff' : k, 0.18), 1.6); });
const BG = (c) => { const r = mulberry32(5); c.fillStyle = '#b9d6e6'; c.fillRect(0, 0, W, H); fz(c, r, 2200, 0, 0, W, 480, '#5f8fae'); [[330, 170, 1.1], [820, 110, 0.8], [1420, 190, 1]].forEach(([x, y, s]) => sP(c, () => { [[0, 0, 62], [66, 14, 46], [-70, 16, 44], [20, -30, 48]].forEach(([a, b, d]) => C(c, x + a * s, y + b * s, d * s, '#f4f6f4')); })); sP(c, () => { c.fillStyle = '#4f8fa8'; c.fillRect(-20, 430, W + 40, 300); }, 8, -3); for (let i = 0; i < 6; i++) dash(c, N(50, (q) => [q * 40, 450 + i * 22 + 5 * sin(q * 0.9 + i)]), al('#dff0f2', 0.7), 3.5); fz(c, r, 900, 0, 430, W, 150, '#2f6f88');
  const pat = [['#5fae6a', [[-20, 600], [300, 520], [560, 560], [520, 760], [-20, 800]]], ['#86c46a', [[300, 520], [640, 470], [900, 530], [860, 740], [520, 760], [560, 560]]], ['#3f8f5a', [[640, 470], [1040, 440], [1260, 510], [1200, 730], [860, 740], [900, 530]]], ['#a3c96a', [[1040, 440], [1480, 460], [1700, 530], [1640, 740], [1200, 730], [1260, 510]]], ['#5f9f62', [[1480, 460], [1960, 420], [1960, 760], [1640, 740], [1700, 530]]]]; pat.forEach(([k, p]) => { sP(c, () => P(c, p, k)); fz(c, r, 500, p[0][0], p[0][1] - 40, 440, 280, '#1f5f3a'); dash(c, [...p, p[0]].map(([x, y]) => [x, y + 10]), al('#ffffff', 0.6)); });
  sP(c, () => { R(c, 1380, 400, 220, 120, '#fbf8ee', 6); P(c, [[1360, 412], [1400, 322], [1580, 322], [1620, 412]], '#d9b36a'); R(c, 1540, 290, 34, 50, '#fbf8ee', 4); }); N(9, (i) => L(c, 1404 + i * 22, 326, 1376 + i * 29, 408, al('#a87f3a', 0.6), 3)); R(c, 1470, 446, 42, 74, '#c9432f', 4); [[1408, 444], [1540, 444]].forEach(([x, y]) => R(c, x, y, 36, 34, '#4f8fa8', 4, '#fff', 4)); [[760, 600], [830, 630], [1100, 590]].forEach(([x, y]) => { sP(c, () => { N(6, (i) => C(c, x + cos(i * 1.047) * 20, y + sin(i * 1.047) * 11, 15, '#f6f4ea')); }, 6, 4); E(c, x + 34, y - 4, 12, 9, '#3a3a3c'); [-12, 12].forEach((d) => L(c, x + d, y + 18, x + d, y + 36, '#3a3a3c', 5)); }); };
const FG = (c) => grain(c, 0.3);
const DRAW = (c, t) => {
  t = fr(t + 0.16); const n = 2, f = fr(t * n), SP = 330, mv = ss(0.66, 0.98, f) * SP, GY = 800;
  // rabung siap (kiri), padang rumput (kanan)
  const two = (f2) => { c.save(); c.translate(5, 9); ga(c, 0.28, () => f2('#14281c')); c.restore(); f2(null); };
  two((k) => P(c, [[-20, H], [-20, 726], ...N(50, (i) => [i * 40, 728 + 7 * sin(i * 0.7)]), [W + 20, H]], k ?? '#57a564')); two((k) => P(c, [[-20, H], [-20, GY + 30], [W + 20, GY + 30], [W + 20, H]], k ?? '#5a3a28')); N(90, (i) => { const x = fr(i * 0.618 - (i % 1) + (-(floor(t * n) % 1) - mv / SP) * SP / 1980) * 1980 - 30; }); 
  const ridge = (x, g) => { two((k) => M(c, [[x - 130, GY + 60], [x - 104, GY - 30 * g], [x - 40, GY - 84 * g], [x + 40, GY - 84 * g], [x + 104, GY - 30 * g], [x + 130, GY + 60]], k ?? '#6d4630')); two((k) => M(c, [[x - 112, GY - 16 * g], [x - 44, GY - 72 * g], [x + 44, GY - 72 * g], [x + 112, GY - 16 * g], [x + 60, GY - 34 * g], [x, GY - 42 * g], [x - 60, GY - 34 * g]], k ?? '#4f9f5a')); c.setLineDash([13, 10]); M(c, [[x - 96, GY - 22 * g], [x - 40, GY - 62 * g], [x + 40, GY - 62 * g], [x + 96, GY - 22 * g]], null, al('#dff0c4', 0.8), 3.5, true); c.setLineDash([]); };
  for (let i = 0; i < 4; i++) { const x = 560 - i * SP - mv; ridge(x, 1); if (i > 0 || mv > 0) { const g = i > 0 ? 1 : mv / SP, G2 = max(0.02, (i - 1 + mv / SP + 0.6) / 3.6); N(3, (q) => [-1, 1].forEach((s) => two((k) => leaf(c, x - 50 + q * 50, GY - 78, -PI / 2 + s * 0.7 + 0.05 * wave(t, 2, q * 0.2), 74 * G2 * 1.5, 20 * G2 * 1.4, k ?? (s > 0 ? '#7fc46a' : '#5fae5a'))))); } }
  // rumput belum digali di kanan
  const gx = 1010 - mv + (f > 0.66 ? 0 : 0); const edge = f < 0.2 ? 1010 : f < 0.66 ? 1010 + 0 : 1340 - mv; two((k) => P(c, [[edge, GY - 12], [W + 40, GY - 12], [W + 40, GY + 34], [edge, GY + 34]], k ?? '#5fae5a')); c.setLineDash([16, 12]); c.lineDashOffset = mv; L(c, edge, GY, W + 40, GY, al('#dff0c4', 0.8), 3.5); c.setLineDash([]); if (f < 0.2 || f >= 0.66) { } N(26, (i) => { const x = 1030 - mv + i * 66, o = i < 5 && f < 0.66 ? 1 - ss(0.14, 0.24, f) : 1; if (x > edge + 10 && o > 0.02) N(3, (q) => leaf(c, x, GY - 8, -PI / 2 + (q - 1) * 0.4, 28 * o, 5 * o, '#8fcf6a')); });
  // sod dilipat: engsel di x=890.. dari (1010..1340)->terbalik ke atas rabung baru pada 890
  const tn = ss(0.24, 0.58, f), sodX = 1010 - mv; if (f < 0.66) { two((k) => { at(c, 1010, GY - 6, -PI * tn * 0.985, 1, () => { R(c, 0, tn > 0.5 ? -40 : -8, 210, 48, k ?? '#6d4630', 8); R(c, 0, tn > 0.5 ? -40 + 0 : -12, 210, 17, k ?? '#5fae5a', 7); }); }); two((k) => P(c, [[1010, GY + 34], [1010 + 220 * ss(0.2, 0.5, f), GY + 34], [1010 + 220 * ss(0.2, 0.5, f) - 30, GY + 90], [1030, GY + 90]], k ?? '#3f281c')); } if (f < 0.66) ridge(890, 0.02 + 0.98 * ss(0.42, 0.64, f)); else ridge(890 - mv, 1);
  // loy: bilah panjang sempit, tangkai kayu
  const dig = win(f, 0.04, 0.2, 0.5, 0.64), x0 = lp(1230, 1230, 0) - 0, rot = lp(0.28, -0.62, tn) * (1 - ss(0.6, 0.72, f)) + 0.28 * ss(0.6, 0.72, f), lx = lp(1236, 1150, tn) * (1 - ss(0.62, 0.76, f)) + 1236 * ss(0.62, 0.76, f), ly = GY - 110 + 130 * dig; two((k) => at(c, lx, ly, rot, 1, () => { P(c, [[-17, 0], [17, 0], [14, 120], [0, 134], [-14, 120]], k ?? '#9fb0b8'); P(c, [[-22, -150], [24, -150], [20, 8], [-18, 8]], k ?? '#a8703c'); R(c, -14, -480, 27, 350, k ?? '#c98f54', 12); R(c, 20, -62, 54, 20, k ?? '#a8703c', 7); if (!k) { L(c, -6, -470, -6, -150, '#e3b47c', 5); c.setLineDash([11, 9]); L(c, 7, -466, 7, -20, al('#fff3dc', 0.75), 3); c.setLineDash([]); } }));
};
export const G0512LoyLazyBeds = () => <Scene bg={BG} d={DRAW} fg={FG} />;
