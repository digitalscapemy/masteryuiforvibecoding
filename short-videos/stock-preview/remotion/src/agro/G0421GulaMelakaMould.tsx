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
const sP = (c, f, b = 16, y = 10) => shadow(c, 'rgba(70,36,10,0.42)', b, 6, y, f);
const BG = (c) => { c.fillStyle = '#f6e6c8'; c.fillRect(0, 0, W, H); sP(c, () => M(c, [[-100, 620], [300, 540], [800, 600], [1300, 520], [2050, 590], [2050, 1200], [-100, 1200]], '#efd5a6')); sP(c, () => M(c, [[-100, 740], [400, 700], [900, 740], [1500, 690], [2050, 730], [2050, 1200], [-100, 1200]], '#e5bf86')); N(6, (i) => { const x = 80 + i * 350, y = 330 + (i % 2) * 60; sP(c, () => { N(6, (j) => leaf(c, x, y, -2.6 + j * 0.42, 130, 17, j % 2 ? '#b9bf7c' : '#a7b06a')); }, 8, 5); }); sP(c, () => R(c, -40, 900, W + 80, 260, '#8b5a2e', 0), 24, -8); N(5, (i) => R(c, -40, 935 + i * 32, W + 80, 5, '#7a4c24')); grain(c, 0.15); };
const SP = 250;
const DRAW = (c, t) => {
  t = fr(t + 0.2); const PX = 1180, ph = fr(4 * t), mv = ss(0.68, 1, ph), q = floor(4 * t) + mv; 
  const fillOf = (x) => x > PX + 8 ? 0 : x < PX - 8 ? 1 : 1;
  const ring = (x, y, f, s) => { // acuan buluh: f = isi 0..1
    const w = 84, h = 168, S0 = (k, d, g) => { c.save(); c.translate(d, d * 1.5); ga(c, k ? 0.25 : 1, g); c.restore(); }; S0(1, 9, () => R(c, x - w, y, w * 2, h, '#4b280c', 12)); R(c, x - w, y, w * 2, h, LG(c, x - w, 0, x + w, 0, '#c6cc7e', '#a7b25c', '#7f8b3e'), 10); N(4, (i) => R(c, x - w + 22 + i * 38, y + 26, 5, h - 52, al('#6c7832', 0.4), 2)); R(c, x - w - 6, y + h * 0.62, w * 2 + 12, 20, '#8f9a48', 8); R(c, x - w - 6, y + h * 0.62, w * 2 + 12, 6, '#c3cb80', 3);
    E(c, x, y + 2, w, 25, '#e6e6ae'); E(c, x, y + 4, w - 15, 18, '#4a2a10'); if (f > 0) { clip(c, (q2) => q2.ellipse(x, y + 4, w - 15, 18, 0, 0, TAU), () => { const yy = y + 4 + 26 * (1 - f); E(c, x, yy, w - 13, 18, '#a7551a'); E(c, x - 12, yy - 3, 40, 9, '#d98a3a'); }); } };
  const items = N(10, (i) => i - 5); items.forEach((i) => { const rel = i - (fr(q) ), x = PX + (i - fr(q)) * SP; const f = i <= -1 ? 1 : i === 0 ? (mv > 0 ? 1 : ss(0.06, 0.6, ph)) : 0; ring(x, 735, f, 1); if (f > 0.6) N(2, (j) => { const k = fr(2 * t + j / 2 + (i + floor(4 * t)) * 0.25), a = (i === 0 ? ss(0.5, 0.68, ph) : i <= -5 ? 0 : i === -4 ? 1 - mv : 1) * sin(PI * k) * 0.5; M(c, N(5, (m) => [x + (j - 0.5) * 44 + 12 * sin(m * 1.3 + k * 6), 715 - k * 90 - m * 18]), null, al('#fffaf0', a), 9, true); }); });
  // periuk menuang: condong bila mengisi
  const pour = win(ph, 0.02, 0.1, 0.56, 0.66), tilt = 0.12 + 0.5 * pour, pv = [1390, 300]; const lip = (() => { const a = tilt, lx = -262, ly = -40; return [pv[0] + lx * cos(-a) - ly * sin(-a), pv[1] + lx * sin(-a) + ly * cos(-a)]; })();
  const lx = lip[0], ly = lip[1]; if (pour > 0.02) { const w = 15 * pour; const pth = [[lx, ly], [PX + 6, ly + 60], [PX, ly + 160], [PX, 742]]; M(c, pth.map(([a, b]) => [a + 7, b + 9]), null, al('#4b280c', 0.25), w * 1.6, true); M(c, pth, null, '#a7551a', w * 1.7, true); M(c, pth.map(([a, b]) => [a - 3, b]), null, '#e39a47', w * 0.5, true); E(c, PX, 744, 30 * pour, 9 * pour, '#e39a47'); }
  const ladle = (k) => at(c, pv[0], pv[1], -tilt, 1, () => { c.beginPath(); c.moveTo(-262, -44); c.bezierCurveTo(-240, 150, -120, 190, 20, 190); c.bezierCurveTo(150, 190, 220, 110, 230, -44); c.closePath(); pt(c, k ?? '#5d5148'); if (!k) { c.beginPath(); c.moveTo(-262, -44); c.bezierCurveTo(-240, 150, -120, 190, 20, 190); c.bezierCurveTo(-100, 150, -190, 80, -206, -44); pt(c, '#7c6e62'); } R(c, 210, -40, 360, 34, k ?? '#a06a38', 17); R(c, -270, -60, 508, 26, k ?? '#93857a', 13); if (!k) { R(c, 240, -36, 320, 9, '#c58f57', 5); E(c, -20, -58, 236, 15, '#a7551a'); N(5, (i) => C(c, -170 + i * 76, -62 + 3 * wave(t, 4, i * 0.3), 13 + 4 * wave(t, 3, i * 0.23), '#d98a3a')); } });
  c.save(); c.translate(14, 22); ga(c, 0.28, () => ladle('#4b280c')); c.restore(); ladle(null);
};
export const G0421GulaMelakaMould = () => <Scene bg={BG} d={DRAW} />;
