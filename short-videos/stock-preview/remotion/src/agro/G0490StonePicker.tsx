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
const BG = (c) => { c.fillStyle = LG(c, 0, 0, 0, 760, '#cdb9ee', '#eadcf7', '#fbe9dc'); c.fillRect(0, 0, W, H); [[1500, 240, 120, '#ffe7a8'], [330, 180, 62, '#ffffff'], [410, 196, 50, '#ffffff'], [258, 200, 44, '#ffffff'], [1010, 140, 48, '#ffffff'], [1072, 152, 38, '#ffffff'], [950, 156, 34, '#ffffff']].forEach(([x, y, s, k]) => C(c, x, y, s, RG(c, x - s * 0.3, y - s * 0.4, s * 1.5, sh(k, 0.5), k, sh(k, -0.14)))); [[200, 800, 420, '#9fd39a'], [900, 850, 520, '#8cc78d'], [1620, 820, 460, '#a8daa0']].forEach(([x, y, s, k]) => C(c, x, y + 130, s, LG(c, 0, y - s + 130, 0, y + 200, sh(k, 0.3), k, sh(k, -0.2)))); };
const rock = (c, x, y, s, a, k) => at(c, x, y, a, s, () => { M(c, [[-34, 4], [-26, -22], [-2, -32], [26, -22], [35, 4], [22, 24], [-20, 25]], RG(c, -10, -14, 56, sh(k, 0.5), k, sh(k, -0.35))); E(c, -12, -15, 9, 5, al('#fff', 0.45), null, 0, -0.5); C(c, 10, 2, 3.5, al('#000', 0.14)); C(c, -6, 10, 2.5, al('#000', 0.14)); });
const KR = ['#a9a4b4', '#8f8a9c', '#c4bdc9', '#b5a89a'];
const DRAW = (c, t) => {
  const GY = 850, n = 4, SP = 230, mv = fr(t * n) * SP, RX = 1180, RY = GY - 120;
  P(c, [[0, H], ...N(97, (i) => { const x = i * 20; return [x, GY + (x > RX - 40 ? 8 * sin((x + t * n * SP) / (SP) * TAU) : 3 * sin((x + t * n * SP) / SP * TAU * 2))]; }), [W, H]], LG(c, 0, GY, 0, H, '#c98a5c', '#9c6240', '#7d4a30')); N(40, (i) => { const x = fr(i / 40 - t * 0.46 * 0 - t * n * SP / (40 * 57.5)) * (40 * 57.5) - 180; E(c, x, GY + 40 + ((i % 8) * 47) % 170, 15 + (i % 4) * 7, 9 + (i % 4) * 2, al(i % 2 ? '#dba077' : '#7d4a30', 0.55)); });
  // batu di tanah (kanan)
  for (let i = 0; i < 5; i++) { const x = RX + 60 + (i + 1) * SP - mv; if (x < RX + 78) continue; rock(c, x, GY - 12, 1.15, 0.2 + i * 0 , KR[0]); rock(c, x + 92, GY - 4, 0.7, 1, KR[2]); }
  // hopper (kiri) + batu masuk
  const hx = 560, hy = GY - 330; N(13, (i) => rock(c, hx + 40 + (i % 6) * 66 + floor(i / 6) * 30, hy + 20 - floor(i / 6) * 42 + 3 * wave(t, 8, i * 0.2), 0.95, i, KR[i % 4]));
  const th = (k, j) => { const x = lp(RX - 90, hx + 210, k), y = lp(RY - 80, hy - 20, k) - 250 * sin(PI * k) * (1 - 0.25 * k); rock(c, x, y, j ? 0.7 : 1.1, -k * 7, KR[j ? 2 : 0]); }; N(2, (i) => th((i + fr(t * n + 0.3)) / 2, 0)); N(2, (i) => th((i + fr(t * n + 0.8)) / 2, 1));
  const clay = (x, y, w, h, k, r) => { R(c, x, y, w, h, LG(c, 0, y, 0, y + h, sh(k, 0.35), k, sh(k, -0.25)), r); R(c, x + r * 0.6, y + 8, w - r * 1.2, 12, al('#fff', 0.35), 6); };
  P(c, [[hx - 40, hy], [hx + 470, hy], [hx + 400, GY - 90], [hx + 30, GY - 90]], LG(c, 0, hy, 0, GY - 90, '#ffb070', '#f5853a', '#c95f1f')); R(c, hx - 58, hy - 16, 546, 40, '#ffc48f', 20); N(3, (i) => C(c, hx + 90 + i * 120, hy + 120, 26, RG(c, hx + 82 + i * 120, hy + 110, 40, '#fff6ea', '#ffe0bf', '#e8a870')));
  // mata hopper comel
  const bl = pulse(t, 0.45, 0.012) + pulse(t, 0.9, 0.012); // kaki/rangka
  clay(hx + 340, GY - 190, 420, 46, '#8f7fd0', 22); [[hx + 130, 104], [hx + 1000 - 1000 + 360, 104]].forEach(([x, r]) => { C(c, x, GY - r + 12, r, RG(c, x - 30, GY - r - 30, r * 1.5, '#7a7488', '#4f4a5e', '#2f2b3c')); N(9, (i) => at(c, x, GY - r + 12, TAU * 1 * t + i * TAU / 9, 1, () => R(c, r - 12, -12, 22, 24, '#4f4a5e', 9))); C(c, x, GY - r + 12, r * 0.55, RG(c, x - 14, GY - r, r * 0.8, '#fff0b8', '#ffcf5a', '#d99a2a')); N(5, (i) => C(c, x + cos(TAU * t + i * 1.257) * r * 0.34, GY - r + 12 + sin(TAU * t + i * 1.257) * r * 0.34, 7, '#c98520')); });
  // ram/sikat bawah
  P(c, [[RX + 70, GY + 6], [RX - 30, GY + 14], [RX - 130, RY - 40], [RX - 100, RY - 56], [RX - 14, GY - 30], [RX + 74, GY - 14]], LG(c, RX - 130, 0, RX + 70, 0, '#b3a6e6', '#8f7fd0', '#6f5fb4'));
  // gelendong berputar
  const a = -TAU * (n * 0.5) * t * 1; N(6, (i) => at(c, RX, RY, a + (i / 6) * TAU, 1, () => { R(c, 0, -13, 118, 26, LG(c, 0, -13, 0, 13, '#ffe08f', '#ffc23f', '#d9952a'), 13); M(c, [[104, -18], [132, -14], [140, 14], [122, 30], [110, 14]], '#ff8f5a'); })); C(c, RX, RY, 42, RG(c, RX - 12, RY - 14, 62, '#ffd0a8', '#f5853a', '#c95f1f')); C(c, RX, RY, 14, '#7d3f16'); clay(RX - 30, RY - 210, 60, 130, '#f5853a', 26);
  [RX - 12, RX + 14].forEach((x) => { C(c, x, RY - 168, 15, '#fff'); E(c, x + 3, RY - 167, 8, 9 * (1 - min(1, bl)) + 1, '#2f2b3c'); });
  // batu sedang dicedok
  N(2, (i) => { const k = (i * 0.5 + fr(t * n + 0.3) * 0.5 ); if (i) return; const u = fr(t * n + 0.3), e = lp(0.75, 2.9, u); rock(c, RX + cos(e) * 104, RY + sin(e) * 104 - 8, 1.1, -u * 3, KR[0]); }); { const u = fr(t * n + 0.8), e = lp(0.75, 2.9, u); rock(c, RX + cos(e) * 104, RY + sin(e) * 104 - 6, 0.7, -u * 3, KR[2]); }
  clay(RX + 20, RY - 170, 620, 40, '#8f7fd0', 20); N(10, (i) => { const k = fr(2 * t + i / 10); C(c, hx - 20 - k * 260, GY - 16 - 70 * k * (1 - k) * 1.5 - 12 * k, 14 + 22 * k, al('#e9c4a4', 0.75 * (1 - k))); });
};
export const G0490StonePicker = () => <Scene bg={BG} d={DRAW} />;
