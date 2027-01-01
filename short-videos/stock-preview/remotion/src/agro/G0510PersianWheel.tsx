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
const TQ = '#2f9f9f', SF = '#f0a53a', RS = '#d9627a', IV = '#f9eed6', IK = '#3a2436';
const BG = (c) => { c.fillStyle = IV; c.fillRect(0, 0, W, H); R(c, 40, 40, W - 80, H - 80, LG(c, 0, 40, 0, 620, '#f7c27a', '#fbe3b4', '#f9eed6'), 18, IK, 5); R(c, 20, 20, W - 40, H - 40, null, 26, SF, 9); const fl = (x, y, s, k) => { N(6, (i) => at(c, x, y, i * 1.047, 1, () => M(c, [[0, 0], [9 * s, -5 * s], [17 * s, 0], [9 * s, 5 * s]], k))); C(c, x, y, 4 * s, SF); }; N(60, (i) => { const u = i / 60 * 2 * (W - 40 + H - 40); }); N(38, (i) => { fl(52 + i * 49.2, 30, 0.55, i % 2 ? RS : TQ); fl(52 + i * 49.2, H - 30, 0.55, i % 2 ? TQ : RS); });
  clip(c, (q) => q.roundRect(43, 43, W - 86, H - 86, 16), () => { P(c, [[0, 520], [200, 430], [420, 500], [700, 400], [960, 500], [1300, 410], [1600, 490], [W, 420], [W, 700], [0, 700]], '#e0a8b8'); N(6, (i) => P(c, [[120 + i * 330, 520], [150 + i * 330, 440 + (i % 2) * 20], [210 + i * 330, 540]], al('#b9708a', 0.5))); c.fillStyle = '#8fb86a'; P(c, [[0, 560], ...N(50, (i) => [i * 40, 556 + 9 * sin(i * 0.6)]), [W, 760], [0, 760]], '#9cc274', IK, 3); [150, 330, 1500, 1660, 1800].forEach((x, i) => { M(c, [[x, 330 + (i % 2) * 40], [x + 36, 470], [x + 30, 580], [x, 600], [x - 30, 580], [x - 36, 470]], '#2f6a55', IK, 4); N(16, (q) => { const y = 380 + q * 13; L(c, x - 16 + (q % 3) * 10, y + 20, x - 8 + (q % 3) * 10, y + 32, '#5f9f74', 3.5); }); }); c.fillStyle = '#d9a86a'; P(c, [[0, 740], [W, 740], [W, H], [0, H]], '#dfb47c', IK, 4); N(40, (i) => { const x = 60 + (i * 137) % 1800, y = 588 + (i * 59) % 130; M(c, [[x, y + 24], [x + 2, y]], null, '#4f8a4a', 3, true); fl(x + 2, y, 0.8, [RS, '#fff', '#8a6ad0'][i % 3]); });
    // telaga keratan
    R(c, 1090, 740, 330, 340, '#7a4a3a', 0, IK, 5); for (let j = 0; j < 12; j++) for (let i = 0; i < 2; i++) { R(c, 1092 + i * 284, 744 + j * 30, 42, 26, j % 2 ? '#c9795a' : '#b9654a', 3, IK, 2.5); } R(c, 1136, 742, 240, 340, '#3a2436'); R(c, 1060, 716, 90, 34, '#c9795a', 5, IK, 5); R(c, 1362, 716, 90, 34, '#c9795a', 5, IK, 5); }); };
const DRAW = (c, t) => {
  const n = 2, CX = 1256, CY = 560, RR = 150, PN = 14, a = TAU * n * 0.5 * t * 1; // satu pusingan roda setiap gelung
  // air telaga
  clip(c, (q) => q.rect(1136, 742, 240, 294), () => { P(c, [[1130, 1040], ...N(14, (i) => [1130 + i * 20, 950 + 5 * sin(i * 0.9 + TAU * 2 * t)]), [1400, 1040]], TQ); N(3, (i) => { const k = fr(2 * t + i / 3); E(c, 1256, 965, 110 * k, 13 * k, null, al(IV, 1 - k), 3); }); });
  // rantai tempayan: turun di kanan, naik di kiri? roda ikut jam -> naik kiri, turun kanan
  const y1 = 975, hh = y1 - CY, LN2 = PI * RR * 2 + hh * 2, pos = (s) => { s = ((s % LN2) + LN2) % LN2; if (s < hh) return [CX - RR, y1 - s, 0]; s -= hh; if (s < PI * RR) { const e = PI + s / RR; return [CX + cos(e) * RR, CY + sin(e) * RR, s / RR]; } s -= PI * RR; if (s < hh) return [CX + RR, CY + s, PI]; s -= hh; const e = s / RR; return [CX + cos(e) * RR * 0.9, y1 + sin(e) * RR * 0.18, PI + e]; }; const adv = TAU * RR * 2 * 0.5 * t; const st = LN2 / PN, steps = Math.round(TAU * RR / st); const mv = steps * st * t, wr = Math.round(steps * st / RR / (TAU / 8)) * (TAU / 8) * t;
  const pots = N(PN, (i) => { const s = i * st + mv; return [...pos(s), ((s % LN2) + LN2) % LN2]; }); 
  P(c, N(90, (i) => { const p = pos(i / 90 * LN2); return [p[0], p[1]]; }), null, '#8a6a3c', 7);
  C(c, CX, CY, RR - 16, null, IK, 26); C(c, CX, CY, RR - 16, null, '#c98a4a', 17); N(8, (i) => at(c, CX, CY, wr + i * 0.785, 1, () => { L(c, 20, 0, RR - 24, 0, IK, 15); L(c, 20, 0, RR - 24, 0, SF, 8); })); C(c, CX, CY, 30, RS, IK, 5); N(16, (i) => at(c, CX, CY, wr + i * TAU / 16, 1, () => R(c, RR - 8, -7, 22, 14, '#c98a4a', 3, IK, 3)));
  pots.forEach(([x, y, r, s]) => { if (y > 1030) return; at(c, x, y, r, 1, () => { M(c, [[-12, -24], [-17, -14], [-29, 6], [-22, 26], [0, 32], [22, 26], [29, 6], [17, -14], [12, -24]], '#d9785a', IK, 4); E(c, 0, -24, 13, 5, r < 1.2 ? TQ : '#5a2f2a', IK, 3); c.beginPath(); c.arc(0, 4, 22, 0.4, 2.7); pt(c, null, IV, 3.5); }); const tp = r > 1.15 && r < 2.5; if (tp) N(5, (i) => { const k = fr(8 * t + i / 5 + x / 90); C(c, x + 24 + 10 * k, y + 20 + k * k * 120, 6, al(TQ, 1 - k * 0.6)); }); });
  // palung dan saluran
  P(c, [[CX - 40, 668], [1560, 690], [1560, 716], [CX - 40, 694]], '#c98a4a', IK, 5); N(3, (i) => M(c, N(12, (m) => [CX - 30 + m * 50, 674 + m * 2 + i * 5 + 3 * sin(m + TAU * 3 * t + i)]), null, i % 2 ? IV : TQ, 5, true)); M(c, [[1556, 704], [1584, 730], [1590, 770]], null, TQ, 18, true); M(c, [[1556, 702], [1580, 730], [1586, 770]], null, IV, 6, true); P(c, [[1480, 768], [1874, 768], [1874, 800], [1480, 800]], TQ, IK, 4); N(7, (i) => { const x = 1490 + fr(i / 7 + t * 2) * 370; L(c, x, 782, x + 30, 782, IV, 4); });
  // aci dan gear mendatar
  L(c, CX, CY, 700, 640, IK, 19); L(c, CX, CY, 700, 640, '#c98a4a', 11); const gx = 700, gy = 640; N(18, (i) => { const e = -TAU * 1 * t + i * TAU / 18, x = gx + cos(e) * 150, y = gy + 20 + sin(e) * 34; L(c, x, y, x, y - 30, IK, 11); L(c, x, y, x, y - 28, SF, 6); }); E(c, gx, gy + 20, 150, 34, '#c98a4a', IK, 5); E(c, gx, gy + 20, 110, 23, '#e0b070', IK, 3); N(6, (i) => { const e = -TAU * t + i * 1.047; L(c, gx, gy + 20, gx + cos(e) * 140, gy + 20 + sin(e) * 31, IK, 4); }); L(c, gx, gy - 150, gx, gy + 20, IK, 26); L(c, gx, gy - 150, gx, gy + 20, RS, 16); N(4, (i) => L(c, gx - 8, gy - 130 + i * 36, gx + 8, gy - 124 + i * 36, IV, 4));
  // lembu mengelilingi
  const e = -TAU * t - 0.6, ox = gx + cos(e) * 380, oy = 790 + sin(e) * 74, d = sin(e) > 0 ? 1 : -1, far = 0.86 + 0.16 * (sin(e) * 0.5 + 0.5); const flip = -cos(e + PI / 2) < 0 ? 1 : -1; const dir = sin(e) > 0 ? 1 : -1; const beam = () => { L(c, gx, gy - 110, ox, oy - 110 * far, IK, 15); L(c, gx, gy - 110, ox, oy - 110 * far, SF, 8); }; const sq = 0.35 + 0.65 * abs(sin(e)); if (sin(e) < 0) beam();
  at(c, ox, oy, 0, [dir * far * sq, far], () => { const s = TAU * 6 * t; E(c, 0, 6, 150, 15, al(IK, 0.2)); [[-86, 0], [74, 1], [-60, 1], [98, 0]].forEach(([x, q], i) => { const w = 20 * sin(s + q * PI + (i > 1 ? 0.6 : 0)); P(c, [[x - 17, -70], [x + 17, -70], [x + w + 9, 0], [x + w - 11, 0]], i < 2 ? '#d9ccc0' : '#ffffff', IK, 4); }); M(c, [[-130, -96], [-110, -142], [-20, -146], [44, -152], [70, -196], [104, -184], [126, -140], [134, -92], [60, -58], [-90, -56]], '#ffffff', IK, 5); M(c, [[104, -150], [150, -196], [196, -190], [222, -154], [208, -138], [166, -140], [136, -96]], '#ffffff', IK, 5); M(c, [[160, -196], [150, -240], [176, -264]], null, IK, 11, true); M(c, [[160, -196], [150, -240], [176, -264]], null, SF, 5, true); E(c, 146, -178, 20, 9, '#f0cfc4', IK, 3, 0.4); R(c, 176, -182, 34, 20, '#a8402f', 6, IK, 3); M(c, [[-66, -148], [-10, -152], [20, -120], [10, -84], [-60, -84]], RS, IK, 4); N(4, (i) => C(c, -46 + i * 17, -116, 5, IV)); M(c, [[-128, -110], [-152, -70], [-146 + 9 * wave(t, 3), -30]], null, IK, 5, true); N(5, (i) => C(c, 106 + i * 7, -134 + i * 10, 4.5, SF, IK, 2)); });
  if (sin(e) >= 0) beam();
};
export const G0510PersianWheel = () => <Scene bg={BG} d={DRAW} />;
