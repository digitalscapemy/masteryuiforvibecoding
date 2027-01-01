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
const IN = '#1f3c66', PP = '#f3e7cc';
const BG = (c) => { c.fillStyle = LG(c, 0, 0, 0, 560, '#2f5f92', '#8fb4c4', '#f0dcb4', '#f3c9a0'); c.fillRect(0, 0, W, H); C(c, 1450, 250, 92, '#d9573c'); const mt = (p, k, s) => { P(c, p, k, IN, 5); p.slice(1, -1).forEach(([x, y], i) => { if (i % 2 === 0) P(c, [[x, y], [x - 46, y + 74], [x - 16, y + 56], [x + 6, y + 92], [x + 26, y + 58], [x + 52, y + 78]], s, IN, 3); }); }; mt([[-20, 560], [180, 330], [330, 430], [520, 230], [760, 470], [900, 400], [1120, 560]], '#4f7f96', PP); mt([[820, 560], [1040, 420], [1180, 480], [1400, 360], [1640, 500], [1780, 430], [1960, 560]], '#6f9a8c', PP); [[240, 190], [980, 140], [1560, 420]].forEach(([x, y], i) => { N(3, (q) => { R(c, x - 190 + q * 60, y + q * 26, 380 - q * 30, 24, PP, 12, IN, 4); }); }); R(c, -10, 530, W + 20, 40, '#3f6a52', 0, IN, 5); N(40, (i) => E(c, i * 50, 530, 34, 22 + (i * 7) % 16, '#3f6a52', IN, 4)); R(c, -10, 540, W + 20, 34, '#3f6a52');
  c.fillStyle = LG(c, 0, 570, 0, H, '#d9dcc0', '#8fb9bd', '#3f7a96', '#24507a'); c.fillRect(0, 572, W, 520); };
const FG = (c) => { const r = mulberry32(4); for (let i = 0; i < 260; i++) { const y = r() * H; L(c, r() * W - 200, y, r() * W + 300, y + r() * 4, al('#3a2a14', 0.045), 2); } grain(c, 0.3); R(c, 14, 14, W - 28, H - 28, null, 0, IN, 9); };
const DRAW = (c, t) => {
  const pr = (x, z) => { const s = 1 / (0.32 + z * 0.95); return [960 + x * s * 0.62, 575 + 330 * (s - 0.72), s]; };
  N(26, (i) => { const y = 590 + i * i * 0.74, w = 30 + i * 9; N(7, (q) => { const x = fr((q * 0.1429 + i * 0.37) + 0.02 * wave(t, 2, i * 0.1)) * (W + 300) - 150; c.beginPath(); c.moveTo(x - w, y); c.quadraticCurveTo(x, y - 5 - i * 0.3 + 3 * wave(t, 3, i * 0.13 + q * 0.2), x + w, y); pt(c, null, al(i % 3 ? IN : PP, 0.5), 2 + i * 0.13); }); });
  const RX = 120 * wave(t, 1), ZR = 0.42, items = [{k: 1, z: ZR}]; for (let j = 0; j < 9; j++) { const z = 0.02 + (j + 0) * 0.2 + 0; [-3, -2, -1, 1, 2, 3, 4, -4].forEach((l) => items.push({k: 0, z, x: (l + (l > 0 ? -0.5 : 0.5)) * 440, l})); }
  // baris ditanam bergerak ke arah penonton
  const mv = fr(t * 4) * 0.2; items.forEach((o) => { if (!o.k) o.z -= mv - 0.1; }); items.sort((a, b) => b.z - a.z).forEach((o) => { const [x, y, s] = pr(o.x ?? RX, max(0.005, o.z)); if (o.k) return robot(c, t, x, y, s); if (x < -200 || x > W + 200 || o.z < -0.14) return; const a = ss(1.78, 1.5, o.z) * ss(-0.1, -0.02, o.z); ga(c, a, () => { const sw = 7 * wave(t, 2, o.x / 900 + o.z); N(7, (q) => { const e = -PI / 2 + (q - 3) * 0.2, l = (88 - abs(q - 3) * 9) * s * 0.9; const ex = x + cos(e) * l + sw * s * 0.4, ey = y + sin(e) * l; P(c, [[x - 3.5 * s, y], [x + 3.5 * s, y], [lp(x, ex, 0.6) + 3.5 * s, lp(y, ey, 0.6)], [ex + (q - 3) * 6 * s, ey]], q % 2 ? '#5f9a4c' : '#86b85a', IN, 2.2); }); c.beginPath(); c.ellipse(x, y + 2, 34 * s, 7 * s, 0, 0, TAU); pt(c, null, al(PP, 0.9), 3); N(3, (q) => L(c, x + (q - 1) * 9 * s, y + 8 * s, x + (q - 1) * 12 * s, y + 36 * s, al(IN, 0.35), 3)); }); });
};
const robot = (c, t, x, y, s0) => { const s = s0 * 1.25, b = 5 * wave(t, 3); N(4, (i) => { const k = fr(3 * t + i / 4); c.beginPath(); c.ellipse(x, y + 10, (110 + k * 190) * s, (22 + k * 42) * s, 0, 0, TAU); pt(c, null, al(PP, 1 - k), 7 * (1 - k) + 2); }); N(20, (i) => { const k = fr(2 * t + i / 20), q = i % 2 ? 1 : -1; M(c, N(6, (m) => { const e = m * 0.9 + i; return [x + q * (90 + k * 120) * s + cos(e) * (20 + 40 * k) * s, y + (26 + k * 60) * s + sin(e) * (8 + 14 * k) * s]; }), al('#8a6a44', 0.4 * (1 - k))); });
  at(c, x, y + b, 0.05 * wave(t, 2), s, () => { [-1, 1].forEach((q) => { E(c, q * 92, 4, 40, 22, '#d9573c', IN, 5); }); M(c, [[-118, -6], [-110, -62], [-50, -88], [50, -88], [110, -62], [118, -6], [60, 18], [-60, 18]], PP, IN, 6); M(c, [[-118, -10], [-60, -26], [60, -26], [118, -10], [60, 16], [-60, 16]], '#d9573c', IN, 4); R(c, -56, -84, 112, 34, '#2f5f92', 6, IN, 4); N(4, (i) => L(c, -42 + i * 28, -82, -42 + i * 28, -52, PP, 2.5)); M(c, [[-44, -96], [-50, -156], [0, -182], [50, -156], [44, -96], [0, -84]], PP, IN, 6); const bl = pulse(t, 0.4, 0.012); [-20, 20].forEach((q) => { E(c, q, -138, 7, 9 * (1 - bl) + 1, IN); }); M(c, [[-26, -116], [0, -126], [26, -116], [16, -102], [0, -98], [-16, -102]], '#f0a63a', IN, 5); L(c, 0, -182, 0, -214, IN, 6); C(c, 0, -220, 9, '#d9573c', IN, 4); N(3, (i) => { const k = fr(2 * t + i / 3); c.beginPath(); c.arc(0, -220, 16 + k * 40, -2.5, -0.64); pt(c, null, al(PP, 1 - k), 5); }); }); };
export const G0477PaddyDuckRobot = () => <Scene bg={BG} d={DRAW} fg={FG} />;
