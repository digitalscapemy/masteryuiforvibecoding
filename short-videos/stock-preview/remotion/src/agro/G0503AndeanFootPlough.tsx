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
const G = 12, GW = 160, GH = 90; const K = ['#1d1420', '#d9286a', '#f2842c', '#f7c23a', '#2f9f8f', '#f7ecd6', '#7a2f6f', '#3f5fb0'];
const DRAW = (c, t) => {
  const g = []; for (let i = 0; i < GW * GH; i++) g.push(0); const set = (x, y, k) => { x = Math.round(x); y = Math.round(y); if (x >= 0 && y >= 0 && x < GW && y < GH) g[y * GW + x] = k; }, rect = (x, y, w, h, k) => { for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) set(x + i, y + j, k); }, line = (x0, y0, x1, y1, w, k) => { const n = Math.ceil(hypot(x1 - x0, y1 - y0) * 2); for (let i = 0; i <= n; i++) for (let a = -w; a <= w; a++) for (let b = -w; b <= w; b++) set(lp(x0, x1, i / n) + a * 0.5, lp(y0, y1, i / n) + b * 0.5, k); };
  const s8 = (fr(t) * 16);
  // langit tenun, matahari, gunung bertingkat
  for (let y = 9; y < 60; y++) for (let x = 0; x < GW; x++) set(x, y, (y > 44 && (x + y) % 6 < 1) ? 7 : 0); const sp = floor(t * 8) % 2; N(11, (i) => { const d = i - 5, h = abs(d); rect(38 + d * 2, 24 - (10 - h * 2), 2, (10 - h * 2) * 2 + 1, 3); }); N(5, (i) => { const d = i - 2; rect(38 + d * 2, 24 - (4 - abs(d) * 2), 2, (4 - abs(d) * 2) * 2 + 1, 2); }); N(8, (i) => { const a = i * 0.785, r = 14 + sp; rect(38 + cos(a) * r, 24 + sin(a) * r, 2, 2, 3); rect(38 + cos(a) * (r + 3), 24 + sin(a) * (r + 3), 2, 2, 2); });
  [[20, 20, 6], [70, 24, 4], [118, 30, 6], [150, 18, 4]].forEach(([x, h, k]) => { for (let j = 0; j < h; j++) { const w = (floor((h - j) / 3) + 0) * 3; rect(x - (h - 0) + floor(j / 1) * 0 + 0, 0, 0, 0, 0); const hw = floor(j / 3) * 3 + 3; rect(x - hw, 62 - h + j, hw * 2, 1, j < 6 ? 5 : (floor(j / 3) % 2 ? k : 1)); } });
  // tanah bertingkat dan batas bergerak
  const mv = s8; for (let y = 62; y < 81; y++) for (let x = 0; x < GW; x++) { const q = (x + mv) % 16; const lv = y - 62; set(x, y, lv < 3 ? 4 : ((floor((x + mv) / 2) + lv) % 8 < 2 ? 2 : lv < 9 ? 6 : 0)); } for (let b = -1; b < 11; b++) { const x = b * 16 - mv + 8; if (x > 96) { rect(x, 58, 1, 4, 4); rect(x - 2, 59, 1, 2, 4); rect(x + 2, 59, 1, 2, 4); } else if (x < 84) { rect(x - 4, 59, 9, 1, 2); rect(x - 3, 58, 7, 1, 2); rect(x - 1, 57, 3, 1, 3); } }
  // bajak kaki: condong, tekan, ungkit
  const f = fr(t * 1), dn = win(f, 0.08, 0.28, 0.5, 0.62), tl = ss(0.34, 0.5, f) * (1 - ss(0.62, 0.9, f)), px = 92, py = 52 + 14 * dn, a = -0.5 - 0.55 * tl, ux = sin(-a), uy = -cos(a); line(px, py, px + ux * 42, py + uy * 42, 2, 3); line(px + 0, py, px + ux * 12, py + uy * 12, 3, 5); line(px + ux * 42, py + uy * 42, px + ux * 48 - 5, py + uy * 47, 3, 2); line(px + ux * 15 - 6 * cos(a), py + uy * 15 - 3, px + ux * 15 + 6 * cos(a), py + uy * 15 + 3, 2, 1); line(px + ux * 27, py + uy * 27, px + ux * 27 + 6, py + uy * 27 + 5, 2, 1); N(4, (i) => rect(px + ux * (16 + i * 5) - 1, py + uy * (16 + i * 5), 3, 1, 6));
  if (tl > 0.02) { const e = tl * 2.4; N(9, (i) => N(5, (j) => { const lx = i - 9, ly = -j; set(px - 2 + lx * cos(e) - ly * sin(e), 62 - (-lx * sin(e)) * 1 * 1 + ly * cos(e) - 2, j < 2 ? 4 : 2); })); }
  // jalur sempadan bermotif bergerak
  [[0, 9], [81, 9]].forEach(([y0], q) => { for (let y = 0; y < 9; y++) for (let x = 0; x < GW; x++) { const u = ((x + (q ? -1 : 1) * mv) % 16 + 16) % 16, d = abs(u - 7.5) + abs(y - 4) * 1.6; set(x, y0 + y, y === 0 || y === 8 ? 5 : d < 2.4 ? 3 : d < 5 ? 1 : d < 7 ? 5 : q ? 4 : 2); } });
  // llama tenunan
  const lx = 134, ly = 52, st = floor(t * 12) % 2; rect(lx, ly - 6, 12, 6, 5); rect(lx - 2, ly - 15, 3, 10, 5); rect(lx - 5, ly - 15, 4, 3, 5); rect(lx - 1, ly - 17, 1, 2, 5); [0, 3, 8, 11].forEach((d, i) => rect(lx + d + ((i + st) % 2 ? 0 : -1), ly, 1, 7, 5)); rect(lx + 2, ly - 6, 8, 2, 1); rect(lx + 3, ly - 4, 6, 1, 3);
  c.fillStyle = '#140d16'; c.fillRect(0, 0, W, H); for (let k = 0; k < 8; k++) { c.beginPath(); for (let i = 0; i < g.length; i++) if (g[i] === k) { const x = (i % GW) * G, y = floor(i / GW) * G; c.rect(x + 0.8, y + 0.8, G - 1.6, G - 1.6); } c.fillStyle = K[k]; c.fill(); } c.beginPath(); for (let j = 0; j < GH; j++) for (let i = 0; i < GW; i++) { const x = i * G, y = j * G; c.moveTo(x + 2, y + G - 3.4); c.lineTo(x + G / 2, y + 3.4); c.lineTo(x + G - 2, y + G - 3.4); } pt(c, null, al('#ffffff', 0.16), 1.7);
};
export const G0503AndeanFootPlough = () => <Scene d={DRAW} />;
