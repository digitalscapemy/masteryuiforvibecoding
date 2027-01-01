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
const I = iso(1240, 790, 86);
const BG = (c) => { c.fillStyle = '#123f7a'; c.fillRect(0, 0, W, H); c.fillStyle = RG(c, 1200, 500, 1300, al('#2f6fb8', 0.6), al('#0b2a57', 0.5)); c.fillRect(0, 0, W, H); for (let x = 0; x <= W; x += 24) L(c, x, 0, x, H, al('#bfe0ff', x % 120 ? 0.05 : 0.13), 1); for (let y = 0; y <= H; y += 24) L(c, 0, y, W, y, al('#bfe0ff', y % 120 ? 0.05 : 0.13), 1); R(c, 40, 40, W - 80, H - 80, null, 0, al('#dff0ff', 0.55), 2.5); N(3, (i) => R(c, 90, 860 + i * 40, 210 - i * 40, 10, al('#dff0ff', 0.5))); R(c, 76, 840, 300, 150, null, 0, al('#dff0ff', 0.5), 2); C(c, 190, 190, 74, null, al('#dff0ff', 0.45), 2); L(c, 100, 190, 280, 190, al('#dff0ff', 0.35), 1.5); L(c, 190, 100, 190, 280, al('#dff0ff', 0.35), 1.5); C(c, 190, 190, 48, null, al('#dff0ff', 0.45), 2); C(c, 190, 190, 40, null, al('#dff0ff', 0.25), 2); };
const PO = (() => { const o = []; for (let f = 0; f < 6; f++) { const z = f * 1.25; [[0, 0], [1.5, 0], [3, 0], [3, 1.5], [3, 3], [1.5, 3], [0, 3], [0, 1.5]].forEach(([x, y], i) => o.push({a: [x, y, z - 0.1], b: [x, y, z + 1.45], o: f + i * 0.05, back: (x + y) < 3 && !(x === 3 || y === 3)})); [[[-.25, 0], [3.25, 0], 1], [[0, -.25], [0, 3.25], 1], [[3, -.25], [3, 3.25], 0], [[-.25, 3], [3.25, 3], 0]].forEach(([p, q, bk], i) => o.push({a: [...p, z + 1.2], b: [...q, z + 1.2], o: f + 0.42 + i * 0.06, back: !!bk})); o.push({a: [0, 3, z], b: [3, 3, z + 1.2], o: f + 0.7, back: false, d: 1}, {a: [3, 3, z], b: [3, 0, z + 1.2], o: f + 0.75, back: false, d: 1}); } return o; })();
const DRAW = (c, t) => {
  t = fr(t + 0.3); const prog = t < 0.5 ? ss(0, 0.46, t) * 7.2 : 7.2 * (1 - ss(0.56, 1, t)); const ln = '#e9f5ff';
  P(c, [I(-1, -1), I(4, -1), I(4, 4), I(-1, 4)], al('#bfe0ff', 0.05), al(ln, 0.5), 2); N(9, (i) => { L(c, ...I(-1 + i * 0.625, 4), ...I(-1 + i * 0.625 - 0.2, 4.3), al(ln, 0.4), 2); });
  const pole = (p) => { const k = cl((prog - p.o) * 2.2); if (k <= 0) return; const e = 1 - pow(1 - k, 3), off = (1 - e) * 2.2, a = I(p.a[0], p.a[1], p.a[2] + off), b = I(p.b[0], p.b[1], p.b[2] + off), an = atan2(b[1] - a[1], b[0] - a[0]), nx = -sin(an) * (p.d ? 5 : 8), ny = cos(an) * (p.d ? 5 : 8), A = e * (p.back ? 0.5 : 1); P(c, [[a[0] - nx, a[1] - ny], [b[0] - nx, b[1] - ny], [b[0] + nx, b[1] + ny], [a[0] + nx, a[1] + ny]], al('#123f7a', A * 0.9), al(ln, A), 2.5); const n = 4; N(n, (i) => { const u = (i + 0.7) / n; L(c, lp(a[0], b[0], u) - nx * 1.2, lp(a[1], b[1], u) - ny * 1.2, lp(a[0], b[0], u) + nx * 1.2, lp(a[1], b[1], u) + ny * 1.2, al(ln, A * 0.8), 2); }); };
  PO.filter((p) => p.back).forEach(pole);
  // menara di tengah
  const hz = max(0.02, prog - 0.4) * 1.05; const q = (x, y, z) => I(x, y, z); [[q(0.6, 2.4, 0), q(2.4, 2.4, 0), q(2.4, 2.4, hz), q(0.6, 2.4, hz)], [q(2.4, 0.6, 0), q(2.4, 2.4, 0), q(2.4, 2.4, hz), q(2.4, 0.6, hz)], [q(0.6, 0.6, hz), q(2.4, 0.6, hz), q(2.4, 2.4, hz), q(0.6, 2.4, hz)]].forEach((p, i) => P(c, p, al('#9fd0ff', [0.16, 0.08, 0.26][i]), al(ln, 0.85), 2.5)); N(6, (f) => N(3, (i) => { const z = 0.35 + f * 1.25; if (z + 0.6 < hz) { const x = 0.82 + i * 0.52; P(c, [q(x, 2.4, z), q(x + 0.32, 2.4, z), q(x + 0.32, 2.4, z + 0.6), q(x, 2.4, z + 0.6)], al('#0b2a57', 0.35), al(ln, 0.6), 1.5); P(c, [q(2.4, x, z), q(2.4, x + 0.32, z), q(2.4, x + 0.32, z + 0.6), q(2.4, x, z + 0.6)], al('#0b2a57', 0.35), al(ln, 0.6), 1.5); } }));
  PO.filter((p) => !p.back).forEach(pole);
  for (let f = 0; f < 6; f++) if (prog > f + 0.9) [[3, 3], [0, 3], [1.5, 3], [3, 1.5], [3, 0]].forEach(([x, y]) => { const p = I(x, y, f * 1.25 + 1.2), s = ss(f + 0.9, f + 1.2, prog); N(3, (i) => E(c, p[0], p[1] - 5 + i * 5, 13 * s, 4 * s, null, '#ffd27a', 2.5, 0.4)); });
  // garis ukuran
  const a = I(4.4, 4.4, 0), b = I(4.4, 4.4, hz); L(c, a[0] + 90, a[1], b[0] + 90, b[1], al(ln, 0.8), 2); [a, b].forEach((p) => L(c, p[0] + 74, p[1], p[0] + 106, p[1], al(ln, 0.8), 2)); 
};
export const G0430BambooScaffold = () => <Scene bg={BG} d={DRAW} />;
