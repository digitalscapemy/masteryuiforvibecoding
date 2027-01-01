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
const PTH = (() => { const p = [[-120, 150]]; const ys = [150, 380, 610, 840]; const o = []; ys.forEach((y, i) => { const a = i % 2 ? [1750, 170] : [170, 1750]; o.push([a[0], y], [a[1], y]); }); return [[170, 150], ...o.slice(1), [60, 840], [60, 960], [1860, 960], [1860, 60], [170, 60], [170, 150]]; })();
const LEN = (() => { const d = [0]; for (let i = 1; i < PTH.length; i++) d.push(d[i - 1] + hypot(PTH[i][0] - PTH[i - 1][0], PTH[i][1] - PTH[i - 1][1])); return d; })();
const AT = (u) => { const s = fr(u) * LEN[LEN.length - 1]; let i = 1; while (LEN[i] < s) i++; const k = (s - LEN[i - 1]) / (LEN[i] - LEN[i - 1]), a = PTH[i - 1], b = PTH[i]; return [lp(a[0], b[0], k), lp(a[1], b[1], k), atan2(b[1] - a[1], b[0] - a[0])]; };
const CELL = (() => { const o = [], M1 = 900, pp = N(M1, (i) => AT(i / M1)); for (let y = 0; y < H; y += 20) for (let x = 0; x < W; x += 20) { const u = []; let on = false, best = 1e9, bi = 0; for (let i = 0; i <= M1; i++) { const p = pp[i % M1], d = i < M1 ? max(abs(p[0] - x - 10), abs(p[1] - y - 10)) : 1e9; if (d < 106) { if (!on) { on = true; best = 1e9; } const e = hypot(p[0] - x - 10, p[1] - y - 10); if (e < best) { best = e; bi = i; } } else if (on) { on = false; u.push(bi / M1); } } if (u.length) o.push({x, y, u}); } return o; })();
const slats = (c, k, g) => { c.fillStyle = k; c.fillRect(0, 0, W, H); for (let j = 0; j < 9; j++) for (let i = 0; i < 49; i++) R(c, i * 40 + 9, j * 122 + 12, 20, 98, g, 9); };
const BG = (c) => { slats(c, '#5b6570', '#39424c'); const r = mulberry32(4); N(420, () => { const x = r() * W, y = r() * H, s = 8 + r() * 42; M(c, N(7, (i) => { const a = (i / 7) * TAU, q = s * (0.5 + r() * 0.7); return [x + cos(a) * q * 1.4, y + sin(a) * q]; }), al(['#4d4636', '#5f573f', '#3f3a2e'][floor(r() * 3)], 0.5)); }); };
let CL; const DRAW = (c, t) => {
  CL ??= (() => { const q = mk(); slats(q, '#9fdcd8', '#4f9aa0'); for (let i = 0; i < 40; i++) L(q, i * 60 - 400, H, i * 60, 0, al('#ffffff', 0.12), 12); return q.canvas; })();
  // setiap petak ingat bila kali terakhir robot lalu; bersih kemudian perlahan-lahan kotor semula
  CELL.forEach((o) => { const age = min(...o.u.map((u) => fr(t - u))), a = ss(0, 0.004, age) * (1 - ss(0.5, 0.97, age)); if (a < 0.01) return; c.globalAlpha = a; c.drawImage(CL, o.x * 2, o.y * 2, 40, 40, o.x, o.y, 20, 20); }); c.globalAlpha = 1;
  c.setLineDash([4, 26]); c.lineDashOffset = t * -30 * 20; P(c, PTH, null, al('#ffffff', 0.75), 9, true); c.setLineDash([]);
  PTH.slice(0, -1).forEach(([x, y], i) => { C(c, x, y, 13, '#ffffff'); C(c, x, y, 7, '#2c97a0'); });
  const [x, y, a0] = AT(t), a1 = AT(t + 0.006)[2], d = atan2(sin(a1 - a0), cos(a1 - a0)), a = a0 + d * 0.5; N(2, (i) => { const k = fr(3 * t + i / 2); C(c, x, y, 110 + k * 90, null, al('#ffffff', 0.55 * (1 - k)), 6); });
  at(c, x + 10, y + 16, a, 1, () => R(c, -96, -104, 200, 208, al('#16202a', 0.35), 60)); at(c, x, y, a, 1, () => { R(c, 70, -112, 30, 224, '#ffffff', 14); R(c, 76, -106, 9, 212, '#c9d6da', 4); R(c, -96, -92, 180, 184, '#f6f8f8', 62); R(c, -84, -80, 156, 160, '#ff8a4c', 52); R(c, -56, -52, 100, 104, '#ffffff', 36); [-1, 1].forEach((s) => { const q = s * TAU * 6 * t; at(c, 48, s * 74, q, 1, () => { N(9, (i) => at(c, 0, 0, (i / 9) * TAU, 1, () => R(c, 14, -4, 26, 8, '#2c97a0', 4))); C(c, 0, 0, 17, '#1f4f5c'); }); }); C(c, -4, 0, 24, '#1f3a44'); const q = TAU * 3 * t; L(c, -4, 0, -4 + cos(q) * 20, sin(q) * 20, '#8ff0e4', 5); R(c, -74, -14, 10, 28, '#8ff0a0', 5); });
};
export const G0459SlurryRobot = () => <Scene bg={BG} d={DRAW} />;
