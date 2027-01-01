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
const IK = '#2f2a2a';
const BG = (c) => { c.fillStyle = LG(c, 0, 0, 0, 560, '#4f9fd0', '#a9d9ea', '#f6efcf'); c.fillRect(0, 0, W, H); P(c, [[0, 520], [180, 300], [300, 400], [470, 190], [640, 380], [780, 270], [960, 470], [1180, 320], [1340, 420], [1540, 220], [1740, 410], [W, 320], [W, 620], [0, 620]], '#7f9fc4'); [[470, 190], [1540, 220], [180, 300], [780, 270], [1180, 320]].forEach(([x, y]) => P(c, [[x, y], [x - 62, y + 76], [x - 30, y + 62], [x - 8, y + 92], [x + 20, y + 60], [x + 62, y + 84]], '#ffffff')); P(c, [[0, 600], ...N(50, (i) => [i * 40, 540 + 34 * sin(i * 0.2)]), [W, 700], [0, 700]], '#3f7f5a'); N(44, (i) => { const x = i * 45, y = 566 + 34 * sin(i * 0.225); P(c, [[x, y - 74], [x - 20, y + 8], [x + 20, y + 8]], i % 2 ? '#2f6a4a' : '#275c40'); }); P(c, [[0, 680], ...N(50, (i) => [i * 40, 660 + 20 * sin(i * 0.17 + 2)]), [W, H], [0, H]], '#8fc25a'); P(c, [[0, 800], ...N(50, (i) => [i * 40, 790 + 16 * sin(i * 0.21)]), [W, H], [0, H]], '#74ad4a'); [[150, 640], [300, 650]].forEach(([x, y]) => { R(c, x - 46, y - 44, 92, 52, '#fdf6e3', 0, IK, 3); P(c, [[x - 60, y - 42], [x, y - 92], [x + 60, y - 42]], '#b8452f', IK, 3); R(c, x - 12, y - 24, 24, 32, '#6a4a34'); }); P(c, [[228, 634], [250, 634], [250, 560], [239, 512], [228, 560]], '#fdf6e3', IK, 3);
  const r = mulberry32(5); N(170, () => { const x = r() * W, y = 830 + r() * 240, s = 0.5 + (y - 800) / 260, k = ['#e0463a', '#ffffff', '#f5c93a', '#7f6ad0', '#f08ab0'][floor(r() * 5)]; M(c, [[x, y + 26 * s], [x + 3, y]], null, '#3f7a34', 3 * s, true); N(5, (i) => C(c, x + cos(i * 1.257) * 7 * s, y + sin(i * 1.257) * 7 * s, 5.5 * s, k)); C(c, x, y, 4 * s, '#f5a623'); }); };
const FG = (c) => grain(c, 0.25);
const DRAW = (c, t0) => {
  const t = fr(t0 + 0.38), X = 1160, GY = 880, fill = t < 0.55 ? t / 0.55 : 1, em = ss(0.74, 1, t);
  N(3, (i) => { const x = fr(i / 3 + t0) * 2500 - 300, y = 110 + i * 66; [[0, 0, 42], [50, 9, 32], [-52, 11, 30], [14, -22, 34]].forEach(([a, b, d]) => C(c, x + a, y + b, d, '#ffffff')); R(c, x - 82, y + 8, 164, 32, '#ffffff', 16); });
  E(c, X, GY + 14, 640, 34, al('#2f4a1f', 0.35)); const wd = '#a8683a', WD2 = '#8a5230';
  // dua sisi rak: kiri dan kanan, laluan di tengah
  const rack = (x0, w) => { N(4, (i) => R(c, x0 + i * (w / 3) - 9, 470, 18, GY - 470, WD2, 3, IK, 4)); N(8, (j) => { const y = 520 + j * 42; R(c, x0 - 12, y, w + 24, 9, wd, 3, IK, 3); N(9, (i) => { const u = (j + (i / 9)) / 8, on = ss(1 - u - 0.02, 1 - u + 0.06, fill * 1.08), off = ss(0, 0.3, em * 1.3 - (1 - u) * 1), a = on * (1 - off); if (a < 0.02) return; const x = x0 + (i + 0.5) * w / 9, dy = (1 - on) * -60 + off * 46, sw = 3 * wave(t0, 2, i * 0.1 + j * 0.2); ga(c, a, () => { M(c, [[x - w / 17, y + 2 + dy], [x - w / 15 + sw, y + 46 + dy], [x - 8 + sw, y + 56 + dy], [x + 10 + sw, y + 50 + dy], [x + w / 15 + sw, y + 44 + dy], [x + w / 17, y + 2 + dy], [x, y - 11 + dy]], ['#e6c04f', '#d9ad3a', '#f0d070'][(i + j) % 3], '#8a6420', 3); N(4, (q) => L(c, x - w / 22 + q * w / 34, y + 2 + dy, x - w / 20 + q * w / 32 + sw, y + 42 + dy, al('#8a6420', 0.6), 2.2)); }); }); }); };
  rack(X - 520, 330); rack(X + 190, 330);
  // kerangka tengah + bumbung
  P(c, [[X - 190, 470], [X - 190, 440], [X + 190, 440], [X + 190, 470]], wd, IK, 4); M(c, [[X - 184, 620], [X - 120, 500], [X - 60, 472]], null, IK, 20, true); M(c, [[X - 184, 620], [X - 120, 500], [X - 60, 472]], null, WD2, 12, true); M(c, [[X + 184, 620], [X + 120, 500], [X + 60, 472]], null, IK, 20, true); M(c, [[X + 184, 620], [X + 120, 500], [X + 60, 472]], null, WD2, 12, true); P(c, [[X - 600, 478], [X - 470, 300], [X + 470, 300], [X + 600, 478]], '#b8452f', IK, 6); for (let j = 0; j < 6; j++) { const y = 318 + j * 28, u = (y - 300) / 178; for (let i = 0; i < 26; i++) { const x = X + (i - 12.5 + (j % 2) * 0.5) * 37 * (1 + u * 0.27); c.beginPath(); c.arc(x, y, 17, 0, PI); pt(c, j % 2 ? '#c9563c' : '#a83c28', IK, 2); } } P(c, [[X - 150, 470], [X, 330], [X + 150, 470]], '#8a5230', IK, 5); N(7, (i) => L(c, X - 105 + i * 35, 466, X - 105 + i * 35, 466 - 92 * (1 - abs(i - 3) / 3.6), IK, 3)); P(c, [[X - 12, 420], [X, 400], [X + 12, 420], [X, 440]], '#f5c93a', IK, 3); P(c, [[X - 176, 482], [X, 312], [X + 176, 482], [X + 152, 482], [X, 338], [X - 152, 482]], '#f0e2c0', IK, 4);
  // gerabak kecil hay di tengah
  const lv = 1 - 0.75 * fill + 0.75 * em; M(c, [[X - 110, 800], [X - 120, 800 - 100 * lv], [X - 40, 800 - 150 * lv], [X + 50, 800 - 146 * lv], [X + 118, 800 - 96 * lv], [X + 110, 800]], '#e6c04f', '#8a6420', 4); R(c, X - 126, 794, 252, 34, wd, 4, IK, 4); [-76, 76].forEach((d) => { C(c, X + d, 846, 37, WD2, IK, 5); C(c, X + d, 846, 24, '#8fc25a', IK, 3); N(6, (i) => L(c, X + d, 846, X + d + cos(i * 1.047) * 32, 846 + sin(i * 1.047) * 32, IK, 5)); });
  // berkas terbang dari gerabak ke rak
  N(4, (i) => { const k = fr(t * 10 + i / 4), on = t < 0.55 ? 1 : 0; if (!on) return; const s = i % 2 ? 1 : -1, yy = 840 - 330 * fill, x = lp(X + s * 50, X + s * 330, k), y = lp(760 - 90 * lv, yy, k) - 90 * sin(PI * k); at(c, x, y, s * k * 2, 1, () => { M(c, [[-34, -8], [0, -20], [36, -6], [30, 14], [-30, 15]], '#f0d070', '#8a6420', 3); N(4, (q) => L(c, -24 + q * 14, -10, -28 + q * 16, 16, '#8a6420', 2)); }); });
  N(5, (i) => { const k = fr(t0 + i / 5), x = 300 + i * 360 + 80 * sin(TAU * (k + i * 0.3)), y = 860 - 190 * sin(PI * k) + 30 * sin(TAU * 3 * k), f = abs(sin(TAU * 18 * t0 + i)); at(c, x, y, 0.3 * sin(TAU * k), 1, () => { [-1, 1].forEach((s) => { E(c, s * 13 * (0.3 + 0.7 * f), -5, 13 * (0.3 + 0.7 * f), 12, ['#f5a623', '#ffffff', '#5fa8e0'][i % 3], IK, 2); }); L(c, 0, -10, 0, 12, IK, 4); }); });
};
export const G0527KozolecHayrack = () => <Scene bg={BG} d={DRAW} fg={FG} />;
