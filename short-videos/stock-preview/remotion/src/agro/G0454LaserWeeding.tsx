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
const GY = 850;
const BG = (c) => { c.fillStyle = LG(c, 0, 0, 0, GY, '#05070d', '#0a1420', '#10251f'); c.fillRect(0, 0, W, H); const r = mulberry32(4); N(120, () => C(c, r() * W, r() * 420, 0.8 + r() * 1.3, al('#bfffe9', 0.2 + r() * 0.5))); P(c, [[0, 640], ...N(49, (i) => [i * 41, 610 + 30 * sin(i * 0.2) + 14 * sin(i * 0.5)]), [W, H], [0, H]], '#07120f'); P(c, N(49, (i) => [i * 41, 610 + 30 * sin(i * 0.2) + 14 * sin(i * 0.5)]), null, al('#2affb0', 0.35), 2.5, true); c.fillStyle = LG(c, 0, GY, 0, H, '#150f0d', '#060404'); c.fillRect(0, GY, W, 240); N(5, (i) => L(c, 0, GY + 24 + i * i * 12, W, GY + 24 + i * i * 12, al('#2affb0', 0.1), 2)); };
const gl = (c, f, k, w, a = 1) => { f(al(k, 0.12 * a), w * 6); f(al(k, 0.3 * a), w * 3); f(al(k, a), w * 1.2); f(al('#ffffff', 0.8 * a), w * 0.4); };
const DRAW = (c, t) => {
  t = fr(t + 0.1); L(c, 0, GY, W, GY, al('#2affb0', 0.5), 3); const SP = 192, mv = fr(t * 2) * SP * 2, seq = floor(t * 2 + 1e-9);
  const HD = N(5, (i) => 570 + i * 215);
  // lobak merah
  N(15, (i) => { const x = (i - 1) * SP - mv; gl(c, (k, w) => N(7, (q) => { const a = -PI / 2 + (q - 3) * 0.3 + 0.05 * wave(t, 2, q * 0.1 + i * 0.5), l = 120 - abs(q - 3) * 14, ex = x + cos(a) * l, ey = GY + sin(a) * l; L(c, x, GY - 4, ex, ey, k, w); if (w < 6) N(3, (m) => { const u = 0.45 + m * 0.2; [-1, 1].forEach((s) => L(c, lp(x, ex, u), lp(GY - 4, ey, u), lp(x, ex, u) + cos(a + s * 0.8) * 20, lp(GY - 4, ey, u) + sin(a + s * 0.8) * 20, k, w * 0.8)); }); }), '#2affb0', 2.4, 0.8); P(c, [[x - 20, GY + 6], [x + 20, GY + 6], [x + 3, GY + 118], [x - 3, GY + 118]], al('#ff8a3a', 0.16), '#ff8a3a', 3.5); N(3, (q) => L(c, x - 12 + q * 2, GY + 28 + q * 24, x + 4, GY + 28 + q * 24, al('#ffb47a', 0.8), 2.5)); });
  // rumpai: muncul kanan, mati bila ditembak
  N(15, (i) => { const wid = i, x = (i - 0.5) * SP - mv; HD.forEach(() => {}); const hi = HD.findIndex((h) => abs(x - h) < 1e9 && false); const target = HD[((i + 2 * seq) % 4 + 4) % 4 + (((i + 2 * seq) % 4 + 4) % 4 > 1 ? 1 : 0)]; const d = x - target, dead = ss(-50, -125, d), a = 1 - dead; 
    if (a > 0.02) gl(c, (k, w) => N(5, (q) => { const an = -PI / 2 + (q - 2) * 0.55; L(c, x, GY - 2, x + cos(an) * 46, GY + sin(an) * 46, k, w); }), '#d15aff', 2, a * 0.9);
    const fire = 1 - ss(105, 150, abs(d)) ; if (fire > 0.02) { const y0 = 560, fl = 0.75 + 0.25 * sin(TAU * 60 * t + i); gl(c, (k, w) => L(c, target, y0, x, GY - 20, k, w), '#ff2a3a', 3.2, fire * fl); glow(c, x, GY - 18, 130, '#ff5a3a', fire * fl); N(12, (q) => { const k = fr(6 * t + q * 0.618), an = -PI * fr(q * 0.377); C(c, x + cos(an) * 90 * k, GY - 18 + sin(an) * 100 * k + 50 * k * k, 3.5 * (1 - k) + 1, al('#ffd27a', fire * (1 - k))); }); }
    if (dead > 0.05 && d > -360) N(4, (q) => { const k = fr(2 * t + q / 4); glow(c, x + 12 * sin(k * 6 + q), GY - 20 - k * 110, 16 + 26 * k, '#a8b8c8', 0.4 * (1 - k) * (1 - ss(-200, -360, d))); }); });
  // mesin
  const bob = 2 * wave(t, 6); at(c, 0, bob, 0, 1, () => { P(c, [[520, 330], [1470, 330], [1510, 400], [1510, 500], [480, 500], [480, 400]], '#0b1a20'); gl(c, (k, w) => P(c, [[520, 330], [1470, 330], [1510, 400], [1510, 500], [480, 500], [480, 400]], null, k, w), '#38d8ff', 3.4); gl(c, (k, w) => { L(c, 560, 400, 1430, 400, k, w); }, '#38d8ff', 1.6, 0.6); N(22, (i) => { const k = 0.3 + 0.7 * pow(0.5 + 0.5 * sin(TAU * (2 * t - i / 22)), 4); R(c, 566 + i * 39, 358, 24, 12, al('#2affb0', k), 4); });
    HD.forEach((x, i) => { P(c, [[x - 34, 500], [x + 34, 500], [x + 22, 552], [x - 22, 552]], '#101f28', '#ff5a6a', 3.5); C(c, x, 556, 11, '#ffffff'); glow(c, x, 556, 46, '#ff2a3a', 0.7); C(c, x, 450, 16, null, '#38d8ff', 3); });
    [[430, 1], [1560, -1]].forEach(([x]) => { gl(c, (k, w) => C(c, x, 726, 122, null, k, w), '#38d8ff', 3); C(c, x, 726, 118, '#081319'); gl(c, (k, w) => C(c, x, 726, 46, null, k, w), '#38d8ff', 2); N(14, (i) => { const a = -TAU * 2 * t * (2 * SP * 1) / (TAU * 122) * 0 - TAU * t + (i / 14) * TAU; L(c, x + cos(a) * 100, 726 + sin(a) * 100, x + cos(a) * 120, 726 + sin(a) * 120, '#38d8ff', 6); L(c, x + cos(a) * 46, 726 + sin(a) * 46, x + cos(a) * 92, 726 + sin(a) * 92, al('#38d8ff', i % 2 ? 0.1 : 0.45), 2.5); }); gl(c, (k, w) => L(c, x, 680, x + (x < 900 ? 80 : -80), 470, k, w), '#38d8ff', 3); }); });
};
export const G0454LaserWeeding = () => <Scene bg={BG} d={DRAW} />;
