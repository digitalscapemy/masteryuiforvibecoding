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
const VX = 960, VY = 400;
const pj = (x, h, z) => { const s = 1 / z; return [VX + x * s * 900, VY + (1.1 - h) * s * 620, s]; };
const BG = (c) => { c.fillStyle = LG(c, 0, 0, 0, H, '#05040f', '#120a2c', '#1a0f2e'); c.fillRect(0, 0, W, H); const r = mulberry32(3); N(170, () => C(c, r() * W, r() * 380, 0.7 + r() * 1.5, al('#fff', 0.2 + r() * 0.6))); P(c, [[0, 410], ...N(40, (i) => [i * 50, 396 - 22 * abs(sin(i * 0.5)) - 10 * sin(i * 1.7)]), [W, 430], [0, 430]], '#0a0718'); };
const DRAW = (c, t) => {
  const RZ = lp(1.05, 9, 0.5 - 0.5 * cos(TAU * t)), rows = [-2.7, -1.35, 0, 1.35, 2.7], lit = (x, z) => 0.1 + 0.9 * Math.exp(-(((z - RZ) / (0.42 + 0.14 * RZ)) ** 2)) * Math.exp(-((x / 1.7) ** 2));
  const gq = []; for (let i = 0; i < 26; i++) gq.push(0.55 * pow(1.13, i)); for (let i = 24; i >= 0; i--) { const z0 = gq[i], z1 = gq[i + 1], a = pj(-4, 0, z0), b = pj(4, 0, z0), d = pj(4, 0, z1), e = pj(-4, 0, z1), L1 = lit(0, (z0 + z1) / 2); P(c, [a, b, d, e], LG(c, a[0], 0, b[0], 0, '#0f0a1c', mix('#160e26', '#6a35d9', L1 * 0.8), '#0f0a1c')); }
  for (let i = 24; i >= 0; i--) { const z0 = gq[i], z1 = gq[i + 1], zm = (z0 + z1) / 2; rows.slice().sort((a, b) => abs(b) - abs(a)).forEach((x) => { const w = 0.3, h = 0.52, L1 = lit(x, zm), a = pj(x - w, h, z0), b = pj(x + w, h, z0), d = pj(x + w, h, z1), e = pj(x - w, h, z1), a0 = pj(x - w, 0, z0), b0 = pj(x + w, 0, z0), d0 = pj(x + w, 0, z1), e0 = pj(x - w, 0, z1), k = mix('#1d1630', '#a06bff', L1 * 0.75); if (x < 0) P(c, [b, d, d0, b0], sh(k, -0.1)); if (x > 0) P(c, [a, e, e0, a0], sh(k, -0.1)); P(c, [a, b, d, e], sh(k, -0.35)); P(c, [a, b, b0, a0], k);
      const r = mulberry32(floor(i * 31 + (x + 3) * 77)); N(5, (q) => { const px = x - w * 0.85 + w * 1.7 * (q + 0.5) / 5, p = pj(px, h, zm), s = p[2] * 105, g = mix('#16321f', '#7fe09a', L1 * 0.85), sw = 0.07 * wave(t, 2, r()); N(3, (m) => leaf(c, p[0], p[1], -PI / 2 + (m - 1) * 0.85 + sw + (r() - 0.5) * 0.4, s * (0.9 + r() * 0.4), s * 0.27, m % 2 ? g : sh(g, -0.2))); if (r() > 0.45) { const sx = p[0] + (r() - 0.5) * s, sy = p[1] + s * (0.45 + r() * 0.3); M(c, [[sx, sy - s * 0.24], [sx + s * 0.22, sy - s * 0.13], [sx + s * 0.13, sy + s * 0.15], [sx, sy + s * 0.29], [sx - s * 0.13, sy + s * 0.15], [sx - s * 0.22, sy - s * 0.13]], mix('#4a101c', '#ff4a5c', 0.15 + L1 * 0.85)); } else if (r() > 0.5) C(c, p[0], p[1] - s * 0.5, s * 0.16, mix('#3f3a52', '#ffffff', L1)); }); });
    if (RZ >= z0 && RZ < z1) bot(c, t, RZ); }
};
const bot = (c, t, z) => { const [x, y, s] = pj(0, 0, z), S0 = s * 900; at(c, x, y, 0, S0 / 900, () => { glow(c, 0, -420, 1150, '#8f4dff', 0.5); [-610, 610].forEach((d) => { R(c, d - 42, -170, 84, 170, '#221a3a', 26); N(5, (i) => R(c, d - 40, -160 + fr(i / 5 + t * 3) * 150, 80, 10, al('#8a78c9', 0.5), 4)); R(c, d - 24, -690, 48, 540, LG(c, d - 24, 0, d + 24, 0, '#cfc4f2', '#8a78c9', '#3a2f63'), 12); }); R(c, -660, -760, 1320, 110, LG(c, 0, -760, 0, -650, '#f4f0ff', '#a99be0', '#4a3d7d'), 34); R(c, -250, -850, 500, 104, LG(c, 0, -850, 0, -746, '#ffffff', '#b9ace6'), 34); [-100, 0, 100].forEach((d, i) => C(c, d, -798, 18, i === floor(fr(t * 3) * 3) ? '#7dffc0' : '#4a3d7d')); N(7, (i) => { const d = -525 + i * 175; R(c, d - 62, -650, 124, 26, '#efe4ff', 12); glow(c, d, -634, 190, '#b47cff', 0.75); P(c, [[d - 60, -626], [d + 60, -626], [d + 150, -60], [d - 150, -60]], LG(c, 0, -626, 0, -60, al('#b98aff', 0.34 + 0.08 * wave(t, 6, i / 7)), al('#8f4dff', 0))); }); }); };
export const G0485UvNightStrawberry = () => <Scene bg={BG} d={DRAW} />;
