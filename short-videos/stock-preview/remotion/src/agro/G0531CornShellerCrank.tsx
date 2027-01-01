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
const BK = '#191817', YL = '#f5b51f', CR = '#f7edd4', GY2 = '#6a6a66';
const BG = (c) => { c.fillStyle = YL; c.fillRect(0, 0, W, H); c.fillStyle = '#eda80f'; for (let i = 0; i < 20; i++) P(c, [[i * 110 - 60, 0], [i * 110 - 5, 0], [i * 110 - 405, H], [i * 110 - 460, H]], '#f8c03a'); P(c, [[0, 900], [W, 900], [W, H], [0, H]], BK); N(60, (i) => R(c, (i * 197) % W, 924 + (i * 47) % 130, 40 + (i * 23) % 80, 6, '#3a3834', 3)); };
const FG = (c) => grain(c, 0.35);
const ker = (c, x, y, a, s, k = CR) => at(c, x, y, a, s, () => { M(c, [[-12, -13], [0, -17], [12, -13], [13, 3], [4, 16], [-4, 16], [-13, 3]], k, BK, 4); L(c, -4, 4, 0, 12, BK, 3); });
const DRAW = (c, t) => {
  const X = 1160, Y = 500, a = TAU * 2 * t;
  // tongkol turun melalui corong
  const f = fr(t * 2), cy = lp(-60, 420, ss(0, 0.9, f)), o = 1;
  // badan besi
  P(c, [[X - 60, 900], [X - 20, 640], [X + 210, 640], [X + 250, 900], [X + 180, 900], [X + 150, 720], [X + 40, 720], [X + 10, 900]], BK); P(c, [[X + 20, 660], [X + 170, 660], [X + 180, 700], [X + 10, 700]], GY2);
  P(c, [[X - 120, 470], [X + 250, 420], [X + 290, 540], [X + 220, 650], [X - 60, 660], [X - 130, 580]], BK); P(c, [[X - 92, 490], [X + 232, 446], [X + 246, 480], [X - 96, 526]], GY2); N(5, (i) => C(c, X - 70 + i * 72, 618 - i * 4, 10, YL));
  // corong + tongkol berputar
  P(c, [[X + 30, 150], [X + 200, 150], [X + 176, 430], [X + 60, 446]], BK); P(c, [[X + 52, 168], [X + 178, 168], [X + 162, 400], [X + 76, 412]], '#3a3834'); clip(c, (q) => { q.moveTo(X - 40, -40); q.lineTo(X + 280, -40); q.lineTo(X + 280, 168); q.lineTo(X + 178, 168); q.lineTo(X + 162, 400); q.lineTo(X + 76, 412); q.lineTo(X + 52, 168); q.lineTo(X - 40, 168); }, () => { const cx = X + 116, h = 330, y0 = cy - h + 60; R(c, cx - 40, y0, 80, h, BK, 36); const strip = lp(h + 30, 40, ss(0.35, 1, f)); R(c, cx - 27, y0 + 14, 54, h - 30, '#d9744a', 24); N(11, (q) => L(c, cx - 22, y0 + 40 + q * 26, cx + 22, y0 + 46 + q * 26, '#a8502f', 5)); for (let r = 0; r < 12; r++) for (let k = 0; k < 7; k++) { const u = fr((k + (r % 2) * 0.5) / 7 + 3 * t), x = cx - cos(PI * u) * 40, y = y0 + 22 + r * 25.5; if (y - y0 > strip) continue; const w = 12 * sin(PI * u); R(c, x - w * 0.5, y - 11, w, 22, k % 3 ? '#ffd25a' : CR, 5, BK, 3); } });
  P(c, [[X + 18, 136], [X + 212, 136], [X + 208, 172], [X + 24, 172]], BK); R(c, X + 40, 146, 150, 8, GY2, 4);
  // cakera bergigi di dalam
  C(c, X + 30, 560, 74, '#3a3834'); N(14, (i) => at(c, X + 30, 560, -a * 1.0 + i * TAU / 14, 1, () => P(c, [[50, -8], [70, 0], [50, 8]], YL))); C(c, X + 30, 560, 20, YL);
  // tongkol kosong keluar di kanan
  { const k = fr(t * 2 + 0.4), x = X + 250 + 420 * k, y = 600 - 90 * sin(PI * k) + 330 * k * k; if (y < 980) at(c, x, y, 0.5 + k * 3, 1, () => { R(c, -84, -27, 168, 54, BK, 26); R(c, -72, -17, 144, 34, '#d9744a', 17); N(7, (q) => L(c, -56 + q * 18, -14, -52 + q * 18, 14, '#a8502f', 4)); }); }
  // isirung
  N(64, (i) => { const k = fr(4 * t + i * 0.618), vx = -70 - 330 * fr(i * 0.377), x = X - 60 + vx * k, y = 610 - 130 * k * fr(i * 0.91) + 420 * k * k; if (y > 872) return; ker(c, x, y, i + k * 8, 0.95, i % 3 ? CR : '#ffe08a'); });
  P(c, [[X - 620, 860], [X - 150, 860], [X - 190, 1010], [X - 580, 1010]], BK); N(38, (i) => ker(c, X - 590 + fr(i * 0.618) * 410, 856 - 56 * fr(i * 0.377) * (1 - abs(fr(i * 0.618) - 0.5) * 1.3), i, 1, i % 3 ? CR : '#ffe08a')); P(c, [[X - 620, 864], [X - 150, 864], [X - 190, 1014], [X - 580, 1014]], GY2, BK, 10); N(3, (i) => L(c, X - 606 + i * 10, 900 + i * 36, X - 164 - i * 10, 900 + i * 36, BK, 6));
  // roda tenaga + engkol
  const FX = X - 190, FY = 500; C(c, FX, FY, 226, null, BK, 48); C(c, FX, FY, 226, null, GY2, 14); N(6, (i) => at(c, FX, FY, a + i * 1.047, 1, () => { M(c, [[20, -14], [110, 20], [206, -6], [206, 18], [110, 48], [14, 20]], BK); M(c, [[44, 6], [110, 32], [190, 10]], null, GY2, 5, true); })); C(c, FX, FY, 46, BK); C(c, FX, FY, 20, YL); const hx = FX + cos(a) * 148, hy = FY + sin(a) * 148; C(c, hx, hy, 24, BK); R(c, hx - 88, hy - 23, 92, 46, BK, 21); R(c, hx - 78, hy - 13, 68, 11, '#d9744a', 5); L(c, FX, FY, X - 60, 540, BK, 30);
};
export const G0531CornShellerCrank = () => <Scene bg={BG} d={DRAW} fg={FG} />;
