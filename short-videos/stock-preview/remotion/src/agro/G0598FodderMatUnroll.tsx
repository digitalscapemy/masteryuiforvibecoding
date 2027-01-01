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
const felt = (c, k, n, sd) => { const r = mulberry32(sd); N(n, () => { const x = r() * W, y = r() * H, a = r() * TAU, l = 9 + r() * 24; c.beginPath(); c.moveTo(x, y); c.quadraticCurveTo(x + cos(a) * l * 0.5 + (r() - 0.5) * l, y + sin(a) * l * 0.5, x + cos(a) * l, y + sin(a) * l); pt(c, null, al(r() > 0.5 ? '#ffffff' : k, 0.16), 1.5); }); };
const stit = (c, p, k) => { c.setLineDash([15, 12]); P(c, p, null, al('#3a3a3a', 0.25), 5); c.restore; P(c, p, null, k, 4); c.setLineDash([]); };
const BG = (c) => { c.fillStyle = '#f2e6cf'; c.fillRect(0, 0, W, H); felt(c, '#b99f72', 4200, 3); shadow(c, 'rgba(60,70,90,0.35)', 14, 0, 6, () => R(c, 150, 90, 620, 330, '#a9d3e2', 36)); stit(c, [[172, 112], [748, 112], [748, 398], [172, 398]], '#ffffff'); shadow(c, 'rgba(60,70,90,0.3)', 6, 0, 3, () => C(c, 620, 190, 42, '#f7d06a')); clip(c, (q) => q.roundRect(158, 98, 604, 314, 30), () => { shadow(c, 'rgba(60,70,90,0.3)', 7, 0, -2, () => M(c, [[120, 400], [280, 290], [460, 350], [640, 280], [820, 350], [820, 470], [120, 470]], '#8fbf7a')); shadow(c, 'rgba(60,70,90,0.3)', 7, 0, -2, () => M(c, [[120, 430], [360, 360], [600, 400], [820, 350], [820, 470], [120, 470]], '#6fa564')); });
  shadow(c, 'rgba(60,40,20,0.4)', 18, 0, 5, () => R(c, -20, 850, W + 40, 260, '#c98f5f', 6)); N(26, (i) => L(c, i * 80 - 20, 905 + (i % 3) * 46, i * 80 + 34, 905 + (i % 3) * 46, al('#8f5f38', 0.45), 4)); stit(c, [[-30, 872], [1950, 872], [1950, 1200], [-30, 1200]], '#f4dcb8'); N(4, (i) => { const x = 980 + i * 220; shadow(c, 'rgba(60,70,90,0.3)', 6, 0, 3, () => { M(c, [[x - 46, 200], [x, 170 + (i % 2) * 16], [x + 46, 200], [x + 40, 250], [x, 268], [x - 40, 250]], ['#f2b8a0', '#a9cf9a', '#f7d98f', '#b9c4e6'][i]); }); L(c, x, 60, x, 172 + (i % 2) * 16, '#8f7a5f', 4); }); L(c, 900, 60, 1720, 60, '#8f7a5f', 6); };
const FG = (c) => { felt(c, '#4a3a2a', 2300, 9); grain(c, 0.3); };
const DRAW = (c, t) => {
  // tikar: panjang L dibuka dari kiri ke kanan; gulungan jejari mengecil
  const u = 0.5 - 0.5 * cos(TAU * (t + 0.3)), X0 = 150, LM = 1380, TH = 46, FY = 850, op = lp(0.1, 0.9, ss(0, 1, u)), ex = X0 + LM * op, rest = LM * (1 - op), RC = sqrt(44 * 44 + rest * TH * 1.0 / PI), cx = ex, cy = FY - RC;
  const BC = ['#5fae4a', '#7cc45a', '#4a9440', '#95d46c'];
  E(c, (X0 + ex) / 2 + 20, FY + 7, (ex - X0) / 2 + RC * 0.8, 15, al('#4a2f1a', 0.35));
  // bahagian rata: lapisan akar + rumput melambai
  const nb = floor((ex - X0) / 11); for (let i = 0; i < 126; i++) { const x = X0 + 6 + i * 11; if (x > ex - RC * 0.2) break; const r = fr(sin(i * 12.9898) * 43758.5), h = 92 + 50 * r, b = 21 * wave(t, 3, -x * 0.0011) + 8 * wave(t, 5, r) + (r - 0.5) * 26, sq = ss(ex - RC * 0.2, ex - RC * 1.5, x), hh = h * lp(0.35, 1, sq); M(c, [[x - 6, FY - TH + 5], [x + b * 0.32 - 5, FY - TH - hh * 0.5], [x + b, FY - TH - hh], [x + b * 0.32 + 6, FY - TH - hh * 0.5], [x + 7, FY - TH + 5]], BC[i % 4], al('#2f6a30', 0.45), 2); }
  shadow(c, 'rgba(60,40,20,0.35)', 7, 0, 3, () => P(c, [[X0 - 6, FY - TH], [ex, FY - TH], [ex, FY], [X0 - 2, FY]], '#f4ead2')); for (let i = 0; i < 126; i++) { const x = X0 + 4 + i * 11; if (x > ex - 4) break; const r = fr(sin(i * 78.233) * 12543); M(c, [[x, FY - TH + 7], [x + 8 * (r - 0.5), FY - TH * 0.5], [x + 14 * (r - 0.5), FY - 5]], null, '#d3bd92', 3.4, true); if (i % 2) E(c, x + 4, FY - TH + 9, 6, 4, '#c99a52', al('#7a5426', 0.5), 1.5); } c.setLineDash([14, 11]); L(c, X0 + 6, FY - 13, ex, FY - 13, '#c98f5f', 3.5); c.setLineDash([]);
  // gulungan: lingkaran lingkar; rumput di dalam lapisan
  const ro = (ex - X0) / RC * 1.0, turn = [0]; const ph = LM * op / max(60, RC); shadow(c, 'rgba(60,40,20,0.4)', 14, 4, 8, () => C(c, cx, cy, RC, '#f4ead2')); clip(c, (q) => q.arc(cx, cy, RC, 0, TAU), () => { const nT = (RC - 20) / TH, sp = (off) => N(max(8, floor(nT * 30)), (i, n = max(8, floor(nT * 30))) => { const f = i / (n - 1), a = PI / 2 - f * nT * TAU, r = RC - off - f * nT * TH; return [cx - cos(a) * max(0, r) * -1, cy + sin(a) * max(0, r)]; }).filter(([x, y]) => 1); const s1 = sp(TH * 0.6); M(c, s1, null, '#3f8a3a', TH * 0.62, true); M(c, s1, null, '#6fb850', TH * 0.44, true); const s2 = sp(TH * 0.14); M(c, s2, null, '#d3bd92', 4, true); N(floor(nT * 34), (i) => { const n = floor(nT * 34), f = i / n, a = PI / 2 - f * nT * TAU, r = RC - TH * 0.34 - f * nT * TH; if (r < 12) return; const x = cx + cos(a) * r, y = cy + sin(a) * r, l = TH * 0.52; L(c, x, y, x - cos(a + 0.5) * l, y - sin(a + 0.5) * l, BC[i % 4], 4.5); }); C(c, cx, cy, 15, '#3f8a3a'); });
  C(c, cx, cy, RC - 2, null, '#e2d2ab', 6); // jumbai rumput luar? akar di luar
  N(40, (i) => { const a = i * TAU / 40 + PI / 2 * 0 + ph, x = cx + cos(a) * (RC + 1), y = cy + sin(a) * (RC + 1); if (y > FY - 8) return; L(c, x, y, x + cos(a + 0.5) * 9, y + sin(a + 0.5) * 9, '#d3bd92', 3.4); });
  // butir air felt
  N(14, (i) => { const q9 = mulberry32(i * 5 + 4), k = fr(2 * t + q9()), x = X0 + 60 + q9() * max(40, ex - X0 - RC - 120), y = lp(470, FY - TH - 110, k * k); ga(c, sin(PI * k), () => { M(c, [[x, y - 17], [x + 10, y + 2], [x, y + 12], [x - 10, y + 2]], '#8fc9e6', al('#3f7fa4', 0.6), 2.5); }); });
};
export const G0598FodderMatUnroll = () => <Scene bg={BG} d={DRAW} fg={FG} />;
