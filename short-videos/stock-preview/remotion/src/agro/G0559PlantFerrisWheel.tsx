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
const RD = '#d8432f', IN = '#23384a', CR = '#fbf3df';
const BG = (c) => { c.fillStyle = CR; c.fillRect(0, 0, W, H); C(c, 1370, 380, 270, '#f9dfae'); const r = mulberry32(6); [['#e6dfc6', 620, 26], ['#d2d9c2', 700, 20]].forEach(([k, y, n]) => N(n, (i) => { const w = W / n, x = i * w, h = 60 + r() * 290; R(c, x + 3, y - h, w - 8, h + 200, k, [6, 0, 20][i % 3]); N(floor(h / 30), (q) => N(3, (m) => R(c, x + 12 + m * (w - 30) / 3, y - h + 16 + q * 28, (w - 40) / 4, 12, al('#fbf3df', 0.75), 2))); })); R(c, -10, 850, W + 20, 240, '#7fa88f'); R(c, -10, 850, W + 20, 20, '#5f8a74'); N(25, (i) => L(c, i * 80, 870, i * 80 - 60, H, al('#5f8a74', 0.5), 3)); N(3, (i) => { const x = 1330 + i * 200; R(c, x, 770, 130, 90, '#e9e2cb', 8, IN, 5); N(4, (q) => L(c, x + 16, 790 + q * 16, x + 114, 790 + q * 16, IN, 4)); }); };
const FG = (c) => grain(c, 0.18);
const DRAW = (c, t) => {
  const X = 690, T0 = 110, B0 = 820, hw = (y) => lp(66, 290, (y - T0) / (B0 - T0)), NT = 16;
  // laluan rantai: A tertutup; panjang seragam
  const A = [X - hw(T0 + 90), T0 + 90], B = [X - hw(B0 - 60), B0 - 60], rT = 74, rB = 74, top = [X, T0 + 78], bl = [X - 226, B0 - 74], br = [X + 226, B0 - 74]; const th = atan2(br[0] - top[0], br[1] - top[1]), nx = cos(th), ny = -sin(th); const seg = []; const r = 70; const line = (p, q) => { const d = hypot(q[0] - p[0], q[1] - p[1]); seg.push([d, (u) => [lp(p[0], q[0], u), lp(p[1], q[1], u)]]); }, arc = (o, a, b) => seg.push([abs(b - a) * r, (u) => { const q = lp(a, b, u); return [o[0] + cos(q) * r, o[1] + sin(q) * r]; }]); const aR = -th; // normal kanan
  arc(top, PI + th, TAU - th); line([top[0] + cos(-th) * r, top[1] + sin(-th) * r], [br[0] + cos(-th) * r, br[1] + sin(-th) * r]); arc(br, -th, PI / 2); line([br[0], br[1] + r], [bl[0], bl[1] + r]); arc(bl, PI / 2, PI + th); line([bl[0] + cos(PI + th) * r, bl[1] + sin(PI + th) * r], [top[0] + cos(PI + th) * r, top[1] + sin(PI + th) * r]);
  const Tt = seg.reduce((s, g) => s + g[0], 0), pos = (u) => { let d = fr(u) * Tt, i = 0; while (i < seg.length - 1 && d > seg[i][0]) d -= seg[i++][0]; return seg[i][1](d / seg[i][0]); };
  E(c, X + 40, 866, 420, 20, al(IN, 0.25));
  // rangka A belakang
  const fr2 = (dx, k, w) => { L(c, top[0] + dx, top[1], bl[0] + dx - 30, 862, IN, w + 9); L(c, top[0] + dx, top[1], br[0] + dx + 30, 862, IN, w + 9); L(c, top[0] + dx, top[1], bl[0] + dx - 30, 862, k, w); L(c, top[0] + dx, top[1], br[0] + dx + 30, 862, k, w); N(3, (i) => { const u = 0.3 + i * 0.24, y = lp(top[1], 862, u), ww = lp(0, 256, u); L(c, X + dx - ww, y, X + dx + ww, y, IN, w * 0.6 + 7); L(c, X + dx - ww, y, X + dx + ww, y, k, w * 0.6); }); }; fr2(26, '#b5372a', 17);
  // rantai
  const ch = N(90, (i) => pos(i / 90)); P(c, ch, null, IN, 13); N(NT * 9, (i) => { const [x, y] = pos(i / (NT * 9) + t * 4 / NT); C(c, x, y, 3.6, '#e9c46a'); });
  // gear: sudut ikut lilitan rantai. 4 tapak dulang satu gelung
  const turn = (4 / NT) * Tt / r; const gs = Math.round(turn / (TAU / 14)) * TAU / 14; [top, bl, br].forEach(([x, y]) => { const p = []; N(28 * 2, (i) => { const a = gs * t + i * TAU / 56, q = i % 4 < 2 ? 62 : 52; p.push([x + cos(a) * q, y + sin(a) * q]); }); P(c, p, '#e9a93a', IN, 6); C(c, x, y, 38, '#f6c862', IN, 5); N(7, (i) => C(c, x + cos(gs * t + i * TAU / 7) * 25, y + sin(gs * t + i * TAU / 7) * 25, 5, IN)); C(c, x, y, 12, IN); });
  // dulang tergantung sentiasa tegak
  const tr = N(NT, (i) => [pos(i / NT + t * 4 / NT), i]).sort((p, q) => p[0][1] - q[0][1]); tr.forEach(([[x, y], i]) => at(c, x, y, 0.045 * wave(t, 4, i % 4 * 0.25), 1, () => { L(c, 0, 0, -52, 40, IN, 6); L(c, 0, 0, 52, 40, IN, 6); C(c, 0, 0, 10, CR, IN, 5); const k = i % 4; N(5, (m) => { const px = -48 + m * 24; if (k === 0) N(5, (q) => leaf(c, px, 42, -PI / 2 + (q - 2) * 0.5, 34, 9, ['#57a85a', '#7cc46a', '#3f8f4f'][q % 3], null)); else if (k === 1) { C(c, px, 30, 15, '#8fce6a', IN, 2.5); C(c, px - 3, 26, 7, '#c4ea9a'); } else if (k === 2) N(3, (q) => leaf(c, px, 42, -PI / 2 + (q - 1) * 0.4, 40, 11, '#a8385a', null)); else N(3, (q) => { L(c, px + q * 5 - 5, 42, px + q * 8 - 8, 8 + (q % 2) * 7, '#3f8f4f', 4); }); }); P(c, [[-68, 40], [68, 40], [58, 70], [-58, 70]], i % 2 ? '#3f8a7a' : '#4f9f8c', IN, 6); L(c, -56, 50, 56, 50, al('#fff', 0.5), 4); }));
  fr2(-26, RD, 17); R(c, X - 300, 848, 600, 22, IN, 6); R(c, X + 330, 760, 120, 96, '#3f8a7a', 10, IN, 6); C(c, X + 390, 800, 26, CR, IN, 5); at(c, X + 390, 800, TAU * 4 * t, 1, () => L(c, 0, 0, 0, -19, RD, 5)); P(c, [[X + 330, 800], [br[0], br[1] + 10], [br[0], br[1] - 10], [X + 330, 780]], null, IN, 5);
  // awan
  N(4, (i) => { const x = fr(t + i / 4) * 2400 - 240, y = 110 + (i * 61) % 170; ga(c, 0.95, () => at(c, x, y, 0, 0.75 + (i % 2) * 0.2, () => { c.beginPath(); c.arc(0, 0, 32, PI / 2, PI * 1.5); c.arc(44, -24, 42, PI, 0); c.arc(112, -4, 36, -PI / 2, PI / 2); c.closePath(); pt(c, '#ffffff'); })); });
};
export const G0559PlantFerrisWheel = () => <Scene bg={BG} d={DRAW} fg={FG} />;
