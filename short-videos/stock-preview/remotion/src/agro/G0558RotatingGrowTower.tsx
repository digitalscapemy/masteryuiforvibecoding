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
const BG = (c) => { c.fillStyle = LG(c, 0, 0, 0, 800, '#f7efe9', '#fdf8f4'); c.fillRect(0, 0, W, H); c.fillStyle = LG(c, 0, 800, 0, H, '#f6e7dd', '#ecd5c6'); c.fillRect(0, 800, W, 280); c.fillStyle = LG(c, 0, 740, 0, 860, al('#fdf8f4', 0), '#f8ece4', al('#f6e7dd', 0)); c.fillRect(0, 740, W, 120); glow(c, 480, 300, 760, '#ffffff', 0.8); E(c, 1060, 968, 460, 62, al('#a8745a', 0.22)); E(c, 1000, 962, 320, 40, al('#a8745a', 0.28)); };
const DRAW = (c, t) => {
  const X = 960, a0 = TAU * t / 2, TY = 200, BY = 860, RR = 112, NR = 6, NP = 6; // corak tumbuhan berulang setiap 3 poket -> simetri 2 kali
  // besen
  const cyl = (x, y, r, h, k, e = 0.24) => { c.beginPath(); c.ellipse(x, y, r, r * e, 0, 0, PI); c.lineTo(x - r, y - h); c.ellipse(x, y - h, r, r * e, 0, PI, TAU); c.lineTo(x + r, y); c.closePath(); pt(c, LG(c, x - r, 0, x + r, 0, sh(k, 0.12), sh(k, 0.35), k, sh(k, -0.14), sh(k, -0.28))); E(c, x, y - h, r, r * e, LG(c, x - r, y - h, x + r, y - h, sh(k, 0.5), sh(k, 0.18))); };
  cyl(X, 940, 262, 96, '#f4b295'); E(c, X, 844, 236, 54, '#e29373'); E(c, X, 850, 232, 50, '#a9dbe6'); N(4, (i) => { const k = fr(2 * t + i / 4); E(c, X, 850, 120 + 108 * k, 26 + 23 * k, null, al('#fff', 0.85 * (1 - k)), 4); });
  const pk = []; N(NR, (r) => N(NP, (i) => { const a = a0 + (i + (r % 2) * 0.5) * TAU / NP; pk.push({r, i, a, z: cos(a), x: sin(a), y: TY + 78 + r * 98}); }));
  const plant = ({r, i, a, z, x, y}) => { const kd = (i % 3 + r) % 3, s = 0.84 + 0.2 * z, px = X + x * (RR + 44), py = y - 14, dk = (k) => sh(mix(k, '#f6e7dd', z < 0 ? 0.3 * -z : 0), -0.06 * (x > 0 ? x : 0)); at(c, px, py, x * 0.62 + 0.04 * wave(t, 2, i / 6 * 2 + r * 0.17), s, () => { if (kd === 0) { N(7, (m) => { const q = -PI / 2 + (m - 3) * 0.44, l = 66 - abs(m - 3) * 3; const ex = cos(q) * l, ey = sin(q) * l; L(c, 0, 0, ex * 0.7, ey * 0.7, dk('#6fae5f'), 9); E(c, ex, ey, 27, 16, RG(c, ex - 8, ey - 8, 36, dk('#b5e29a'), dk('#7cc46a'), dk('#4f9a4f')), null, 0, q); }); } else if (kd === 1) { N(9, (m) => { const q = -PI / 2 + (m - 4) * 0.34, l = 50; const ex = cos(q) * l, ey = sin(q) * l - 4; C(c, ex, ey, 21, RG(c, ex - 7, ey - 8, 27, dk('#dff5b0'), dk('#a9db74'), dk('#74b350'))); }); C(c, 0, -30, 24, RG(c, -7, -38, 30, dk('#eefac9'), dk('#bfe78a'), dk('#8cc763'))); } else { N(6, (m) => { const q = -PI / 2 + (m - 2.5) * 0.52, ex = cos(q) * 54, ey = sin(q) * 48; N(3, (w) => { const wx = ex + (w - 1) * 15, wy = ey - (w === 1 ? 11 : 0); C(c, wx, wy, 14, RG(c, wx - 4, wy - 5, 18, dk('#8fd68a'), dk('#4fae66'), dk('#378a50'))); }); }); [[-24, 26], [22, 32], [2, 46]].forEach(([bx, by]) => { L(c, 0, 0, bx, by - 12, dk('#6fae5f'), 5); M(c, [[bx - 14, by - 10], [bx, by - 15], [bx + 14, by - 10], [bx + 9, by + 9], [bx, by + 18], [bx - 9, by + 9]], RG(c, bx - 5, by - 8, 26, dk('#ff9a8f'), dk('#f0503f'), dk('#b8302a'))); }); } }); };
  const pocket = ({x, y, z}) => { const px = X + x * (RR + 8), s = 0.9 + 0.1 * z, w = 50 * max(0.42, abs(z)) + 8; const k = '#fbf5ef'; M(c, [[px - w + x * 22, y - 20], [px + w + x * 22, y - 20], [px + w * 0.8 + x * 8, y + 22], [px + x * 2, y + 48], [px - w * 0.8 + x * 8, y + 22]], LG(c, px - w, y - 30, px + w, y + 40, '#ffffff', '#f4ebe3', '#d6c3b6')); E(c, px + x * 24, y - 21, w * 1.02, 13 * s, '#c9b2a3'); E(c, px + x * 24, y - 18, w * 0.86, 9 * s, '#8a6a58'); };
  const bk = pk.filter((p) => p.z < -0.02).sort((p, q) => p.z - q.z), ft = pk.filter((p) => p.z >= -0.02).sort((p, q) => p.z - q.z); bk.forEach((p) => plant(p));
  cyl(X, BY, RR, BY - TY, '#f3ebe4', 0.26);
  // cincin sambungan + titisan air berputar mengalir
  N(NR + 1, (r) => { const y = TY + 24 + r * 98 + 4; c.beginPath(); c.ellipse(X, y, RR, RR * 0.26, 0, 0, PI); pt(c, null, al('#c9b2a3', 0.55), 5); c.beginPath(); c.ellipse(X, y + 5, RR, RR * 0.26, 0, 0, PI); pt(c, null, al('#fff', 0.9), 4); });
  N(24, (i) => { const a = a0 + (i % 12 + 0.25) * TAU / 12, z = cos(a), u = fr(4 * t + (i % 6) * 0.618 + (i > 11 ? 0.5 : 0)); if (z < 0.05) return; const x = X + sin(a) * (RR - 2), y = TY + 20 + u * (BY - TY - 20) + 28 * z; ga(c, sin(PI * u) * min(1, z * 3), () => { E(c, x, y, 5.5 * (0.5 + 0.5 * z), 15, '#8fd4e8'); E(c, x - 1, y + 5, 2, 5, '#fff'); }); });
  ft.forEach((p) => { pocket(p); plant(p); });
  // jatuh ke besen
  N(14, (i) => { const k = fr(5 * t + i * 0.618), x = X + (fr(i * 0.377) - 0.5) * 190; E(c, x, lp(820, 862, k * k), 4, 8, al('#8fd4e8', 1 - k * 0.4)); });
  // topi
  c.beginPath(); c.moveTo(X - RR - 10, TY); c.bezierCurveTo(X - RR, TY - 92, X + RR, TY - 92, X + RR + 10, TY); c.ellipse(X, TY, RR + 10, (RR + 10) * 0.26, 0, 0, PI); pt(c, LG(c, X - RR, TY - 70, X + RR, TY + 20, '#ffd9c6', '#f4b295', '#d98a68')); E(c, X - 42, TY - 42, 30, 11, al('#fff', 0.7), null, 0, -0.45);
};
export const G0558RotatingGrowTower = () => <Scene bg={BG} d={DRAW} />;
