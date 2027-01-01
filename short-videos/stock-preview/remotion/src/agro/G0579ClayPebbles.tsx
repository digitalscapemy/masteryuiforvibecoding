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
const X = 960, GY = 930, RB = 27;
let SM;
// simulasi dikira sekali: bola jatuh, bungkus dalam pasu, kemudian pasu terbuka dan bola berguling keluar
const sim = () => { const n = 74, r = mulberry32(11), b = N(n, (i) => ({x: X + (r() - 0.5) * 150, y: -60 - i * 52 - r() * 20, vx: (r() - 0.5) * 2, vy: 0, r: RB * (0.78 + r() * 0.34), a: r() * 6, w: 0})), FR = 600, out = [], T0 = 520, WT = 235, WB = 150; for (let f = 0; f < FR; f++) { const op = f > 372 ? min(1, (f - 372) / 34) : 0; for (let s = 0; s < 4; s++) { b.forEach((q) => { q.vy += 0.15; q.x += q.vx / 2; q.y += q.vy / 2; q.vx *= 0.999; }); for (let it = 0; it < 3; it++) { for (let i = 0; i < n; i++) for (let j = i + 1; j < n; j++) { const dx = b[j].x - b[i].x, dy = b[j].y - b[i].y, m = b[i].r + b[j].r, d2 = dx * dx + dy * dy; if (d2 < m * m && d2 > 0.01) { const d = sqrt(d2), nx = dx / d, ny = dy / d, p = (m - d) * 0.5; b[i].x -= nx * p; b[i].y -= ny * p; b[j].x += nx * p; b[j].y += ny * p; const rv = (b[j].vx - b[i].vx) * nx + (b[j].vy - b[i].vy) * ny; if (rv < 0) { const k = rv * 0.58; b[i].vx += nx * k; b[i].vy += ny * k; b[j].vx -= nx * k; b[j].vy -= ny * k; } } } b.forEach((q) => { if (op < 1 && q.y > T0 - 60 && q.y < GY + 40 && abs(q.x - X) < 330) { const u = cl((q.y - T0) / (GY - T0)), w = lp(WT, WB, u) + op * 500 * (q.y > GY - 400 ? 1 : 0), nx = 0.98, ny = -0.2; [-1, 1].forEach((sd) => { const e = (q.x - X) * sd + q.r - w; if (e > 0) { q.x -= sd * e * nx; const v = q.vx * sd; if (v > 0) q.vx = -v * sd * 0.25; } }); } if (q.y + q.r > GY) { q.y = GY - q.r; if (q.vy > 0) q.vy *= -0.24; q.vx *= 0.995; } }); } if (op > 0.2) b.forEach((q) => { q.vx += (q.x < X ? -1 : 1) * (0.024 + 0.00003 * abs(q.x - X)) * (1 + max(0, f - 400) / 40) * (q.y > GY - 190 ? 1 : 0.5); }); } b.forEach((q) => { q.a += q.vx * 2 / q.r; }); out.push(b.map((q) => [q.x, q.y, q.a, q.r])); } return out; };
const BG = (c) => { c.fillStyle = LG(c, 0, 0, 0, 780, '#f2eee9', '#fcfaf7'); c.fillRect(0, 0, W, H); c.fillStyle = LG(c, 0, 780, 0, H, '#fcfaf7', '#e6ddd3'); c.fillRect(0, 780, W, 300); glow(c, 560, 250, 820, '#ffffff', 0.9); glow(c, 1700, 900, 700, '#f6dcc8', 0.35); };
const PB = []; const peb = (k) => (PB[k] ??= (() => { const c = mk(120, 120), r = mulberry32(k + 5), b = ['#c9683c', '#b4552e', '#d97f50', '#a84a2a', '#c2744c'][k]; M(c, N(11, (i) => { const a = i * TAU / 11, d = 55 * (0.95 + r() * 0.08); return [60 + cos(a) * d, 60 + sin(a) * d]; }), b); N(70, () => { const a = r() * TAU, d = sqrt(r()) * 48; E(c, 60 + cos(a) * d, 60 + sin(a) * d, 1.5 + r() * 5, 1 + r() * 3.4, al(r() > 0.5 ? sh(b, 0.3) : sh(b, -0.4), 0.5), null, 0, r() * 3); }); return c.canvas; })());
const DRAW = (c, t0) => {
  const t = fr(t0 + 0.52); SM ??= sim(); const f = floor(fr(t) * 600 + 0.001) % 600, S0 = SM[f]; const op = f > 372 ? ss(372, 420, f) * (1 - ss(545, 598, f)) : 0, lift = op * 560; const T0 = 520;
  E(c, X + 40, GY + 8, 250, 20, al('#7a5a44', 0.3 * (1 - op) + 0.02)); S0.forEach(([x, y, , r]) => { const h = (GY - y - r) / 300; if (h < 1 && y > 0) E(c, x + 14 * h + 6, GY + 3, r * (1.1 + h * 0.5), 7, al('#7a5a44', 0.3 * (1 - h))); });
  const pot = (fb) => at(c, X, GY - lift, 0, 1, () => { const H0 = GY - T0, wt = 250, wb = 166; if (!fb) { E(c, 0, -H0, wt, 40, '#ddd6ce'); P(c, [[-wt, -H0], [wt, -H0], [wb, 0], [-wb, 0]], al('#cfc6bc', 0.45)); return; } N(13, (i) => { const a = (i + 0.5) / 13 * PI, x0 = -cos(a) * wt, x1 = -cos(a) * wb, w = 5 + 9 * sin(a); P(c, [[x0 - w, -H0 + 34 * sin(a)], [x0 + w, -H0 + 34 * sin(a)], [x1 + w * 0.8, 20 * sin(a)], [x1 - w * 0.8, 20 * sin(a)]], LG(c, x0 - w, 0, x0 + w, 0, '#ffffff', '#f4f0eb', '#cfc6bc')); }); [0.34, 0.67, 1].forEach((u) => { const w = lp(wt, wb, u), y = lp(-H0, 0, u), ry = lp(38, 22, u); c.beginPath(); c.ellipse(0, y, w + 2, ry, 0, 0, PI); pt(c, null, '#cfc6bc', 21); c.beginPath(); c.ellipse(0, y - 3, w + 2, ry, 0, 0, PI); pt(c, null, '#fdfbf9', 14); }); c.beginPath(); c.ellipse(0, -H0, wt + 18, 46, 0, 0, PI); pt(c, null, '#cfc6bc', 31); c.beginPath(); c.ellipse(0, -H0 - 4, wt + 18, 46, 0, 0, PI); pt(c, null, '#ffffff', 23); });
  pot(false); const go = win(t, 0.4, 0.52, 0.6, 0.66);
  S0.forEach(([x, y, a, r], i) => { if (y < -60 || x < -60 || x > W + 60) return; at(c, x, y, a, r / 55, () => c.drawImage(peb(i % 5), -60, -60, 120, 120)); C(c, x, y, r, RG(c, x - r * 0.4, y - r * 0.5, r * 1.75, al('#ffe9d4', 0.62), al('#ffe9d4', 0.05), al('#4a1a08', 0.3), al('#4a1a08', 0.66))); });
  if (go > 0.01) { const bx = X, by = T0 + 30; at(c, bx, by, 0.03 * wave(t, 3), go, () => { M(c, [[0, 10], [-4, -60], [3, -130]], null, '#6fa54a', 11, true); [-1, 1].forEach((d) => { leaf(c, 2, -125, d > 0 ? -0.42 : PI + 0.42, 118, 37, '#86c25a', '#d2eeb0', -6); leaf(c, 0, -72, d > 0 ? -0.1 : PI + 0.1, 78, 23, '#6fae4a', '#c4e6a0'); }); leaf(c, 3, -130, -PI / 2, 58, 15, '#a9dc7a', '#e2f7c8'); }); }
  pot(true);
};
export const G0579ClayPebbles = () => <Scene bg={BG} d={DRAW} />;
