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
const VR = ['#440f5c', '#3b4f8c', '#26818e', '#2fb47c', '#8fd744', '#fde725'], G = 30, CX = 44, CY = 26, OX = 520, OY = 150;
const val = (i, j) => cl(0.52 + 0.28 * sin(i * 0.23 + j * 0.11) + 0.22 * sin(j * 0.37 - i * 0.12 + 1) + 0.13 * sin(i * 0.71 + j * 0.9) + 0.06 * sin(i * 2.3 + j * 3.1));
const inF = (i, j) => { const x = (i + 0.5) / CX, y = (j + 0.5) / CY; return y > 0.05 + 0.09 * sin(x * 3 + 0.4) && y < 0.97 - 0.13 * x * x && x > 0.03 + 0.1 * y && x < 0.985 - 0.06 * sin(y * 4); };
const CE = (() => { const o = []; for (let j = 0; j < CY; j += 2) { const a = []; for (let i = 0; i < CX; i++) [0, 1].forEach((d) => { if (j + d < CY && inF(i, j + d)) a.push([i, j + d]); }); a.sort((p, q) => (j / 2) % 2 ? q[0] - p[0] : p[0] - q[0]); o.push(...a); } return o.map((e, k, A) => ({i: e[0], j: e[1], u: k / A.length, v: val(...e)})); })();
const BG = (c) => { c.fillStyle = LG(c, 0, 0, W, H, '#0b0f1c', '#131a2e'); c.fillRect(0, 0, W, H); for (let i = 0; i < 65; i++) L(c, i * 30 + 10, 0, i * 30 + 10, H, al('#8fa4d8', 0.035), 1); for (let i = 0; i < 37; i++) L(c, 0, i * 30, W, i * 30, al('#8fa4d8', 0.035), 1); CE.forEach((e) => R(c, OX + e.i * G + 2, OY + e.j * G + 2, G - 4, G - 4, al('#8fa4d8', 0.07), 4)); N(VR.length * 8, (i) => { c.fillStyle = pal(VR, i / (VR.length * 8 - 1)); c.fillRect(120, 900 - i * 8, 36, 8.5); }); N(6, (i) => { L(c, 162, 904 - i * 76, 178, 904 - i * 76, al('#fff', 0.5), 3); R(c, 190, 899 - i * 76, 40, 9, al('#fff', 0.22), 4); }); };
const DRAW = (c, t) => {
  t = fr(t + 0.4); const hd = t < 0.82 ? t / 0.82 : 1, clr = ss(0.86, 1, t); let sum = 0, cnt = 0;
  CE.forEach((e) => { const on = ss(e.u - 0.0005, e.u + 0.012, hd + (hd === 1 ? 0.02 : 0)), off = ss(0, 0.35, clr * 1.35 - (e.i / CX)); const s = on * (1 - off); if (s < 0.01) return; const k = pal(VR, e.v), pop = 1 + 0.5 * (1 - ss(0, 0.03, hd - e.u)), w = (G - 3) * s * pop; if (on > 0.5) { sum += e.v; cnt++; } R(c, OX + e.i * G + G / 2 - w / 2, OY + e.j * G + G / 2 - w / 2, w, w, sh(k, 0.35 * (pop - 1) * 2), 5); R(c, OX + e.i * G + G / 2 - w / 2 + 3, OY + e.j * G + G / 2 - w / 2 + 3, w - 6, 4 * s, al('#ffffff', 0.16), 2); });
  // penanda jentuai
  if (hd < 1) { const q = hd * (CE.length - 1), e = CE[floor(q)], row = floor(e.j / 2) * 2, dir = (row / 2) % 2 ? -1 : 1, x = OX + e.i * G + G / 2 + dir * 20, y = OY + row * G + G; glow(c, x, y, 110, '#ffffff', 0.4); P(c, [[x - dir * 30, y - 24], [x + dir * 14, y - 24], [x + dir * 34, y], [x + dir * 14, y + 24], [x - dir * 30, y + 24]], '#ffffff'); R(c, x + dir * 30 - 5, y - 36, 10, 72, '#ff7a4a', 4); L(c, 156, 900 - e.v * 380, x - 40, y, al('#ffffff', 0.16), 2); P(c, [[166, 900 - e.v * 380], [196, 900 - e.v * 380 - 13], [196, 900 - e.v * 380 + 13]], '#ffffff'); }
  // histogram kecil
  const H0 = N(12, () => 0); CE.forEach((e) => { if (e.u < hd) H0[min(11, floor(e.v * 12))]++; }); H0.forEach((h, i) => { const hh = (h / 130) * 170 * (1 - clr); R(c, 120 + i * 24, 400 - hh, 18, hh + 4, pal(VR, i / 11), 4); }); L(c, 112, 410, 416, 410, al('#fff', 0.4), 3); R(c, 120, 440, 290, 12, al('#fff', 0.12), 6); R(c, 120, 440, 290 * hd * (1 - clr), 12, '#8fd744', 6);
};
export const G0461YieldMapPainting = () => <Scene bg={BG} d={DRAW} />;
