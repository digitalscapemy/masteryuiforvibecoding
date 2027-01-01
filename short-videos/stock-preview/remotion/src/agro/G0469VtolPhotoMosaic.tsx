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
const TS = 180, NX = 9, NY = 6, OX = 290, OY = 0;
let LND; const land = () => (LND ??= (() => { const w = NX * TS, h = NY * TS, q = mk(w, h, 1), r = mulberry32(18); q.fillStyle = '#7fa84f'; q.fillRect(0, 0, w, h); q.save(); q.translate(w / 2, h / 2); q.rotate(-0.22); N(9, (j) => { let x = -1200; while (x < 1200) { const ww = 110 + r() * 230, y = -900 + j * 200, k = ['#8fb858', '#5f9446', '#c9b85a', '#a8743f', '#4a7f44', '#d9cf7a', '#77a84c', '#b98d50'][floor(r() * 8)]; q.fillStyle = k; q.fillRect(x, y, ww - 7, 193); const d = r() > 0.5; for (let m = 0; m < (d ? ww : 193); m += 9) { q.fillStyle = al(r() > 0.5 ? '#fff' : '#1d3a1a', 0.09); if (d) q.fillRect(x + m, y, 4, 193); else q.fillRect(x, y + m, ww - 7, 4); } if (r() > 0.75) { q.beginPath(); q.arc(x + ww / 2, y + 96, min(ww, 190) * 0.45, 0, TAU); q.fillStyle = sh(k, 0.22); q.fill(); } x += ww; } }); q.restore(); M(q, [[-20, 700], [300, 620], [560, 760], [860, 600], [1200, 700], [1700, 520]], null, '#cfe3c0', 62, true); M(q, [[-20, 700], [300, 620], [560, 760], [860, 600], [1200, 700], [1700, 520]], null, '#3f8fb0', 44, true); M(q, [[700, -20], [760, 300], [640, 700], [720, 1100]], null, '#e9dfc4', 15, true); N(130, () => { const x = r() * w, y = r() * h; C(q, x + 4, y + 5, 9, al('#16301a', 0.4)); C(q, x, y, 9, r() > 0.5 ? '#2f6a3c' : '#3f8046'); }); return q.canvas; })());
const BG = (c) => { c.fillStyle = '#e9eef0'; c.fillRect(0, 0, W, H); for (let i = 0; i < 49; i++) L(c, i * 40, 0, i * 40, H, al('#9fb4c0', 0.22), 1); for (let i = 0; i < 28; i++) L(c, 0, i * 40, W, i * 40, al('#9fb4c0', 0.22), 1); N(NX, (i) => N(NY, (j) => R(c, OX + i * TS + 6, OY + j * TS + 6, TS - 12, TS - 12, null, 4, al('#7f98a6', 0.4), 2))); };
const ord = (i, j) => (i * NY + (i % 2 ? NY - 1 - j : j)) / (NX * NY);
const pos = (u) => { const q = cl(u) * NX * NY, i = min(NX - 1, floor(q / NY)), f = (q - i * NY) / NY, y = (i % 2 ? 1 - f : f) * (NY + 0) * TS; const tr = 0.06, a = i % 2 ? -PI / 2 : PI / 2; let x = OX + (i + 0.5) * TS, an = a; if (f < tr) { const k = 0.5 + 0.5 * f / tr; x -= TS * (1 - ss(0, 1, k)); an = i === 0 ? a : (i % 2 ? PI / 2 : -PI / 2) + (i % 2 ? -1 : 1) * PI * ss(0, 1, k); } if (f > 1 - tr && i < NX - 1) { const k = 0.5 * (f - 1 + tr) / tr; x += TS * ss(0, 1, k); an = a + (i % 2 ? 1 : -1) * PI * ss(0, 1, k); } return [x, y, an]; };
const DRAW = (c, t0) => {
  const t = fr(t0 + 0.5), fly = cl(t / 0.84), clr = ss(0.86, 1, t); const im = land();
  N(NX, (i) => N(NY, (j) => { const u = ord(i, j), a = ss(u + 0.004, u + 0.05, fly * 1.06), off = ss(0, 0.5, clr * 1.5 - (NX - i) / NX); if (a <= 0 || off >= 1) return; const s = (1.35 - 0.35 * a) * (1 - off * 0.3), r = mulberry32(i * 9 + j), rot = (r() - 0.5) * 0.5 * (1 - a) + (r() - 0.5) * 0.035 + off * (r() - 0.5), x = OX + (i + 0.5) * TS, y = OY + (j + 0.5) * TS + off * -60; ga(c, min(1, a * 2) * (1 - off), () => at(c, x, y, rot, s, () => { const h = TS / 2; c.fillStyle = al('#1d2f38', 0.14 + 0.16 * (1 - a)); c.fillRect(-h + 4 + 26 * (1 - a), -h + 6 + 34 * (1 - a), TS, TS); c.drawImage(im, i * TS, j * TS, TS, TS, -h, -h, TS, TS); R(c, -h + 1.5, -h + 1.5, TS - 3, TS - 3, null, 0, '#ffffff', 5); })); }));
  c.setLineDash([12, 14]); const pth = N(160, (i) => pos(i / 159)).map((p) => [p[0], p[1]]); P(c, pth, null, al('#ff6a3a', 0.35), 3, true); c.setLineDash([]); P(c, N(120, (i) => pos((i / 119) * fly)).map((p) => [p[0], p[1]]), null, al('#ff6a3a', 0.9 * (1 - clr)), 5, true);
  const [x, y, a] = pos(fly); const fd = 1 - ss(0, 0.5, clr) + ss(0.9, 1, clr) * 0; const s = 1.1 * (1 + 0.5 * ss(0, 0.6, clr)); ga(c, clr > 0 ? 1 - ss(0.1, 0.6, clr) : ss(0, 0.03, t), () => { const pl = (k, k2) => { M(c, [[78, 0], [60, -13], [-40, -12], [-70, -4], [-70, 4], [-40, 12], [60, 13]], k); P(c, [[30, -10], [-8, -150], [-36, -152], [-22, -10]], k); P(c, [[30, 10], [-8, 150], [-36, 152], [-22, 10]], k); P(c, [[-52, -8], [-72, -50], [-90, -50], [-76, 0], [-90, 50], [-72, 50], [-52, 8]], k); }; at(c, x + 44, y + 56, a, s, () => pl(al('#1d2f38', 0.28))); at(c, x, y, a, s, () => { pl('#ffffff'); P(c, [[-14, -110], [-10, -132], [-36, -134], [-32, -112]], '#ff6a3a'); P(c, [[-14, 110], [-10, 132], [-36, 134], [-32, 112]], '#ff6a3a'); [[18, -62], [18, 62], [-44, -62], [-44, 62]].forEach(([p, q]) => { C(c, p, q, 15, al('#2f4450', 0.28)); const e = TAU * 30 * t0 + p; L(c, p + cos(e) * 15, q + sin(e) * 15, p - cos(e) * 15, q - sin(e) * 15, '#2f4450', 4); }); E(c, 44, 0, 17, 8, '#3f6f8a'); }); });
  const fl = fly < 1 ? pow(1 - fr(fly * NX * NY), 3) : 0; if (fl > 0.02) { const q = pos(floor(fly * NX * NY) / (NX * NY) + 0.5 / (NX * NY)); R(c, q[0] - 92, q[1] - 92, 184, 184, al('#ffffff', 0.4 * fl), 4, al('#ff6a3a', fl), 5); }
  R(c, 50, 60, 190, 20, al('#2f4450', 0.14), 10); R(c, 50, 60, 190 * fly * (1 - clr), 20, '#ff6a3a', 10); N(3, (i) => R(c, 50, 100 + i * 26, 150 - i * 34, 10, al('#2f4450', 0.2), 5));
};
export const G0469VtolPhotoMosaic = () => <Scene bg={BG} d={DRAW} />;
