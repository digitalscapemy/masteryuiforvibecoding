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
const MS = (() => { const r = mulberry32(17), o = []; N(5, (j) => N(13, (i) => { const s = 54 + j * 11 + r() * 22; o.push({x: -40 + i * 165 + (j % 2) * 80 + (r() - 0.5) * 60, y: 720 + j * 74 + (r() - 0.5) * 18, s, r: r(), j}); })); const T = o.filter((m) => m.j === 2 && m.x > 500 && m.x < 1420); T.slice(0, 2).forEach((m, i) => { m.t = i + 1; m.s = 86; m.x = 700 + i * 470; }); return o.filter((m) => m.t || !T.slice(0, 2).some((q) => hypot(q.x - m.x, q.y - m.y) < 84)); })();
const BG = (c) => { c.fillStyle = LG(c, 0, 0, 0, H, '#0b1018', '#16202c', '#1d1712'); c.fillRect(0, 0, W, H); glow(c, 560, 260, 760, '#6fa8d9', 0.2); N(4, (i) => R(c, 0, 130 + i * 130, W, 7, al('#8fb0c9', 0.05), 3)); c.fillStyle = LG(c, 0, 640, 0, H, '#2c2119', '#1a120c'); P(c, [[0, 690], ...N(49, (i) => [i * 41, 672 + 12 * sin(i * 0.7) + 7 * sin(i * 1.9)]), [W, H], [0, H]], c.fillStyle); const r = mulberry32(3); N(1500, () => { const y = 690 + r() * 390; E(c, r() * W, y, 3 + r() * 13, 2 + r() * 5, al(r() > 0.6 ? '#6d543f' : '#0f0a07', 0.5), null, 0, r()); }); };
const mush = (c, x, y, s, o = 1) => { R(c, x - s * 0.3, y - s * 0.3, s * 0.6, s * 0.75, LG(c, x - s * 0.3, 0, x + s * 0.3, 0, '#fff8ec', '#d9cbb8', '#7d6d5c'), s * 0.2); c.beginPath(); c.moveTo(x - s, y - s * 0.16); c.bezierCurveTo(x - s * 1.02, y - s * 0.95, x - s * 0.45, y - s * 1.18, x, y - s * 1.18); c.bezierCurveTo(x + s * 0.45, y - s * 1.18, x + s * 1.02, y - s * 0.95, x + s, y - s * 0.16); c.bezierCurveTo(x + s * 0.7, y + s * 0.06, x - s * 0.7, y + s * 0.06, x - s, y - s * 0.16); pt(c, RG(c, x - s * 0.4, y - s * 0.85, s * 1.9, '#ffffff', '#f1e9de', [0.62, '#b9ab9c'], '#4f453c')); E(c, x - s * 0.38, y - s * 0.86, s * 0.26, s * 0.13, al('#fff', 0.8), null, 0, -0.35); };
const DRAW = (c, t) => {
  t = fr(t + 0.2); const T = MS.filter((m) => m.t).sort((a, b) => a.t - b.t), BIN = [1700, 620]; const st = [0, 0.5].map((o) => fr(t - o)); // setiap sasaran: kitaran separuh
  const cyc = fr(t * 2), cur = T[floor(t * 2) % 2], sY = cur.y - cur.s * 1.18; // 0-.2 turun, .2-.3 sedut, .3-.45 angkat, .45-.65 ke bekas, .65-.75 lepas, .75-1 balik ke seterusnya
  const nxt = T[(floor(t * 2) + 1) % 2]; let px, py, hold = false; const top = 300; if (cyc < 0.2) { px = cur.x; py = lp(top, sY, ss(0, 0.2, cyc)); } else if (cyc < 0.3) { px = cur.x; py = sY; } else if (cyc < 0.46) { px = cur.x; py = lp(sY, top, ss(0.3, 0.46, cyc)); hold = true; } else if (cyc < 0.64) { px = lp(cur.x, BIN[0], ss(0.46, 0.64, cyc)); py = top; hold = true; } else if (cyc < 0.76) { px = BIN[0]; py = lp(top, 470, win(cyc, 0.64, 0.69, 0.71, 0.76)); hold = cyc < 0.7; } else { px = lp(BIN[0], nxt.x, ss(0.76, 0.99, cyc)); py = top; }
  const tw = (cyc > 0.2 && cyc < 0.3) ? 0.16 * sin(TAU * (cyc - 0.2) * 20) : 0;
  MS.sort((a, b) => a.y - b.y).forEach((m) => { let s = m.s; if (m.t) { const k = fr(t - (m.t - 1) * 0.5); if (k > 0.1495) s = m.s * ss(0.3, 0.93, k); if (m === cur && cyc >= 0.3) return E(c, m.x, m.y, m.s * 0.5, 11, '#0f0a07'); E(c, m.x, m.y + 4, m.s * 0.5, 10, '#0f0a07'); if (s < 3) return; } E(c, m.x + 8, m.y + m.s * 0.38, s * 1.05, s * 0.2, al('#000', 0.5)); mush(c, m.x, m.y, s * (1 + 0.012 * wave(t, 1, m.r))); });
  // bekas
  P(c, [[BIN[0] - 150, 640], [BIN[0] + 190, 640], [BIN[0] + 170, 830], [BIN[0] - 130, 830]], '#16324a'); N(5, (i) => mush(c, BIN[0] - 104 + i * 58, 664 + (i % 2) * 12, 46)); P(c, [[BIN[0] - 150, 640], [BIN[0] + 190, 640], [BIN[0] + 170, 830], [BIN[0] - 130, 830]], LG(c, 0, 640, 0, 830, al('#2f6fa0', 0.45), al('#1d4a70', 0.95)), '#6fb4e0', 4);
  if (cyc >= 0.7 && cyc < 0.76) { const u = (cyc - 0.7) / 0.06; mush(c, BIN[0], 470 + cur.s * 1.18 + 40 * u, cur.s * (1 - 0.35 * u)); }
  // lengan
  R(c, -20, 96, W + 40, 42, LG(c, 0, 96, 0, 138, '#9fb4c4', '#4a5c6b', '#26323c'), 12); N(40, (i) => R(c, i * 50, 124, 24, 7, al('#0b1018', 0.5), 3)); R(c, px - 74, 78, 148, 80, LG(c, 0, 78, 0, 158, '#eef4f8', '#8fa3b2', '#4a5c6b'), 16); C(c, px - 40, 116, 8, '#5fffb0'); R(c, px - 15, 150, 30, py - 260 + 110, LG(c, px - 15, 0, px + 15, 0, '#6d8090', '#eef4f8', '#5a6c7a'), 6); R(c, px - 30, py - 120, 60, 46, LG(c, px - 30, 0, px + 30, 0, '#3a4a56', '#8fa3b2', '#26323c'), 9);
  if (hold) mush(c, px, py + cur.s * 1.18, cur.s); at(c, px, py, tw, 1, () => { const sq = cyc > 0.19 && cyc < 0.3 ? 0.7 : 1; for (let i = 0; i < 3; i++) { const y = -78 + i * 21 * sq + (1 - sq) * 24; E(c, 0, y, 26 + i * 3, 12, '#1f5f9a'); E(c, 0, y - 3, 24 + i * 3, 9, '#4fa0e0'); } P(c, [[-28, -18], [28, -18], [46, 4], [-46, 4]], LG(c, -46, 0, 46, 0, '#1f5f9a', '#7fc4f5', '#184a7a')); E(c, 0, 4, 46, 10, '#1b5288'); });
  if (cyc > 0.19 && cyc < 0.34) N(8, (i) => { const k = fr(cyc * 12 + i / 8), a = (i / 8) * TAU; L(c, px + cos(a) * (110 - 50 * k), py + 10 + sin(a) * (40 - 18 * k), px + cos(a) * (128 - 50 * k), py + 10 + sin(a) * (47 - 18 * k), al('#9fd8ff', sin(PI * k)), 4); });
  P(c, [[px - 70, 158], [px - 20, 158], [px + 190, 1000], [px - 420, 1000]], LG(c, 0, 158, 0, 1000, al('#bfe2ff', 0.13), al('#bfe2ff', 0))); c.fillStyle = RG(c, 960, 600, 1250, al('#000', 0), al('#000', 0), al('#000', 0.6)); c.fillRect(0, 0, W, H);
};
export const G0484MushroomPickerCup = () => <Scene bg={BG} d={DRAW} />;
