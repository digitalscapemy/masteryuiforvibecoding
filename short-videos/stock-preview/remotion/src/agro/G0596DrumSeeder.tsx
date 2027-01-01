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
const NV = '#1f3550', BL = '#2f7fc4', ST = '#c6d2de';
const BG = (c) => { c.fillStyle = LG(c, 0, 0, 0, H, '#eef4fa', '#dbe7f2'); c.fillRect(0, 0, W, H); N(25, (i) => L(c, i * 80, 0, i * 80, 860, al('#bfd0e0', 0.35), 2)); N(11, (i) => L(c, 0, i * 80, W, i * 80, al('#bfd0e0', 0.35), 2)); R(c, -10, 950, W + 20, 140, '#b9c9d9'); R(c, -10, 950, W + 20, 8, '#8fa4ba'); N(5, (i) => { const x = 170 + i * 400; P(c, [[x - 15, 790], [x + 15, 790], [x + 15, 940], [x - 15, 940]], '#8fa4ba', NV, 5); R(c, x - 38, 934, 76, 18, NV, 6); }); };
const DRAW = (c, t) => {
  const X = 980, Y = 500, RD = 178, NH = 16, CP = TAU * RD / NH, TR = CP * 8, v = 1; // satu gelung: dram pusing 1/2 -> 8 baris, dulang maju 8 lubang = satu dulang
  const a0 = TAU * t * 1, dist = 16 * CP; const CY = 690, mvX = fr(t) * dist; // dram satu pusingan penuh, 2 dulang
  // tali sawat
  R(c, -40, CY + 62, W + 80, 42, NV, 21); R(c, -40, CY + 68, W + 80, 30, '#3f5876', 15); N(29, (i) => { const x = i * CP - 40 + fr(mvX / CP) * CP; R(c, x, CY + 62, 9, 7, '#8fa4ba'); }); N(12, (i) => { const x = 60 + i * 170; C(c, x, CY + 84, 15, '#c6d2de', NV, 5); at(c, x, CY + 84, mvX / 15 * 0 + TAU * 12 * t, 1, () => L(c, -9, 0, 9, 0, NV, 4)); });
  // dulang bertanah: benih jatuh pada x = X
  const nT = 5; for (let k = -2; k < nT; k++) { const x0 = k * TR + mvX - 200 - fr(mvX / TR) * 0; for (let w = 0; w < 1; w++) { const x = ((x0 + 3 * TR) % (TR * 6) + TR * 6) % (TR * 6) - TR * 2; } }
  const tl = Math.ceil(W / TR) + 3; for (let k = -7; k < tl; k++) { const x = X - CP * 4 + k * TR + mvX - TR * 0; if (x > W + 60 || x + TR < -60) continue; P(c, [[x + 5, CY], [x + TR - 5, CY], [x + TR - 15, CY + 62], [x + 15, CY + 62]], '#2f4058', NV, 5); R(c, x + 1, CY - 8, TR - 2, 15, '#3f5876', 5, NV, 4); for (let m = 0; m < 8; m++) { const cx = x + (m + 0.5) * CP, done = cx > X + 2, cov = ss(X + 330, X + 400, cx); P(c, [[cx - 25, CY + 2], [cx + 25, CY + 2], [cx + 16, CY + 50], [cx - 16, CY + 50]], '#5f4230'); P(c, [[cx - 25, CY + 2], [cx + 25, CY + 2], [cx + 23, CY + 12], [cx - 23, CY + 12]], '#7d5a42'); N(4, (q) => C(c, cx - 14 + q * 9, CY + 22 + (q % 2) * 13, 3, '#8f6c52')); if (done) E(c, cx, CY + 2, 7.5, 5.5, '#f2b73a', NV, 2); if (cov > 0.01) { M(c, [[cx - 26, CY + 3], [cx, CY + 3 - 14 * cov], [cx + 26, CY + 3]], '#a8805f'); } if (cx > X + 560) { const g = ss(X + 560, X + 840, cx); M(c, [[cx, CY - 5], [cx + 2, CY - 5 - 21 * g]], null, '#4f9a4a', 5 * g + 0.1, true); [-1, 1].forEach((d) => leaf(c, cx + 2, CY - 5 - 21 * g, -PI / 2 + d * 0.95, 21 * g, 8 * g, '#6fc05a')); } } }
  // benih jatuh dari bawah dram
  N(16, (i) => { const q = fr(16 * t + i), d = Y + RD + 4; });  { const q = fr(16 * t + 0.5); const y = lp(Y + RD + 6, CY - 2, q * q); E(c, X, y, 7.5, 9, '#f2b73a', NV, 2.5); }
  // corong benih kiri atas
  P(c, [[X - 420, 190], [X - 180, 190], [X - 196, 290], [X - 150, 400], [X - 212, 430], [X - 330, 320]], ST, NV, 7); P(c, [[X - 404, 206], [X - 196, 206], [X - 206, 250], [X - 384, 250]], '#f2b73a'); N(26, (i) => E(c, X - 388 + (i * 37) % 178, 206 + (i * 13) % 42 + 2 * wave(t, 8, i * 0.17), 7, 5, i % 2 ? '#ffd066' : '#d99a28', null, 0, i)); R(c, X - 440, 176, 280, 20, BL, 8, NV, 6);
  N(12, (i) => { const k = fr(4 * t + i / 12); E(c, lp(X - 262, X - 176, k), lp(268, 396, k), 7, 5, '#ffd066', NV, 1.6, i + k * 5); });
  // dram
  C(c, X + 8, Y + 10, RD + 10, al(NV, 0.2)); C(c, X, Y, RD, LG(c, X - RD, Y - RD, X + RD, Y + RD, '#f4f8fb', '#b9c7d6', '#8297ad'), NV, 8); C(c, X, Y, RD - 27, null, '#8fa4ba', 4); C(c, X, Y, 100, '#dbe5ee', NV, 6);
  N(NH, (i) => { const a = -a0 * -1 * -1 + i * TAU / NH + PI / 2 - 0.0, aa = a, x = X + cos(aa) * (RD - 2), y = Y + sin(aa) * (RD - 2); C(c, x, y, 7, NV); const an = fr((aa - PI / 2) / TAU); // benih melekat: dari corong (kiri) ikut arah pusingan ke bawah
    const st = an > 0.006 && an < 0.345; if (st) E(c, X + cos(aa) * (RD + 6), Y + sin(aa) * (RD + 6), 7.5, 6.5, '#f2b73a', NV, 2.4); });
  at(c, X, Y, -a0, 1, () => { N(6, (i) => at(c, 0, 0, i * TAU / 6, 1, () => { R(c, 24, -8, 64, 16, BL, 5, NV, 4); })); N(12, (i) => C(c, cos(i * TAU / 12) * (RD - 52) * 1.0, sin(i * TAU / 12) * (RD - 52), 5, '#8fa4ba')); C(c, 0, 0, 34, BL, NV, 6); C(c, 0, 0, 12, '#f2b73a', NV, 4); });
  // vakum: paip + tolok
  P(c, [[X, Y], [X + 240, Y], [X + 240, 250]], null, NV, 34, true); P(c, [[X + 36, Y], [X + 240, Y], [X + 240, 250]], null, '#7fb4e0', 21, true); N(9, (i) => { const k = fr(3 * t + i / 9) * 454, x = k < 204 ? X + 36 + k : X + 240, y = k < 204 ? Y : Y - (k - 204); ga(c, min(1, min(k, 454 - k) / 30), () => C(c, x, y, 5, '#ffffff')); }); R(c, X + 170, 130, 320, 130, BL, 16, NV, 7); R(c, X + 190, 150, 150, 90, '#4f9ad9', 10); C(c, X + 410, 195, 42, '#ffffff', NV, 6); N(7, (i) => { const a = PI * 0.8 + i * PI * 1.4 / 6; L(c, X + 410 + cos(a) * 30, 195 + sin(a) * 30, X + 410 + cos(a) * 36, 195 + sin(a) * 36, NV, 3); }); at(c, X + 410, 195, 0.35 * wave(t, 2) + 0.1 * wave(t, 7) - 0.4, 1, () => L(c, 0, 0, 0, -29, '#e2503a', 5)); C(c, X + 410, 195, 6, NV); N(4, (i) => R(c, X + 206, 164 + i * 17, 118, 8, NV, 4)); C(c, X, Y, 15, '#f2b73a', NV, 5);
  // corong penutup tanah di kanan
  P(c, [[X + 290, 400], [X + 440, 400], [X + 388, 560], [X + 342, 560]], ST, NV, 7); P(c, [[X + 304, 412], [X + 426, 412], [X + 412, 452], [X + 318, 452]], '#8f6c52'); R(c, X + 278, 388, 174, 18, BL, 7, NV, 6); N(34, (i) => { const q9 = mulberry32(i * 5 + 2), k = fr(5 * t + q9()); C(c, X + 365 + (q9() - 0.5) * (30 + 40 * k), lp(562, CY - 6, k * k * 0.6 + k * 0.4), 4.5, i % 2 ? '#a8805f' : '#7d5a42'); });
  R(c, X - 250, 440, 30, 260, '#8fa4ba', 4, NV, 5); 
};
export const G0596DrumSeeder = () => <Scene bg={BG} d={DRAW} />;
