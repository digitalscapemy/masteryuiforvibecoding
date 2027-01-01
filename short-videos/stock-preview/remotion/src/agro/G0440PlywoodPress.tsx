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
const BG = (c) => { c.fillStyle = LG(c, 0, 0, W, H, '#3d4a57', '#2b3540', '#1d252d'); c.fillRect(0, 0, W, H); glow(c, 740, 520, 800, '#8fa9bf', 0.25); E(c, 740, 985, 560, 60, RG(c, 740, 985, 560, al('#0c1116', 0.7), al('#0c1116', 0))); };
const TX = (() => { let o; return () => (o ??= N(2, (d) => { const c = mk(600, 600, 1), r = mulberry32(4 + d); c.fillStyle = d ? '#e0b273' : '#f0cf96'; c.fillRect(0, 0, 600, 600); if (d) { c.translate(600, 0); c.rotate(PI / 2); } N(95, (i) => { const y = i * 6.4, a = 6 + r() * 12, p = r() * 6; c.beginPath(); for (let x = 0; x <= 600; x += 20) c.lineTo(x, y + a * sin(x / 130 + p) * 0.5 + 22 * Math.exp(-(((x - 320) / 90) ** 2)) * (y < 300 ? -1 : 1) * Math.exp(-(((y - 300) / 140) ** 2))); pt(c, null, al(r() > 0.5 ? '#a8713a' : '#c99450', 0.5), 1 + r() * 2.6); }); E(c, 320, 300, 30, 15, '#8a5628'); E(c, 320, 300, 18, 8, '#5e3616'); return c.canvas; })); })();
const DRAW = (c, t) => {
  const o = 0.5 - 0.5 * cos(TAU * t), op = o * o * (3 - 2 * o), n = 7, th = 30, gap = lp(0, 74, op), tot = n * th + (n - 1) * gap, yb = 830 + 26 * op, ax = [0.866 * 440, 0.5 * 400], ay = [-0.866 * 440, 0.5 * 400], X = 740, tx = TX();
  const plate = (y, up) => { const k = '#a9bccb', p = (a, b, dy) => [X + ax[0] * a * 1.12 + ay[0] * b * 1.12, y + ax[1] * a * 1.12 + ay[1] * b * 1.12 - 200 * 1.12 + dy]; P(c, [p(0, 1, 0), p(1, 1, 0), p(1, 1, 36), p(0, 1, 36)], sh(k, -0.35)); P(c, [p(1, 0, 0), p(1, 1, 0), p(1, 1, 36), p(1, 0, 36)], sh(k, -0.55)); P(c, [p(0, 0, 0), p(1, 0, 0), p(1, 1, 0), p(0, 1, 0)], LG(c, X - 400, y - 200, X + 400, y + 100, '#dfe9ef', '#8fa3b2')); };
  plate(yb + th + 4);
  for (let i = 0; i < n; i++) { const y = yb - i * (th + gap), d = i % 2, p = (a, b, dy = 0) => [X + ax[0] * a + ay[0] * b, y + ax[1] * a + ay[1] * b - 200 + dy]; 
    if (i && gap > 3) { P(c, [p(0, 0, th + gap * 0.92), p(1, 0, th + gap * 0.92), p(1, 1, th + gap * 0.92), p(0, 1, th + gap * 0.92)], al('#1a120a', 0.16 * op)); }
    P(c, [p(0, 1), p(1, 1), p(1, 1, th), p(0, 1, th)], d ? '#9c6a36' : '#c79654'); P(c, [p(1, 0), p(1, 1), p(1, 1, th), p(1, 0, th)], d ? '#a87440' : '#7d5226'); N(36, (j) => { const u = (j + 0.5) / 36; if (d) { L(c, ...p(u, 1, 4), ...p(u, 1, th - 4), al('#5e3a18', 0.4), 2); } else { L(c, ...p(1, u, 4), ...p(1, u, th - 4), al('#4a2c10', 0.45), 2); } }); N(4, (j) => { if (d) L(c, ...p(1, 0, 5 + j * 7), ...p(1, 1, 5 + j * 7), al('#5e3a18', 0.35), 1.6); else L(c, ...p(0, 1, 5 + j * 7), ...p(1, 1, 5 + j * 7), al('#7d5226', 0.4), 1.6); });
    const q = p(0, 0); c.save(); c.transform(ax[0] / 600, ax[1] / 600, ay[0] / 600, ay[1] / 600, q[0], q[1]); c.drawImage(tx[d], 0, 0); c.restore(); P(c, [p(0, 0), p(1, 0), p(1, 1), p(0, 1)], LG(c, X - 380, y, X + 380, y, al('#fff4d8', 0.25), al('#3a2208', 0.16)), al('#fff0cc', 0.5), 2);
    if (i < n - 1) { const gl2 = ss(0.25, 0.8, op); ga(c, gl2, () => N(9, (j) => { const u = 0.08 + j * 0.105, k = fr(2 * t + j * 0.13 + i * 0.2); M(c, N(9, (m) => { const v = 0.06 + m * 0.11; return p(u + 0.016 * sin(m * 2 + i), v); }), null, al('#fffaf0', 0.5), 7, true); })); } }
  plate(yb - (n - 1) * (th + gap) - 44 - 120 * op - 6); const yy = yb - (n - 1) * (th + gap) - 250 - 120 * op - 10; R(c, X - 46, -40, 92, yy + 60, LG(c, X - 46, 0, X + 46, 0, '#6d8292', '#e4edf2', '#8296a5', '#4d606f'), 8); R(c, X - 92, yy + 6, 184, 42, LG(c, X - 92, 0, X + 92, 0, '#5a6f7f', '#c9d6de', '#48596a'), 10); R(c, X - 72, -40, 144, max(40, yy * 0.45), LG(c, X - 72, 0, X + 72, 0, '#d9922e', '#ffce73', '#b06f18'), 10);
  const pr = 1 - op; N(3, (i) => { [-1, 1].forEach((s) => { const k = fr(2 * t + i / 3); P(c, [[X + s * (470 + 0), 300 + k * 130 + i * 0], [X + s * 500, 330 + k * 130], [X + s * 530, 300 + k * 130]], null, al('#ffce73', pr * sin(PI * k)), 8, true); }); });
};
export const G0440PlywoodPress = () => <Scene bg={BG} d={DRAW} />;
