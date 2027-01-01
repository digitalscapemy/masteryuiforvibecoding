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
const G1 = '#e9c46a', G2 = '#b98a35';
const BG = (c) => { c.fillStyle = RG(c, 1200, 420, 1400, '#123a33', '#0b2723', '#061613'); c.fillRect(0, 0, W, H); const r = mulberry32(7); N(150, () => C(c, r() * W, r() * H, 0.8 + r() * 1.6, al(G1, 0.1 + r() * 0.35)));
  N(15, (i) => { const a = PI * 0.52 + (i - 7) * 0.235, L1 = 820; at(c, 1500, 120, a, 1, () => { c.beginPath(); c.moveTo(0, 0); c.quadraticCurveTo(L1 * 0.5, 0, L1, (cos(a) > 0 ? 1 : -1) * 170); pt(c, null, al(G2, 0.35), 3); N(30, (m) => { const u = (m + 3) / 34, y = (cos(a) > 0 ? 1 : -1) * 170 * u * u; [1, -1].forEach((q) => L(c, L1 * u, y, L1 * (u + 0.1), y + q * 130 * sin(PI * (0.12 + u * 0.8)), al(G2, 0.22), 1.6)); }); }); }); };
const DRAW = (c, t) => {
  const sw = 0.018 * wave(t, 1);
  // mayang melengkung
  at(c, 1700, 130, sw, 1, () => { const sp = (w) => [[0, -40 - w], [-180, 40 - w], [-360, 170 - w * 0.9], [-480, 350 - w * 0.4], [-520, 470]]; const A = sp(38), B = sp(-38).reverse(); M(c, [...A, ...B], '#0f302a', G1, 4.5); N(8, (i) => { const w = 30 - i * 8.6; M(c, sp(w), null, al(G1, 0.35 + 0.12 * (i % 3)), 1.8, true); });
    N(11, (i) => { const u = 0.28 + i * 0.056, x = lp(-60, -470, u), y = lp(0, 330, u * u * 0.6 + u * 0.4) - 20; M(c, [[x - 26, y - 40], [x + 6, y - 6], [x + 34, y + 44]], null, '#f6e3ad', 5, true); M(c, [[x - 20, y - 44], [x + 12, y - 10], [x + 40, y + 40]], null, G2, 2, true); });
    P(c, [[-552, 452], [-494, 472], [-500, 498], [-556, 480]], '#f9ecc6', G1, 3); const f = fr(2 * t); E(c, -526, 496 + 8 * f, 7 + 7 * f, 8 + 12 * f, al('#fff3cf', 0.9)); N(3, (i) => E(c, -526, 488, 20 + i * 8 + 4 * wave(t, 2), 9 + i * 3, null, al(G1, 0.4 - i * 0.1), 1.5)); });
  const px = 1174, k = fr(2 * t), dy = 640 + 230 * k * k; { const q = 1 - ss(0.86, 0.99, k); ga(c, q, () => { E(c, px, dy, 13, 19 + 6 * k, '#fff3cf'); glow(c, px, dy, 60, G1, 0.5 * ss(0, 0.2, k)); }); }
  // tempayan
  const pot = [[-96, 0], [-122, 24], [-196, 110], [-204, 190], [-130, 258], [0, 272], [130, 258], [204, 190], [196, 110], [122, 24], [96, 0]].map(([x, y]) => [px + x, 768 + y]); M(c, pot, LG(c, px - 200, 0, px + 200, 0, '#16443b', '#0c2b26', '#071b18'), G1, 5); E(c, px, 768, 100, 23, '#06120f', G1, 5); 
  c.save(); c.beginPath(); c.ellipse(px, 768, 97, 20, 0, 0, TAU); c.clip(); E(c, px, 778, 92, 17, al(G1, 0.22)); N(3, (i) => { const q = fr(2 * t + i / 3); E(c, px, 777, 92 * q, 16 * q, null, al('#fff3cf', 1 - q), 3); }); c.restore();
  N(3, (j) => { const y = 850 + j * 52, w = [158, 196, 196][j]; c.beginPath(); c.ellipse(px, y, w, 24, 0, 0.12, PI - 0.12); pt(c, null, al(G1, 0.75), 2.5); }); N(13, (i) => { const a = 0.2 + (i / 12) * (PI - 0.4), x = px + cos(a) * 190, y = 880 + sin(a) * 24, x2 = px + cos(a) * 199, y2 = 926 + sin(a) * 24; P(c, [[x - 13 * sin(a), y], [x2, y2 - 6], [x + 13 * sin(a), y]], null, G1, 2.2); });
  M(c, [[px - 98, 764], [px - 150, 690], [px - 60, 560 + 20], [px + 70, 500], [1182, 500]], null, al(G1, 0), 1, true); [[-1, 0], [1, 0]].forEach(([q]) => M(c, [[px + q * 98, 764], [px + q * 84, 650], [px + q * 40, 540], [px + q * 8, 470]], null, G1, 3, true));
  // lebah kelulut kecil
  N(3, (i) => { const a = TAU * (t * (i === 1 ? -1 : 1) + i / 3), x = px - 40 + cos(a) * (190 + i * 26), y = 600 + sin(a * 2) * 60 + i * 20; at(c, x, y, sin(a) * 0.5, 1, () => { E(c, 0, 0, 13, 8, '#0b2723', G1, 2.5); L(c, -3, -7, -3, 7, G1, 2.5); L(c, 4, -7, 4, 7, G1, 2); const w = 0.5 + 0.5 * abs(wave(t, 30, i * 0.3)); E(c, -2, -11, 9, 8 * w, al('#fff3cf', 0.25), G1, 1.5, -0.4); E(c, 5, -11, 8, 7 * w, al('#fff3cf', 0.25), G1, 1.5, 0.4); }); });
};
export const G0420NiraTapping = () => <Scene bg={BG} d={DRAW} />;
