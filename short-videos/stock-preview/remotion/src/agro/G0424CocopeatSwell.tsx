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
const X = 960, Y = 860;
const BG = (c) => { c.fillStyle = '#bfe3d2'; c.fillRect(0, 0, W, H); const r = mulberry32(3); for (let i = 0; i < 90; i++) { c.fillStyle = al(i % 2 ? '#ffffff' : '#7fb8a0', 0.07); c.fillRect(0, i * 12, W, 6); } shadow(c, 'rgba(30,70,56,0.5)', 26, 0, -6, () => { c.fillStyle = '#e9d3b0'; c.fillRect(-20, Y, W + 40, 260); }); for (let i = 0; i < 70; i++) { c.fillStyle = al(i % 2 ? '#c9a877' : '#fff2da', 0.25); c.fillRect(i * 28, Y, 14, 260); } R(c, -20, Y, W + 40, 9, '#f7e8cd'); grain(c, 0.4); };
const FI = (() => { const r = mulberry32(8); return N(420, () => [r() * 2 - 1, r(), r() * 6, r(), r()]); })();
const DRAW = (c, tt) => { const t0 = fr(tt + 0.4);
  const f = 120, q = floor(t0 * f + 1e-6), t = q / f, j = (s) => { const r = mulberry32(q * 31 + s); return (r() - 0.5); }; // berlangkah 6 fps
  const g = 0.5 - 0.5 * cos(TAU * ss(0, 1, t)), h = lp(150, 400, g), w = lp(560, 640, g);
  E(c, X + 20, Y + 24, w * 0.62, 30, al('#8a6a3c', 0.35));
  // bata: kotak kadbod bertingkat
  const p = []; N(9, (i) => p.push([X - w / 2 + (i / 8) * w, Y - h + j(i) * 9 + (g * 14) * sin(i * 2.3)])); N(5, (i) => p.push([X + w / 2 + j(20 + i) * 8 + 12 * g * sin(i), Y - h + ((i + 1) / 5) * h])); p.push([X - w / 2, Y]); N(4, (i) => p.push([X - w / 2 + j(30 + i) * 8 - 12 * g * sin(i * 2), Y - ((i + 1) / 5) * h]));
  P(c, p.map(([x, y]) => [x + 10, y + 12]), al('#4a2b14', 0.3)); P(c, p, '#8a5a34', '#5d3a1e', 5); clip(c, (z) => { p.forEach(([x, y], i) => (i ? z.lineTo(x, y) : z.moveTo(x, y))); }, () => { c.fillStyle = al('#4b2b14', 0.55); c.fillRect(X - 400, Y - h * 0.16, 800, h); c.fillStyle = al('#c08a56', 0.5); c.fillRect(X - 400, Y - h - 20, 800, 50); FI.forEach(([u, v, a, s, k], i) => { const x = X + (u * w) / 2, y = Y - v * h; L(c, x, y, x + cos(a) * (12 + s * 20), y + sin(a) * (8 + s * 10), ['#c9935c', '#6a4022', '#e2b37c', '#50301a'][i % 4], 3 + k * 2); }); });
  N(6, (i) => { const s = i % 2 ? 1 : -1, x = X + s * (w / 2 + 10 + 24 * i * g * 0.5), y = Y - 12; R(c, x - 14, y - 6 + j(40 + i) * 4, 28, 14, '#a06c3e', 4); });
  // anak benih: tunduk ketika kering, tegak bila lembap
  const top = Y - h + 12, a = lp(1.35, 0, ss(0.15, 0.8, g)), sl = lp(120, 250, g), pts = N(8, (i) => { const u = i / 7, b = a * u * u; return [X + sin(b) * sl * u + j(50) * 3, top - cos(b * 0.8) * sl * u]; }); M(c, pts.map(([x, y]) => [x + 7, y + 8]), null, al('#3b5a2c', 0.3), 18, true); M(c, pts, null, '#5d9a46', 17, true); M(c, pts.map(([x, y]) => [x - 3, y]), null, '#9bd06d', 5, true); const [ex, ey] = pts[7]; [[-1, 1], [1, 1], [-1, 0.55], [1, 0.55]].forEach(([s, z], i) => { const q2 = -PI / 2 + a + s * lp(0.35, i < 2 ? 1.15 : 0.5, g), l = (i < 2 ? 150 : 90) * lp(0.55, 1, g); leaf(c, ex + 6, ey + 8, q2, l, l * 0.34, al('#3b5a2c', 0.3)); leaf(c, ex, ey, q2 + j(60 + i) * 0.04, l, l * 0.34, i < 2 ? '#6fb552' : '#a5d86c', '#e4f5b8'); });
  // titis kadbod + penitis
  R(c, X - 300, -10, 24, 130, '#4f7f9a', 6); R(c, X + 276, -10, 24, 130, '#4f7f9a', 6); [X - 288, X + 288].forEach((x, m) => { P(c, [[x - 22, 116], [x + 22, 116], [x, 150]], '#3c6680'); N(3, (i) => { const k = fr(t * 3 + i / 3 + m * 0.16), on = ss(0.05, 0.14, t) * (1 - ss(0.45, 0.55, t)); const y = 150 + k * k * (Y - h - 170); if (on > 0.3) M(c, [[x, y - 26], [x + 17, y + 6], [x, y + 22], [x - 17, y + 6]], '#5fb4dc', '#2f7da6', 4); }); });
};
export const G0424CocopeatSwell = () => <Scene bg={BG} d={DRAW} />;
