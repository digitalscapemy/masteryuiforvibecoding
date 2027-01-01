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
const TC = '#c8693f', AQ = '#4fb0a5', CR = '#f4e3c4', DK = '#5f2a18';
const BG = (c) => { c.fillStyle = LG(c, 0, 0, 0, H, '#8f3f26', '#b5573a', '#a04a2e'); c.fillRect(0, 0, W, H); glow(c, 960, 380, 1000, '#f0a070', 0.35); N(6, (i) => shadow(c, 'rgba(50,15,5,0.35)', 16, 0, 6, () => { c.beginPath(); const x = 160 + i * 320; c.moveTo(x - 138, 860); c.lineTo(x - 138, 470); c.arc(x, 470, 138, PI, 0); c.lineTo(x + 138, 860); c.closePath(); pt(c, '#7f3620'); })); shadow(c, 'rgba(50,15,5,0.5)', 14, 0, -4, () => R(c, -20, 850, W + 40, 260, LG(c, 0, 850, 0, H, '#c8693f', '#8f3f26'))); N(24, (i) => { const x = 40 + i * 80; P(c, [[x - 30, 1030], [x, 996], [x + 30, 1030], [x, 1064]], i % 2 ? AQ : CR); P(c, [[x - 13, 1030], [x, 1015], [x + 13, 1030], [x, 1045]], '#8f3f26'); }); L(c, 0, 972, W, 972, CR, 5); };
const FG = (c) => grain(c, 0.5);
// profil balang: [v 0 asas..1 mulut] -> separuh lebar
const PF = [(v) => 48 + 108 * pow(sin(PI * pow(v, 0.8) * 0.93), 0.9), (v) => 66 + 96 * sin(PI * (0.12 + v * 0.74)), (v) => 40 + 120 * pow(sin(PI * pow(v, 1.35) * 0.9), 1.1)];
const DRAW = (c, t) => {
  N(5, (b) => {
    const x = 220 + b * 370, h = [400, 330, 440, 340, 410][b], y = 880, pf = PF[b % 3], q = fr(t + 0.3 + b * 0.2), mw = pf(1) + 8, op = win(q, 0.04, 0.16, 0.72, 0.86), fl = ss(0.16, 0.66, q) * (1 - ss(0.88, 1, q)), k = [TC, '#e0a070', '#b5502f', '#d98a58', TC][b];
    const out = [...N(25, (i) => [x + pf(i / 24), y - h * i / 24]), ...N(25, (i) => [x - pf(1 - i / 24), y - h * (1 - i / 24)])]; E(c, x + 30, y + 6, 150, 20, al('#3a1208', 0.45)); E(c, x, y - h, mw, 20, '#3a140a');
    // benih mengalir masuk (di belakang bibir depan)
    const po = win(q, 0.18, 0.22, 0.6, 0.66), sk = ['#f2c14e', '#f4e3c4', '#8fbf5a', '#e07a3a', '#f2c14e'][b]; if (po > 0.01) { ga(c, po, () => N(46, (i) => { const u = fr(5 * t + i * 0.618), xx = x + (fr(i * 0.377) - 0.5) * 40 * (1 - u * 0.3) + 12 * sin(u * 5 + b), yy = -30 + (y - h + 36) * (0.35 * u + 0.65 * u * u); at(c, xx, yy, i + u * 7, 1, () => { E(c, 0, 0, 9, 5.5, sk, al(DK, 0.6), 1.5); }); })); }
    shadow(c, 'rgba(50,15,5,0.5)', 10, 6, 4, () => P(c, out, k)); clip(c, (p) => out.forEach((o, i) => (i ? p.lineTo(...o) : p.moveTo(...o))), () => { c.fillStyle = LG(c, x - 165, 0, x + 165, 0, al('#fff', 0.2), al('#fff', 0.05), al('#3a1208', 0), al('#3a1208', 0.42)); c.fillRect(x - 200, y - h - 30, 400, h + 60);
      // jalur corak: menyala ikut paras isi
      N(6, (r) => { const v = 0.12 + r * 0.145, yy = y - h * v, lit = ss(v - 0.1, v + 0.05, fl * 1.05), col = mix(sh(k, -0.3), [CR, AQ, CR, '#f2c14e', AQ, CR][(r + b) % 6], lit), hw = pf(v) + 20; if (r % 3 === 0) { M(c, N(9, (i) => [x - hw + i * hw / 4, yy + 12 * sqrt(max(0, 1 - pow(i / 4 - 1, 2))) ]), null, col, 12, true); } else if (r % 3 === 1) { N(13, (i) => { const a = (i - 6) / 6.4, xx = x + sin(a * 1.45) * hw * 0.93, w = 15 * cos(a * 1.4), yo = yy + 10 * cos(a * 1.4); P(c, [[xx - w, yo + 14], [xx, yo - 18], [xx + w, yo + 14]], col); }); } else { N(11, (i) => { const a = (i - 5) / 5.3, xx = x + sin(a * 1.45) * hw * 0.93, w = cos(a * 1.4); E(c, xx, yy + 10 * w, 15 * w, 16, null, col, 6); E(c, xx, yy + 10 * w, 4.5 * w, 5, col); }); } }); });
    c.beginPath(); c.ellipse(x, y - h, mw, 20, 0, 0, PI); pt(c, null, sh(k, 0.25), 15); c.beginPath(); c.ellipse(x, y - h, mw, 20, 0, 0.1, PI - 0.1); pt(c, null, CR, 3);
    [-1, 1].forEach((s) => { if (b % 2) return; M(c, [[x + s * (pf(0.92) + 2), y - h * 0.93], [x + s * (pf(0.9) + 58), y - h * 0.9], [x + s * (pf(0.7) + 42), y - h * 0.72], [x + s * (pf(0.66) - 6), y - h * 0.64]], null, sh(k, -0.35), 22, true); M(c, [[x + s * (pf(0.92) + 2), y - h * 0.935], [x + s * (pf(0.9) + 56), y - h * 0.905], [x + s * (pf(0.7) + 40), y - h * 0.725], [x + s * (pf(0.66) - 6), y - h * 0.645]], null, sh(k, 0.08), 15, true); });
    // penutup terapung
    at(c, x + op * 84 * (b % 2 ? -1 : 1), y - h - 12 - op * (126 + 9 * wave(t, 3, b * 0.3)), op * 0.34 * (b % 2 ? -1 : 1), 1, () => { shadow(c, 'rgba(50,15,5,0.4)', 8, 4, 5, () => { c.beginPath(); c.ellipse(0, 0, mw + 6, 16, 0, 0, PI); c.bezierCurveTo(-mw * 0.9, -46, -mw * 0.3, -50, 0, -52); c.bezierCurveTo(mw * 0.3, -50, mw * 0.9, -46, mw + 6, 0); pt(c, LG(c, -mw, 0, mw, 0, sh(k, 0.2), k, sh(k, -0.35))); }); M(c, [[-mw * 0.86, -12], [0, 2], [mw * 0.86, -12]], null, AQ, 8, true); M(c, [[-mw * 0.62, -30], [0, -19], [mw * 0.62, -30]], null, CR, 5, true); ball(c, 0, -64, 19, sh(k, -0.05), 0.35); });
  });
};
export const G0540ClaySeedJars = () => <Scene bg={BG} d={DRAW} fg={FG} />;
