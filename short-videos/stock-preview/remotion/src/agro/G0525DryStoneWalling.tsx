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
const CO = '#b8683c', CR = '#f3ead6', BL = '#4a6c86', DK = '#2b2f36';
const dots = (c, x0, y0, x1, y1, f, k, g = 12) => { c.fillStyle = k; for (let j = 0, y = y0; y < y1; y += g * 0.5, j++) for (let x = x0 + (j % 2) * g * 0.5; x < x1; x += g) { const r = f(x, y) * g * 0.62; if (r > 0.6) { c.beginPath(); c.arc(x, y, r, 0, TAU); c.fill(); } } };
const BG = (c) => { c.fillStyle = CR; c.fillRect(0, 0, W, H); dots(c, 0, 0, W, 560, (x, y) => max(0, 0.62 - y / 620), al(BL, 0.75)); const hl = (y, a, f, k) => { const g = N(65, (i) => [i * 30, y - a * sin(i * f + y) - a * 0.4 * sin(i * f * 2.7)]); P(c, [[-10, H], ...g, [W + 10, H]], k); return (x) => lp(g[min(64, floor(cl(x, 0, W) / 30))][1], g[min(64, floor(cl(x, 0, W) / 30) + 1)][1], fr(x / 30)); }; const h1 = hl(470, 50, 0.09, '#a9bcc4'); dots(c, 0, 420, W, 620, (x, y) => (y > h1(x) ? 0.5 - (y - h1(x)) / 260 : 0), al(BL, 0.6)); const h2 = hl(590, 34, 0.13, '#c9b78a'); dots(c, 0, 540, W, 760, (x, y) => (y > h2(x) ? 0.42 - (y - h2(x)) / 420 : 0), al(CO, 0.6)); N(3, (j) => { const p = N(40, (i) => [i * 50, h2(i * 50) + 24 + j * 46 + 20 * sin(i * 0.3 + j)]); N(39, (i) => R(c, p[i][0], p[i][1] - 12, 44, 13, '#7d7f80', 4)); }); hl(760, 20, 0.16, '#9fa868'); N(4, (i) => { const x = 180 + i * 420, y = 690 + (i % 2) * 26; N(6, (q) => C(c, x + cos(q * 1.047) * 20, y + sin(q * 1.047) * 11, 14, '#fff')); E(c, x + 34, y - 3, 11, 9, DK); [-11, 11].forEach((d) => L(c, x + d, y + 16, x + d, y + 34, DK, 5)); }); hl(930, 12, 0.2, '#7f8f4f'); dots(c, 0, 930, W, H, (x, y) => 0.2 + (y - 930) / 320, al(DK, 0.45), 13); N(60, (i) => { const x = i * 33; N(3, (q) => leaf(c, x, 950, -PI / 2 + (q - 1) * 0.4, 30 + (i * 7) % 20, 5, '#5f6f3a')); }); };
const FG = (c) => grain(c, 0.45);
const ST = (() => { const r = mulberry32(23), o = []; let y = 940; for (let j = 0; j < 6; j++) { const h = [84, 76, 68, 60, 52, 84][j], x0 = 250 + j * 22, x1 = 1670 - j * 22; if (j === 5) { for (let x = x0 + 10; x < x1 - 30;) { const w = 34 + r() * 22; o.push({x: x + w / 2, y: y - h / 2, w, h, j, r: r(), v: 1, s: r()}); x += w + 3; } } else { let x = x0 - r() * 30; while (x < x1 - 20) { const w = min(x1 - x, h * (1.3 + r() * 1.5)); o.push({x: x + w / 2, y: y - h / 2, w, h, j, r: r(), s: r()}); x += w + 4; } } y -= h + 3; } const n = o.length; let k = 0; for (let j = 0; j < 6; j++) { const row = o.filter((s) => s.j === j).sort((a, b) => (j % 2 ? b.x - a.x : a.x - b.x)); row.forEach((s) => (s.u = k++ / n)); } return o; })();
const stone = (c, s, x, y, a) => at(c, x, y, a, 1, () => { const q = mulberry32(floor(s.r * 1e6)), w = s.w / 2, h = s.h / 2, p = [[-w + q() * 9, -h + q() * 7], [0, -h + q() * 4], [w - q() * 9, -h + q() * 8], [w, q() * 8], [w - q() * 9, h - q() * 6], [0, h], [-w + q() * 9, h - q() * 7], [-w, -q() * 8]], k = ['#b9b3a6', '#a39d92', '#c9bfae', '#8f8b86', '#b8a48c'][floor(s.s * 5)]; P(c, p, k, DK, 5); clip(c, (z) => p.forEach((e, i) => (i ? z.lineTo(...e) : z.moveTo(...e))), () => { dots(c, -w, -h, w, h, (X, Y) => 0.14 + 0.42 * (Y + h) / (2 * h) + 0.14 * (X / w), al(DK, 0.5), 9); if (s.s > 0.6) dots(c, -w, -h, w, h, (X, Y) => 0.5 - 0.5 * (Y + h) / (2 * h), al(CO, 0.55), 11); L(c, -w * 0.7, -h * 0.62, w * 0.4, -h * 0.66, al('#fff', 0.7), 4); }); });
const DRAW = (c, t0) => {
  const t = fr(t0 + 0.42), bld = cl(t / 0.62), tk = ss(0.76, 1, t); E(c, 960, 950, 780, 30, al(DK, 0.35)); ST.forEach((s) => { const u = (bld * 1.08 - s.u) / 0.055, off = cl((tk * 1.35 - (1 - s.u)) / 0.3); if (u <= 0 || off >= 1) return; const k = min(1, u), fall = k < 0.8 ? 1 - pow(k / 0.8, 2) : 0, bn = k >= 0.8 ? 9 * sin(PI * (k - 0.8) / 0.2) : 0; const up = off * off * 1150; stone(c, s, s.x + (s.r - 0.5) * 120 * off, s.y - fall * 900 - bn - up, (s.r - 0.5) * 1.4 * (fall + off)); if (k > 0.78 && u < 2.2) { const z = (u - 0.78) / 1.42; N(6, (i) => { const d = i < 3 ? -1 : 1; C(c, s.x + d * (s.w * 0.45 + 50 * z + i * 6), s.y + s.h * 0.4 - 16 * z, 9 * (1 - z) + 1, al('#fff7e6', 0.9 * (1 - z))); }); } });
};
export const G0525DryStoneWalling = () => <Scene bg={BG} d={DRAW} fg={FG} />;
