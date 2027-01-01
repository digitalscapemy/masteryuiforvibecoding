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
const IN = '#17204a', CR = '#f4e6c8', OR = '#ef6a2e';
const BG = (c) => { c.fillStyle = IN; c.fillRect(0, 0, W, H); C(c, 1480, 300, 170, CR); const r = mulberry32(4); N(70, (i) => { const a = r() * TAU, q = 185 + r() * 210; c.beginPath(); c.arc(1480, 300, q, a, a + 0.1 + r() * 0.35); pt(c, null, al(CR, 0.7), 2 + r() * 4); }); N(40, () => { const x = 900 + r() * 1000, y = r() * 620; at(c, x, y, r(), 1, () => { L(c, -7, 0, 7, 0, CR, 3); L(c, 0, -7, 0, 7, CR, 3); }); }); };
const sea = (c, t) => { for (let j = 0; j < 9; j++) { const y = 770 + j * 34; for (let i = 0; i < 15; i++) { const x = fr((i * 150 + j * 67 + (j % 2 ? 150 : -150) * t) / 2250) * 2250 - 150, w = 40 + ((j * 53) % 34); c.beginPath(); c.moveTo(x - w, y); c.quadraticCurveTo(x, y - 14 - j, x + w, y); c.quadraticCurveTo(x, y - 6, x - w, y); pt(c, CR); } } };
const TX = 560;
const DRAW = (c, t) => {
  c.fillStyle = '#0f1636'; c.fillRect(0, 735, W, 400); sea(c, t); P(c, [[1180, 735], [1330, 700], [1500, 712], [1720, 690], [1930, 735]], '#0f1636'); N(8, (i) => L(c, 1260 + i * 78, 728, 1290 + i * 78, 712, CR, 4));
  // batang menatal ke bawah
  R(c, TX - 190, -20, 380, H + 40, CR); const sp = 120, off = fr(t * 4) * sp; N(12, (i) => { const y = -sp + i * sp + off; c.beginPath(); c.moveTo(TX - 190, y); c.quadraticCurveTo(TX, y + 52, TX + 190, y); c.lineTo(TX + 190, y + 20); c.quadraticCurveTo(TX, y + 78, TX - 190, y + 20); pt(c, IN); N(15, (k) => { const u = (k + 0.5) / 15, x = TX - 180 + u * 360, yy = y + 32 + 52 * 4 * u * (1 - u) * 0.5; L(c, x, yy, x + 3, yy + 34 + ((k * 7) % 5) * 7, al(IN, 1), 3 + 7 * u * u); }); });
  P(c, [[TX + 120, -20], [TX + 192, -20], [TX + 192, H + 20], [TX + 120, H + 20]], al(IN, 0.35));
  // pelepah atas
  N(6, (i) => { const a = 0.25 + i * 0.5, q = a + 0.03 * wave(t, 1, i * 0.2); at(c, TX + 10, -150, q, 1, () => { N(15, (m) => { const u = 0.25 + m * 0.05, x = 470 * u; [1, -1].forEach((s) => P(c, [[x, 0], [x + 46, s * (150 * sin(PI * (u * 0.9)))], [x + 26, 0]], i % 2 ? OR : '#2b3b86', IN, 4)); }); L(c, 0, 0, 470, 0, CR, 9); }); });
  // ketam
  const step = (ph) => { const k = fr(4 * t + ph); return k < 0.4 ? [-1 + 2 * ss(0, 0.4, k), sin(PI * k / 0.4)] : [1 - 2 * ((k - 0.4) / 0.6), 0]; }; // maju, angkat
  const bob = 7 * sin(TAU * 8 * t); at(c, TX + 10, 700 + bob, 0.05 * sin(TAU * 4 * t), 0.98, () => {
    const leg = (s, i, ph) => { const [f, l] = step(ph), bx = s * (70 + i * 5), by = -50 + i * 72, kx = s * (215 - i * 10 + l * 22), ky = by - 74 + i * 26 - f * 20, ex = s * (196 - i * 24 + l * 30), ey = by + 44 + i * 30 - f * 42; const pth = [[bx, by], [kx, ky], [ex, ey]]; P(c, pth, null, IN, 62 - i * 5, true); P(c, pth, null, OR, 42 - i * 5, true); N(4, (m) => { const u = 0.25 + m * 0.2; L(c, lp(bx, kx, u) - 6, lp(by, ky, u) - 13, lp(bx, kx, u) + 7, lp(by, ky, u) + 13, IN, 5); }); P(c, [[ex - 15, ey - 6], [ex + 15, ey - 6], [ex - s * 12, ey + 44]], OR, IN, 8); C(c, kx, ky, 15, CR, IN, 7); };
    [-1, 1].forEach((s) => N(3, (i) => leg(s, i, i * 0.33 + (s > 0 ? 0.5 : 0))));
    // abdomen + karapas
    M(c, [[-92, 60], [-112, 150], [-66, 232], [0, 252], [66, 232], [112, 150], [92, 60]], OR, IN, 14); N(4, (i) => { c.beginPath(); c.arc(0, 60 + i * 40, 92 - i * 6, 0.35, PI - 0.35); pt(c, null, IN, 9); c.beginPath(); c.arc(0, 72 + i * 40, 88 - i * 8, 0.7, PI - 0.7); pt(c, null, CR, 5); }); M(c, [[-60, -150], [-104, -60], [-108, 30], [-50, 86], [50, 86], [108, 30], [104, -60], [60, -150], [0, -176]], OR, IN, 14); N(7, (i) => { [-1, 1].forEach((s) => { c.beginPath(); c.moveTo(s * 12, -140 + i * 30); c.quadraticCurveTo(s * 44, -134 + i * 30, s * (78 - abs(i - 3) * 6), -112 + i * 27); pt(c, null, i % 2 ? CR : IN, 6); }); });
    [-1, 1].forEach((s) => { L(c, s * 26, -160, s * 40, -204, IN, 16); C(c, s * 42, -208, 17, CR, IN, 8); C(c, s * 42 + 2, -210, 6, IN); M(c, [[s * 12, -172], [s * 60, -270 + 10 * wave(t, 2)], [s * (130 + 16 * wave(t, 3, 0.2)), -330]], null, OR, 7, true); });
    // sepit
    [-1, 1].forEach((s) => { const [f] = step(s > 0 ? 0.25 : 0.75), a = s * (0.25 + 0.06 * f), ex = s * 178, ey = -232 - f * 30; P(c, [[s * 84, -96], [s * 176, -130 - f * 14], [ex, ey]], null, IN, 82, true); P(c, [[s * 84, -96], [s * 176, -130 - f * 14], [ex, ey]], null, OR, 58, true); const o = 0.14 + 0.16 * max(0, wave(t, 4, s * 0.2)); at(c, ex, ey, a - s * 0.5, 1, () => { M(c, [[-50, 10], [-62, -60], [-22, -128], [-4, -150], [0, -96], [6, -50], [50, 10], [0, 34]], OR, IN, 13); at(c, 22 * s, -28, s * o, 1, () => M(c, [[-18, 12], [-8, -62], [10, -116], [32, -58], [30, 12]], OR, IN, 12)); N(4, (i) => L(c, -40 + i * 10, -6 - i * 22, -14 + i * 8, -14 - i * 20, CR, 6)); }); });
  });
};
export const G0422CoconutCrabClimb = () => <Scene bg={BG} d={DRAW} />;
