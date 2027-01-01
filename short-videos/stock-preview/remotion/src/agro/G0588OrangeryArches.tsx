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
let GL; const LD = '#1a1712';
const PCS = []; const add = (p, k, g = 0) => PCS.push({p, k, g, x: p.reduce((s, q) => s + q[0], 0) / p.length, y: p.reduce((s, q) => s + q[1], 0) / p.length});
(() => { const r = mulberry32(7), jt = (k) => sh(k, (r() - 0.5) * 0.3); const AX = [320, 960, 1600], RA = 250, SP = 420, BY = 930; 
  for (let j = 0; j < 6; j++) for (let i = -1; i < 31; i++) { const x = i * 64 + (j % 2) * 32, y = 104 + j * 62; add([[x, y], [x + 64, y], [x + 64, y + 62], [x, y + 62]], jt(['#7a2f5a', '#1f5f7a', '#8f3a4a', '#2a4f86'][(i * 3 + j + 40) % 4])); }
  AX.forEach((cx) => { for (let j = 0; j < 4; j++) for (let i = 0; i < 9; i++) { const w = 500 / 9, x = cx - 250 + i * w, y = 712 + j * 55, o = (j + i) % 2 ? 8 : -8; add([[x, y + o], [x + w, y - o], [x + w, y + 55 + o], [x, y + 55 - o]], jt(j ? ['#1f6a42', '#2f8a4a', '#17543a', '#4f9a4a'][(i + j * 2) % 4] : ['#78b04a', '#5f9f46'][i % 2])); } });
  AX.forEach((cx, n) => { const ins = (x, y) => abs(x - cx) < RA && (y > SP || hypot(x - cx, y - SP) < RA); const sun = [cx + (n - 1) * -60, 400]; for (let j = 0; j < 12; j++) for (let i = -4; i < 5; i++) { const s = 62, x = cx + (i + (j % 2) * 0.5) * s, y = 150 + j * s * 0.92 + 30; const pts = N(6, (q) => { const a = q * TAU / 6 + PI / 6, px = x + cos(a) * s * 0.58, py = y + sin(a) * s * 0.62; return [px, py]; }); if (!pts.some(([a, b]) => ins(a, b) && b < 720)) continue; const pp = pts.map(([a, b]) => { let X = a, Y = b; if (Y <= SP) { const d = hypot(X - cx, Y - SP); if (d > RA) { X = cx + (X - cx) * RA / d; Y = SP + (Y - SP) * RA / d; } } else X = cl(X, cx - RA, cx + RA); return [X, min(Y, 724)]; }); const d = hypot(x - sun[0], y - sun[1]); add(pp, jt(d < 90 ? '#ffe28a' : d < 170 ? '#f9c46a' : pal(['#5fb4e6', '#2f7fd0', '#1a4fa8'], cl((d - 150) / 260))), 0.25); } });
  // lantai bercorak
  for (let j = 0; j < 4; j++) for (let i = -1; i < 17; i++) { const x = i * 128 + (j % 2) * 64, y = 952 + j * 42; add([[x, y], [x + 64, y - 22], [x + 128, y], [x + 64, y + 22]], jt((i + j) % 2 ? '#e9c98a' : '#b5654a')); add([[x + 64, y + 22], [x + 128, y], [x + 192, y + 22], [x + 128, y + 44]], jt('#2f7f74')); }
  // tembok: blok di luar gerbang
  const wl = ['#e9d9ae', '#f2e6c4', '#dcc692']; AX.forEach((cx) => { N(13, (i) => { const a0 = PI + i * PI / 13, a1 = PI + (i + 1) * PI / 13; add([[cx + cos(a0) * RA, SP + sin(a0) * RA], [cx + cos(a0) * (RA + 56), SP + sin(a0) * (RA + 56)], [cx + cos(a1) * (RA + 56), SP + sin(a1) * (RA + 56)], [cx + cos(a1) * RA, SP + sin(a1) * RA]], i === 6 ? '#e2702f' : jt(i % 2 ? '#d9a94a' : '#f2d27a')); }); });
  [-10, 570, 1210, 1850].forEach((x, n) => { const w = n === 0 || n === 3 ? 80 : 140; N(8, (j) => { const y = SP + j * 64; add([[x, y], [x + w / 2, y], [x + w / 2, y + 64], [x, y + 64]], jt(wl[(j + n) % 3])); add([[x + w / 2, y], [x + w, y], [x + w, y + 64], [x + w / 2, y + 64]], jt(wl[(j + n + 1) % 3])); }); });
  // bahagian atas: antara gerbang
  for (let i = 0; i < 24; i++) { const x = i * 80; [[0, 34], [34, 104]].forEach(([a, b], j) => add([[x, a], [x + 80, a], [x + 80, b], [x, b]], jt(j ? ['#1f4fa0', '#e2702f', '#1f4fa0', '#2f8a5a'][i % 4] : '#f2d27a'))); } 
  [0, 640, 1280, 1920].forEach((cx) => { const pt1 = [cx, 180 + 130]; N(6, (i) => { const a = i * TAU / 6, b = (i + 1) * TAU / 6; add([[cx, 215], [cx + cos(a) * 60, 215 + sin(a) * 60], [cx + cos(b) * 60, 215 + sin(b) * 60]], jt(i % 2 ? '#c8372d' : '#f2b03a')); }); });
  // pokok oren dalam pasu
  AX.forEach((cx, n) => { const ty = 560; add([[cx - 12, 690], [cx + 12, 690], [cx + 15, 812], [cx - 15, 812]], '#8a5a34'); const lf = []; N(3, (rg) => { const nn = [7, 13, 19][rg], R1 = [0, 62, 118][rg], R22 = [62, 118, 172][rg]; N(nn, (i) => { const a = (i + rg * 0.5) * TAU / nn, b = (i + 1 + rg * 0.5) * TAU / nn, w = 1 + 0.05 * sin(i * 4 + rg); add([[cx + cos(a) * R1, ty + sin(a) * R1], [cx + cos(a) * R22 * w, ty + sin(a) * R22 * w], [cx + cos((a + b) / 2) * R22 * 1.07, ty + sin((a + b) / 2) * R22 * 1.07], [cx + cos(b) * R22 * w, ty + sin(b) * R22 * w], [cx + cos(b) * R1, ty + sin(b) * R1]], jt(['#2f8a4a', '#4faa4f', '#1f6a42', '#78bf4a'][(i * 3 + rg) % 4])); }); }); [[-100, -70], [-30, -116], [62, -96], [116, -24], [26, -22], [-60, 6], [-122, 34], [-14, 78], [76, 62], [20, 136], [-76, 108]].forEach(([dx, dy]) => add(N(10, (q) => [cx + dx + cos(q * TAU / 10) * 25, ty + dy + sin(q * TAU / 10) * 25]), '#f5821f', 1)); [[-96, -74, -82, 0], [-82, -74, 0, 0]].forEach(() => {}); N(4, (i) => { const x0 = lp(-86, 86, i / 4), x1 = lp(-86, 86, (i + 1) / 4), b0 = x0 * 0.8, b1 = x1 * 0.8; add([[cx + x0, 830], [cx + x1, 830], [cx + b1, 960], [cx + b0, 960]], jt(i % 2 ? '#3f7fc4' : '#2a5fa8')); }); add([[cx - 98, 806], [cx + 98, 806], [cx + 98, 832], [cx - 98, 832]], '#f2c44a'); }); })();
const DRAW = (c, t) => {
  c.fillStyle = LD; c.fillRect(0, 0, W, H); const sx = lp(-900, 2800, t);
  PCS.forEach(({p, k, g, x, y}, i) => { const d = (x + (y - 540) * 0.55 - sx) / 330, b = Math.exp(-d * d), sh2 = 0.06 * wave(t, 2, i * 0.137), pu = g === 1 ? 0.14 + 0.14 * wave(t, 2, i * 0.23) : 0; const col = sh(mix(k, '#1a1a3a', 0.2 * (1 - b)), cl(b * 0.42 + sh2 + pu - 0.03, -0.3, 0.62)); P(c, p, col, LD, 7); });
  // kaca: kilau dalam kepingan
  GL ??= (() => { const m = mk(), r = mulberry32(3); PCS.forEach(({p, x, y}) => { m.globalCompositeOperation = 'destination-out'; P(m, p, '#000'); m.globalCompositeOperation = 'source-over'; const q = p.map(([a, b]) => [lp(x, a, 0.72) - 2, lp(y, b, 0.72) - 3]); clip(m, (z) => { p.forEach((v, i) => (i ? z.lineTo(...v) : z.moveTo(...v))); z.closePath(); }, () => { m.fillStyle = LG(m, x - 40, y - 50, x + 40, y + 50, al('#fff', 0.3), al('#fff', 0), al('#000', 0.22)); m.fillRect(x - 170, y - 170, 340, 340); N(3, () => { const a = x + (r() - 0.5) * 90, b = y + (r() - 0.5) * 70; M(m, [[a, b], [a + 22, b + 9 * (r() - 0.5)], [a + 50, b + 10 * (r() - 0.5)]], null, al('#fff', 0.2), 2, true); }); }); P(m, p, null, LD, 8); P(m, p.map(([a, b]) => [a - 1.4, b - 1.6]), null, al('#8f8672', 0.42), 1.6); }); [320, 960, 1600].forEach((cx) => { m.beginPath(); m.moveTo(cx - 250, 930); m.lineTo(cx - 250, 420); m.arc(cx, 420, 250, PI, 0); m.lineTo(cx + 250, 930); pt(m, null, LD, 14); }); return m.canvas; })(); c.drawImage(GL, 0, 0, W, H);
  c.save(); c.globalCompositeOperation = 'screen'; N(3, (i) => { const x = sx + (i - 1) * 190; P(c, [[x + 60, 0], [x + 190, 0], [x - 400, H], [x - 530, H]], al('#fff0b8', 0.13)); }); c.restore(); c.fillStyle = RG(c, 960, 540, 1180, al('#000', 0), al('#000', 0), al('#0a0818', 0.42)); c.fillRect(0, 0, W, H);
};
export const G0588OrangeryArches = () => <Scene d={DRAW} />;
