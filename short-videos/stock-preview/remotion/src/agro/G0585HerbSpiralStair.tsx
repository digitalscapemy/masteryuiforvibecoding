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
const IN = '#22302c';
const BG = (c) => { c.fillStyle = '#fcfbf7'; c.fillRect(0, 0, W, H); const r = mulberry32(3); N(30, () => glow(c, 960 + (r() - 0.5) * 760, r() * H, 110 + r() * 210, ['#d6ebd2', '#e4f2e6', '#cfe6df', '#f0f4dc'][floor(r() * 4)], 0.4)); N(150, () => C(c, 960 + (r() - 0.5) * 1100, r() * H, 1 + r() * 3.4, al('#5f9a72', 0.22))); };
const FG = (c) => grain(c, 0.25);
const DRAW = (c, t) => {
  const X = 960, ST = 14, TN = 3.3, PT = 250, EL = 0.34, RO = 350, RI = 46; const pj = (a, r, h) => [X + cos(a) * r, 560 - h + sin(a) * r * EL]; const rot = t * TAU; // satu pusingan, tangga naik satu puncak setiap pusingan -> gelung tepat
  const items = []; const n0 = -Math.ceil(TN * ST / 2), n1 = -n0; for (let i = n0 - ST; i <= n1 + ST; i++) { const a = i * TAU / ST + rot, h = (i / ST) * PT - 0 + 0; const hh = h + t * PT * 0; items.push({a, h: hh, i, z: sin(a)}); }
  // ketinggian: bila berputar satu pusingan penuh setiap anak tangga kembali ke tempat sama
  const wob = (x, s) => x + 1.2 * sin(s * 7.3);
  const col = (f) => { };
  const step = ({a, h, i, z}) => { const da = TAU / ST * 0.94, p = [[a, RI], [a, RO], [a + da * 0.5, RO], [a + da, RO], [a + da, RI]].map(([q, r]) => pj(q, r, h)), lo = [[a, RO], [a + da * 0.5, RO], [a + da, RO]].map(([q, r]) => pj(q, r, h - 30)); if (max(...p.map((q) => q[1])) < -170 || min(...p.map((q) => q[1])) > H + 60) return; const ft = z > -0.1, k = ((i % ST) + ST) % ST;
    if (ft) { P(c, [p[1], p[2], p[3], lo[2], lo[1], lo[0]], '#cfdcd2', IN, 3); N(6, (m) => { const u = m / 6, q = pj(a + da * u, RO, h); L(c, q[0], q[1] + 4, q[0], q[1] + 27, al(IN, 0.35), 1.7); }); } else { const l2 = [[a, RI], [a + da, RI]].map(([q, r]) => pj(q, r, h - 30)); P(c, [p[0], p[4], l2[1], l2[0]], '#cfdcd2', IN, 2); }
    { const e0 = z < 0 ? a + da : a, s0 = [pj(e0, RI, h), pj(e0, RO, h), pj(e0, RO, h - 30), pj(e0, RI, h - 30)]; if (cos(e0) * (z < 0 ? 1 : -1) < 2) P(c, s0, '#b9cabf', IN, 2.4); }
    P(c, p, '#f4f8f2', IN, 3); P(c, [pj(a + da * 0.1, RO * 0.45, h), pj(a + da * 0.1, RO * 0.94, h), pj(a + da * 0.9, RO * 0.94, h), pj(a + da * 0.9, RO * 0.45, h)], '#a98a6a', IN, 2.2);
    // herba
    const kd = k % 4; N(5, (m) => { const u = 0.2 + m * 0.15, rr = RO * (m % 2 ? 0.62 : 0.84), [x, y] = pj(a + da * u, rr, h), sw = 0.06 * wave(t, 2, k / ST + m * 0.13), s = 0.9 + 0.2 * z; at(c, x, y, sw, s, () => { if (kd === 0) { L(c, 0, 0, 0, -48, IN, 2.4); N(3, (q) => [-1, 1].forEach((d) => leaf(c, 0, -10 - q * 15, d > 0 ? -0.4 : PI + 0.4, 27, 8, ['#6fb56a', '#8fcb7a', '#4f9a5a'][q], IN))); } else if (kd === 1) { N(5, (q) => { const e = (q - 2) * 0.2; L(c, 0, 0, sin(e) * 58, -cos(e) * 58, '#5f8f7a', 5); N(5, (w) => { const l = 12 + w * 10; [-1, 1].forEach((d) => L(c, sin(e) * l, -cos(e) * l, sin(e) * l + d * 7, -cos(e) * l - 6, IN, 1.5)); }); }); } else if (kd === 2) { N(7, (q) => { const e = (q - 3) * 0.3; M(c, [[0, 0], [sin(e) * 24, -26], [sin(e) * 50, -52 + abs(q - 3) * 5]], null, q % 2 ? '#8fcb7a' : '#4f9a5a', 4.5, true); }); } else { N(6, (q) => { const e = -PI + q * PI / 5, ex = cos(e) * 23, ey = -25 + sin(e) * 20; L(c, 0, 0, ex, ey, IN, 1.6); C(c, ex, ey, 11, ['#a9d98a', '#7fc08a', '#c4e6a0'][q % 3], IN, 2); }); } }); });
  };
  // tiang tengah dan susunan kedalaman: per pusingan, belakang dahulu
  const srt = items.sort((p, q) => (p.h + 0 * p.z) - (q.h)); const lv = []; srt.forEach((s) => lv.push(s)); const bk = srt.filter((s) => s.z + sin(s.a + TAU / ST) < 0), ft2 = srt.filter((s) => s.z + sin(s.a + TAU / ST) >= 0); bk.sort((p, q) => p.z - q.z || p.h - q.h).forEach(step); R(c, X - 27, -20, 54, H + 40, LG(c, X - 27, 0, X + 27, 0, '#ffffff', '#dbe6de', '#a9bcb0'), 0, IN, 3.2); N(15, (i) => { const y = i * 80 - 20; c.beginPath(); c.ellipse(X, y, 27, 9, 0, 0, PI); pt(c, null, al(IN, 0.5), 2); }); ft2.sort((p, q) => p.h - q.h || p.z - q.z).forEach(step);
  // susur tangan
  const rail = (f) => { let cur = []; const fl = () => { if (cur.length > 1) { M(c, cur, null, IN, 8, true); M(c, cur, null, '#8fb59c', 4, true); } cur = []; }; for (let s = n0 * 4 - ST * 4; s <= (n1 + ST) * 4; s++) { const a = s / 4 * TAU / ST + rot; if ((sin(a) >= 0) === f) cur.push(pj(a, RO + 4, s / 4 / ST * PT + 128)); else fl(); } fl(); }; rail(true); ft2.forEach((s) => { const a = s.a + TAU / ST * 0.06, [x, y] = pj(a, RO + 2, s.h), [x1, y1] = pj(a, RO + 4, s.h + 128); if (sin(a) > 0) L(c, x, y, x1, y1, IN, 3); });
};
export const G0585HerbSpiralStair = () => <Scene bg={BG} d={DRAW} fg={FG} />;
