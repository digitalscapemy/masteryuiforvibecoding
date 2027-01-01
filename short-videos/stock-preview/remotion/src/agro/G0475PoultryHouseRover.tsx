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
const BG = (c) => { c.fillStyle = LG(c, 0, 0, 0, 620, '#5a3a2a', '#8f5c36', '#c98a4a'); c.fillRect(0, 0, W, H); const r = mulberry32(5); for (let i = 0; i < 24; i++) { R(c, i * 82, 0, 76, 640, al(i % 2 ? '#7a4c2e' : '#9a643c', 0.45), 3); N(6, () => L(c, i * 82 + 10 + r() * 56, r() * 600, i * 82 + 10 + r() * 56, r() * 600, al('#3a2216', 0.12), 3)); } P(c, [[0, 0], [W, 0], [1400, 130], [520, 130]], '#3f281c'); N(9, (i) => L(c, i * 240, 0, 520 + i * 110, 130, '#2e1c14', 15)); R(c, 0, 128, W, 22, '#6b4228'); [[330, 0], [960, 0], [1590, 0]].forEach(([x]) => { R(c, x - 120, 250, 240, 170, '#2f4a5f', 8); R(c, x - 108, 262, 216, 146, '#7fb4c9', 4); C(c, x + 50, 320, 26, '#fff4d0'); P(c, [[x - 108, 408], [x - 40, 360], [x + 30, 385], [x + 108, 350], [x + 108, 408]], '#4f8a78'); L(c, x, 262, x, 408, '#2f4a5f', 9); L(c, x - 108, 335, x + 108, 335, '#2f4a5f', 9); }); R(c, 0, 560, W, 26, '#6b4228'); N(20, (i) => { const x = 50 + i * 100; P(c, [[x - 36, 590], [x + 36, 590], [x + 24, 626], [x - 24, 626]], '#d9523a'); R(c, x - 4, 575, 8, 20, '#ece0d0'); });
  c.fillStyle = LG(c, 0, 640, 0, H, '#c9954e', '#e3b566', '#b97f3a'); c.fillRect(0, 640, W, 440); N(2400, () => { const x = r() * W, y = 645 + r() * 435, a = (r() - 0.5) * 1.6, l = 10 + r() * 34; L(c, x, y, x + cos(a) * l, y + sin(a) * l * 0.5, al(['#f4d389', '#9c6a2c', '#ffe7ad', '#c98f42'][floor(r() * 4)], 0.5), 2 + r() * 3.5); }); };
const FG = (c) => { grain(c, 0.25); };
const hen = (c, x, y, s, d, hop, t, p, col) => { const pk = pow(max(0, wave(t, 1, p)), 6) * (1 - hop), yy = y - hop * 74 * s; E(c, x, y + 4, 74 * s * (1 - hop * 0.3), 13 * s, al('#5a3414', 0.32)); at(c, x, yy, hop * -0.12 * d, [s * d, s], () => { [-10, 18].forEach((q, i) => { const k = hop * 16 * (i ? 1 : -1); P(c, [[q, -32], [q + k, -4], [q + k + 15, 0]], null, '#e39a35', 7, true); L(c, q + k, -4, q + k - 9, 0, '#e39a35', 6); }); M(c, [[-86, -128], [-96, -84], [-60, -34], [0, -22], [56, -36], [72, -78], [66, -120], [30, -112], [-20, -96], [-56, -104]], col[0]); M(c, [[-90, -126], [-120, -150], [-108, -112], [-126, -116], [-100, -86], [-66, -96]], col[1]); const w = hop > 0.05 ? sin(TAU * 10 * t + p * 9) * 0.8 * hop : 0; at(c, -6, -88, -w - hop * 0.5, 1, () => M(c, [[20, -6], [-20, -14], [-66, 6], [-52, 24], [-16, 36], [20, 22]], col[1])); at(c, 52, -104, pk * 1.7, 1, () => { M(c, [[-20, 22], [-10, -32], [10, -54], [36, -42], [34, -14], [20, 20]], col[0]); M(c, [[4, -50], [0, -72], [12, -64], [20, -78], [26, -62], [37, -66], [34, -44]], '#d8392c'); P(c, [[36, -40], [60, -31], [36, -23]], '#f0a63a'); E(c, 36, -14, 7, 12, '#d8392c'); C(c, 22, -36, 5.5, '#2a1c16'); C(c, 20, -38, 2, '#fff'); }); }); };
const HN = (() => { const r = mulberry32(21); return N(22, (i) => ({x: 80 + (i % 8) * 245 + r() * 90, y: 720 + floor(i / 8) * 118 + r() * 26, d: r() > 0.5 ? 1 : -1, p: r(), c: r() > 0.25 ? ['#fffaf0', '#e9dcc8'] : ['#c9743c', '#9c5226']})).sort((a, b) => a.y - b.y); })();
const DRAW = (c, t) => {
  const t2 = fr(t + 0.45), X = -220 + t2 * (W + 440), Y = 860 + 26 * sin(TAU * t2); const draw = [...HN.map((h) => ({...h, k: 0})), {k: 1, y: Y + 12}].sort((a, b) => a.y - b.y); [330, 960, 1590].forEach((x, i) => { const g = 0.75 + 0.1 * wave(t, 2, i * 0.3); P(c, [[x - 40, 190], [x + 40, 190], [x + 420, 960], [x - 420, 960]], LG(c, 0, 190, 0, 960, al('#ffd27a', 0.34 * g), al('#ffd27a', 0))); });
  draw.forEach((h) => { if (!h.k) { const dx = h.x - X, near = abs(h.y - Y) < 90 ? 1 : 0.35, hp = near * pow(max(0, 1 - abs(dx - 30) / 190), 0.8), mv = near * 60 * Math.exp(-(((dx) / 170) ** 2)) * (h.y > Y ? 1 : -1) * 0.6, s = 0.72 + (h.y - 720) / 700; hen(c, h.x, h.y + mv, s, abs(dx) < 260 ? (dx > 0 ? 1 : -1) : h.d, abs(sin(PI * hp * 1.0)) * (hp > 0.02 ? 1 : 0) * hp, t, h.p, h.c); return; }
    at(c, X, Y, 0.012 * wave(t, 8), 1.12, () => { E(c, 0, 10, 150, 20, al('#5a3414', 0.4)); R(c, -118, -98, 236, 74, '#2f8f8a', 30); R(c, -118, -98, 236, 30, '#57b8b0', 22); R(c, -60, -140, 120, 52, '#f7efdc', 18); R(c, -46, -130, 92, 32, '#213a44', 12); const b = pulse(fr(2 * t), 0.5, 0.02); [-20, 20].forEach((q) => E(c, q + 4, -114, 8, 10 * (1 - b) + 1, '#9ff5da')); L(c, 0, -140, 0, -186, '#213a44', 6); C(c, 0, -190, 9, '#ffb03a'); glow(c, 0, -190, 50, '#ffb03a', 0.4 + 0.4 * wave(t, 6)); [-72, 0, 72].forEach((q) => { C(c, q, -22, 33, '#213a44'); C(c, q, -22, 15, '#f7efdc'); const a = TAU * 8 * t2; L(c, q - cos(a) * 12, -22 - sin(a) * 12, q + cos(a) * 12, -22 + sin(a) * 12, '#213a44', 5); }); P(c, [[118, -70], [320, -110], [320, 0]], LG(c, 118, 0, 320, 0, al('#fff3c4', 0.6), al('#fff3c4', 0))); }); });
  [330, 960, 1590].forEach((x, i) => { L(c, x, 130, x, 168, '#2e1c14', 6); P(c, [[x - 26, 164], [x + 26, 164], [x + 50, 200], [x - 50, 200]], '#d9523a'); E(c, x, 200, 42, 12, '#fff0b8'); glow(c, x, 202, 150, '#ffd98a', 0.65 + 0.08 * wave(t, 2, i * 0.3)); }); N(40, (i) => { const k = fr(i * 0.618 + t), x = (i * 197) % W; C(c, x + 30 * sin(TAU * (k + i * 0.3)), 250 + 600 * (1 - k), 2 + (i % 3), al('#ffe9b8', 0.5 * sin(PI * k))); });
};
export const G0475PoultryHouseRover = () => <Scene bg={BG} d={DRAW} fg={FG} />;
