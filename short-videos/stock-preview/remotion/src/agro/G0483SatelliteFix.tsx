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
const EX = 960, EY = 1560, ER = 830;
const BG = (c) => { c.fillStyle = RG(c, 960, 900, 1200, '#1f3f7a', '#101f4a', '#070d24'); c.fillRect(0, 0, W, H); const r = mulberry32(9); N(260, () => C(c, r() * W, r() * 900, 0.7 + r() * 1.9, al('#fff', 0.25 + r() * 0.7))); N(3, (i) => { c.beginPath(); c.ellipse(960, 640, 800 - i * 90, 330 - i * 30, (i - 1) * 0.16, 0, TAU); c.setLineDash([3, 13]); pt(c, null, al('#ffd98a', 0.35), 2.5); c.setLineDash([]); }); glow(c, EX, EY, ER + 190, '#6fd0ff', 0.85); };
const DRAW = (c, t) => {
  const SAT = N(3, (i) => { const a = -PI / 2 + (i - 1) * 0.86 + 0.16 * sin(TAU * (t + i / 3)); return [960 + cos(a) * (740 - i * 20), 690 + sin(a) * (470 - abs(i - 1) * -10), i]; }); const TX = EX, TY = EY - ER - 34;
  // bola bumi
  clip(c, (q) => q.arc(EX, EY, ER, 0, TAU), () => { c.fillStyle = RG(c, EX - 160, EY - ER + 60, 900, '#8fd06a', '#4f9f58', '#1f5f4a'); c.fillRect(0, 600, W, 500); N(120, (i) => { const a = -PI / 2 + ((fr(i / 120 - t / 1) - 0.5) * TAU * 0.5), w = (PI / 120) * 0.92, k = ['#9fd86f', '#5faa55', '#d9c45a', '#7fbf5f', '#c9954e', '#489150'][i % 6]; N(3, (j) => { const r1 = ER + 2 - j * 62, r0 = r1 - 58; P(c, [[EX + cos(a) * r1, EY + sin(a) * r1], [EX + cos(a + w) * r1, EY + sin(a + w) * r1], [EX + cos(a + w) * r0, EY + sin(a + w) * r0], [EX + cos(a) * r0, EY + sin(a) * r0]], sh(['#9fd86f', '#5faa55', '#d9c45a', '#7fbf5f', '#c9954e', '#489150'][(i + j * 2) % 6], -j * 0.14)); }); }); });
  N(24, (i) => { const a = -PI / 2 + (fr(i / 24 - t) - 0.5) * PI; const s = 0.7 + (i % 3) * 0.2; if (i % 4 === 0) return; at(c, EX + cos(a) * ER, EY + sin(a) * ER, a + PI / 2, s, () => { R(c, -4, -24, 8, 26, '#5f3f2a'); C(c, 0, -42, 24, '#2f7a4a'); C(c, -7, -49, 13, '#5fae5f'); }); });
  // julat isyarat
  SAT.forEach(([x, y, i]) => { const D = hypot(TX - x, TY - y), a = atan2(TY - y, TX - x); N(4, (q) => { const k = fr(2 * t + q / 4 + i * 0.08); c.beginPath(); c.arc(x, y, 60 + k * (D - 60), a - 0.55, a + 0.55); pt(c, null, al(['#ffd25e', '#7fe8ff', '#ff9ac0'][i], sin(PI * k) * 0.9), 6); }); c.setLineDash([10, 12]); c.lineDashOffset = -t * 22 * 20; L(c, x, y, TX, TY, al(['#ffd25e', '#7fe8ff', '#ff9ac0'][i], 0.6), 3); c.setLineDash([]); });
  const pu = fr(2 * t); E(c, TX, TY + 32, 40 + 120 * pu, 9 + 24 * pu, null, al('#ffffff', 1 - pu), 5); [0, 1, 2].forEach((i) => { const a = i * 2.094 + TAU * t; C(c, TX, TY - 40, 88, null, al('#ffffff', 0.16), 2); C(c, TX + cos(a) * 88, TY - 40 + sin(a) * 88, 6, ['#ffd25e', '#7fe8ff', '#ff9ac0'][i]); });
  // traktor
  at(c, TX, TY + 36 + 1.5 * wave(t, 12), 0, 1.25, () => { P(c, [[-30, -40], [-30, -84], [14, -84], [22, -44], [72, -40], [78, -14], [-30, -14]], '#ffb52e'); P(c, [[-22, -46], [-22, -77], [9, -77], [15, -46]], '#cfefff'); R(c, -36, -90, 58, 9, '#fff', 4); C(c, -8, -96, 8, '#fff'); R(c, 50, -62, 6, 24, '#3a3f52'); [[-16, -24, 25], [56, -17, 17]].forEach(([x, y, r]) => { C(c, x, y, r, '#20243a'); C(c, x, y, r * 0.5, '#fff3cf'); N(5, (i) => { const e = TAU * 6 * t + i * 1.257; L(c, x, y, x + cos(e) * r * 0.45, y + sin(e) * r * 0.45, '#20243a', 3); }); }); });
  // satelit
  SAT.forEach(([x, y, i]) => at(c, x, y, atan2(TY - y, TX - x) - PI / 2 + 0.05 * wave(t, 2, i / 3), 1.1, () => { [-1, 1].forEach((s) => { R(c, s > 0 ? 42 : -162, -28, 120, 56, '#2f6fd0', 5, '#bfe0ff', 3); N(3, (q) => L(c, s * (72 + q * 30), -28, s * (72 + q * 30), 28, '#bfe0ff', 2.5)); L(c, s * 42, 0, s * 162, 0, '#bfe0ff', 2.5); L(c, s * 28, 0, s * 44, 0, '#dfe6ee', 7); }); R(c, -30, -40, 60, 78, LG(c, -30, 0, 30, 0, '#fff3cf', '#e3ab3a', '#a8741c'), 8); c.beginPath(); c.arc(0, 46, 26, 0, PI, true); pt(c, '#eef4f8', '#9fb0c0', 3); L(c, 0, 44, 0, 66, '#dfe6ee', 4); C(c, 0, 68, 6, ['#ffd25e', '#7fe8ff', '#ff9ac0'][i]); glow(c, 0, 68, 34, ['#ffd25e', '#7fe8ff', '#ff9ac0'][i], 0.5 + 0.4 * wave(t, 4, i / 3)); }));
};
export const G0483SatelliteFix = () => <Scene bg={BG} d={DRAW} />;
