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
const IN = '#23306a', OR = '#f0812c', YL = '#f8c83c', CR = '#fbf0d6', RD = '#c9362c', BK = '#1c1624';
const BG = (c) => { c.fillStyle = OR; c.fillRect(0, 0, W, H); for (let j = 0; j < 6; j++) for (let i = 0; i < 10; i++) { const x = i * 216 + (j % 2) * 108 - 20, y = j * 200 + 40, k = (i + j) % 2; N(5, (q) => { const r = 96 - q * 19; C(c, x, y, r, [YL, IN, OR, CR, RD][(q + k) % 5]); }); N(16, (q) => at(c, x, y, q * TAU / 16, 1, () => P(c, [[60, -5], [88, 0], [60, 5]], k ? CR : BK))); } for (let j = 0; j < 7; j++) for (let i = 0; i < 11; i++) { const x = i * 216 + (j % 2 ? 0 : 108) - 20, y = j * 200 - 60; P(c, [[x, y - 40], [x + 40, y], [x, y + 40], [x - 40, y]], IN); P(c, [[x, y - 20], [x + 20, y], [x, y + 20], [x - 20, y]], YL); } C(c, 960, 500, 620, CR); N(48, (i) => at(c, 960, 500, i * TAU / 48, 1, () => P(c, [[620, -30], [682, 0], [620, 30]], i % 2 ? RD : IN))); C(c, 960, 500, 604, null, IN, 12); C(c, 960, 500, 574, null, OR, 7); };
const DRAW = (c, t) => {
  t = fr(t + 0.04); const n = 4, X = 960, MY = 660, P1 = [fr(n * t), fr(n * t + 0.5)], yy = (f) => { const u = f < 0.6 ? sin(PI / 2 * ss(0, 0.6, f)) : 1 - pow((f - 0.6) / 0.4, 2); return -330 * u; }, hits = P1.map((f) => f);
  c.beginPath(); c.ellipse(X, 985, 430, 46, 0, 0, TAU); pt(c, IN); N(20, (i) => P(c, [[X - 380 + i * 40, 985], [X - 360 + i * 40, 966], [X - 340 + i * 40, 985], [X - 360 + i * 40, 1004]], i % 2 ? YL : RD));
  const near = min(...P1.map((f) => min(f, 1 - f))), sh3 = 1 - 0.012 * Math.exp(-near * 30);
  // dalam lesung
  E(c, X, MY, 226, 54, BK); E(c, X, MY + 12, 190, 36, '#c98f2f'); N(40, (i) => { const a = i * 2.4, d = sqrt((i + 0.5) / 40); E(c, X + cos(a) * d * 176, MY + 12 + sin(a) * d * 30 - 4 * Math.exp(-near * 20), 11, 7, i % 2 ? YL : CR); });
  // bijirin melompat
  P1.forEach((f, m) => N(20, (i) => { const k = f * 1.35; if (k > 1) return; const e = -PI / 2 + (fr(i * 0.618) - 0.5) * 1.5, v = 210 + (i * 53) % 190, x = X + (m ? 70 : -70) + cos(e) * v * k, y = MY + sin(e) * v * k * 1.5 + 440 * k * k; if (y > MY + 20) return; E(c, x, y, 10, 7, i % 3 ? YL : CR, BK, 2.5, i + k * 8); }));
  // alu
  P1.forEach((f, m) => { const s = m ? 1 : -1, y = MY + 46 + yy(f), x = X + s * 74, a = s * 0.085; at(c, x, y, a, 1, () => { M(c, [[-44, -10], [-40, -150], [-22, -240], [-22, -560], [-36, -640], [-36, -820], [36, -820], [36, -640], [22, -560], [22, -240], [40, -150], [44, -10], [26, 16], [-26, 16]], m ? '#a8562c' : '#8a3f24', BK, 9); R(c, -30, -130, 14, 96, al(CR, 0.5), 7); [-220, -200, -600, -620].forEach((q, i) => R(c, -24 - (i > 1 ? 8 : 0), q - 6, 48 + (i > 1 ? 16 : 0), 11, i % 2 ? YL : IN)); N(5, (i) => P(c, [[-28, -660 - i * 30], [0, -678 - i * 30], [28, -660 - i * 30], [0, -642 - i * 30]], i % 2 ? CR : OR, BK, 3)); }); const im = f < 0.16 ? 1 - f / 0.16 : 0; if (im > 0) N(5, (i) => { const e = -PI / 2 + (i - 2) * 0.5; L(c, x + cos(e) * 120 * (1.4 - im), MY - 30 + sin(e) * 60 * (1.6 - im), x + cos(e) * 160 * (1.5 - im), MY - 30 + sin(e) * 86 * (1.7 - im), RD, 11 * im + 1); }); });
  // dinding hadapan lesung
  at(c, X, 985, 0, [1 / sh3, sh3], () => { c.beginPath(); c.ellipse(0, MY - 985, 250, 62, 0, 0, PI); c.bezierCurveTo(-250, -170, -130, -150, -112, -96); c.bezierCurveTo(-110, -50, -190, -50, -196, 0); c.lineTo(196, 0); c.bezierCurveTo(190, -50, 110, -50, 112, -96); c.bezierCurveTo(130, -150, 250, -170, 250, MY - 985); c.closePath(); pt(c, '#a8562c', BK, 10); c.beginPath(); c.ellipse(0, MY - 985, 250, 62, 0, 0, PI); c.ellipse(0, MY - 985, 222, 50, 0, PI, 0, true); c.closePath(); pt(c, '#d98a4a', BK, 6); N(11, (i) => { const u = (i - 5) / 5.6, x = u * 226, y = -236 + 34 * (1 - u * u); P(c, [[x - 19, y], [x, y - 30], [x + 19, y], [x, y + 30]], i % 2 ? YL : CR, BK, 4); }); N(13, (i) => { const u = (i - 6) / 6.6; L(c, u * 176, -172 + 26 * (1 - u * u), u * 176, -150 + 26 * (1 - u * u), IN, 9); }); N(9, (i) => P(c, [[-176 + i * 40, -8], [-158 + i * 40, -36], [-140 + i * 40, -8]], i % 2 ? RD : YL, BK, 3)); });
};
export const G0515TwinPestles = () => <Scene bg={BG} d={DRAW} />;
