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
const wash = (c, p, k, a, sd, n = 3, e = 7) => { const r = mulberry32(sd); N(n, () => M(c, p.map(([x, y]) => [x + (r() - 0.5) * e, y + (r() - 0.5) * e]), al(k, a))); M(c, p, null, al(sh(k, -0.25), a * 0.9), 2.2); };
const BG = (c) => { c.fillStyle = '#fbf9f2'; c.fillRect(0, 0, W, H); const r = mulberry32(9); N(60, () => { const x = r() * W, y = r() * 760; glow(c, x, y, 90 + r() * 240, ['#cfe6ee', '#dff0e0', '#fbf0cf', '#c6dfec'][floor(r() * 4)], 0.3); }); wash(c, [[-60, 850], [500, 840], [1100, 852], [1980, 842], [1980, 1140], [-60, 1140]], '#d9c2a0', 0.4, 2, 4, 14); N(26, (i) => M(c, [[i * 80 - 30, 890 + (i * 37) % 170], [i * 80 + 60, 887 + (i * 37) % 170], [i * 80 + 150, 892 + (i * 37) % 170]], null, al('#a8875a', 0.18), 5, true)); // bingkai tingkap
  [[1120, 60, 700, 700]].forEach(([x, y, w, h]) => { R(c, x, y, w, h, al('#bfe0ee', 0.45)); N(16, (i) => { const q = mulberry32(i + 3); clip(c, (p) => p.rect(x, y, w, h), () => glow(c, x + q() * w, y + q() * h, 130 + q() * 90, i % 3 ? '#a9d4ea' : '#cfe8c9', 0.4)); }); [0, 0.5, 1].forEach((u) => { L(c, x + u * w, y - 10, x + u * w, y + h + 10, al('#b9a890', 0.5), 15); L(c, x - 10, y + u * h, x + w + 10, y + u * h, al('#b9a890', 0.5), 15); }); }); N(120, () => C(c, r() * W, r() * H, 1 + r() * 2.5, al('#8fb0a0', 0.25))); };
const FG = (c) => grain(c, 0.35);
const LV = N(17, (i) => ({a: -PI / 2 + (i - 8) * 0.19 + 0.12 * sin(i * 5), l: 190 + 95 * sin(i * 2.1 + 1) - abs(i - 8) * 5, w: 66 + 16 * sin(i * 3.3), k: ['#8fc25a', '#a9d36a', '#6fae4f', '#c4e08a', '#7fb85a'][i % 5]}));
const DRAW = (c, t) => {
  const X = 620, TY = 470, BY = 900, q = 0.5 - 0.5 * cos(TAU * t), g = ss(0.02, 0.78, t) * (1 - ss(0.84, 1, t)), lv = lp(545, 800, g), rl = lp(120, 385, g); // air turun, akar memanjang, isi semula
  // sinar tingkap
  N(3, (i) => P(c, [[1180 + i * 210, 80], [1330 + i * 210, 80], [630 + i * 230, 1060], [420 + i * 230, 1060]], al('#fff2b8', 0.14 + 0.06 * wave(t, 1, i * 0.2)))); E(c, X + 90, BY + 8, 270, 30, al('#7f8f9f', 0.28)); E(c, X + 130, BY + 16, 200, 18, al('#a9d4e6', 0.35));
  const jar = [[X - 110, TY], [X - 112, TY + 34], [X - 158, TY + 84], [X - 166, TY + 200], [X - 164, BY - 40], [X - 132, BY], [X + 132, BY], [X + 164, BY - 40], [X + 166, TY + 200], [X + 158, TY + 84], [X + 112, TY + 34], [X + 110, TY]];
  M(c, jar, al('#dff0f2', 0.5)); clip(c, (p) => { p.moveTo(X - 110, TY); p.lineTo(X - 112, TY + 34); p.quadraticCurveTo(X - 166, TY + 76, X - 166, TY + 190); p.lineTo(X - 164, BY - 40); p.quadraticCurveTo(X - 160, BY, X - 128, BY); p.lineTo(X + 128, BY); p.quadraticCurveTo(X + 160, BY, X + 164, BY - 40); p.lineTo(X + 166, TY + 190); p.quadraticCurveTo(X + 166, TY + 76, X + 112, TY + 34); p.lineTo(X + 110, TY); }, () => {
    const sf = N(13, (i) => [X - 190 + i * 32, lv + 4 * sin(i * 1.1 + TAU * 3 * t)]); M(c, [...sf, [X + 200, BY + 30], [X - 200, BY + 30]], al('#7fc4de', 0.42)); M(c, [...sf.map(([x, y]) => [x, y + 30]), [X + 200, BY + 30], [X - 200, BY + 30]], al('#4fa3c9', 0.2)); N(8, (i) => glow(c, X - 120 + (i * 97) % 240, lv + 60 + (i * 53) % 260, 62, '#3f8fb8', 0.16));
    // akar
    N(26, (i) => { const u = (i - 12.5) / 12.5, l = rl * (0.72 + 0.28 * sin(i * 2.7 + 1)), p = N(12, (m) => { const v = m / 11; return [X + u * 52 + u * 76 * sqrt(v) * min(1, l / 250) + (9 * sin(v * 7 + i * 1.7) + 7 * wave(t, 2, i * 0.09 - v * 0.4)) * v, TY + 62 + l * v]; }); M(c, p, null, al('#c9b98a', 0.55), 5.5, true); M(c, p, null, '#fffdf4', 3.2, true); N(6, (m) => { const [x, y] = p[4 + m], s = (m + i) % 2 ? 1 : -1; M(c, [[x, y], [x + s * 9, y + 9], [x + s * 15, y + 21]], null, al('#fffdf4', 0.9), 1.8, true); }); });
    // mengisi semula: aliran + buih
    const po = win(t, 0.82, 0.86, 0.95, 0.99); ga(c, po, () => { M(c, [[X + 84, TY - 8], [X + 90, lp(TY, lv, 0.5)], [X + 84 + 4 * wave(t, 9), lv + 8]], null, '#9fd8ec', 15, true); N(16, (i) => { const k = fr(t * 12 + i * 0.618); C(c, X + 84 + (fr(i * 0.377) - 0.5) * 130 * k, lv + 100 * (1 - k), 4 + (i % 3) * 3, null, al('#ffffff', 0.85), 2.5); }); }); N(9, (i) => { const k = fr(t * 3 + i * 0.618), y = lp(BY - 20, lv, k); C(c, X - 120 + (i * 61) % 240 + 6 * sin(k * 9), y, 3.5 + (i % 3) * 1.5, null, al('#ffffff', 0.75 * sin(PI * k)), 2); });
  });
  const po2 = win(t, 0.82, 0.86, 0.95, 0.99); ga(c, po2, () => M(c, [[X + 260, TY - 330], [X + 170, TY - 250], [X + 100, TY - 120], [X + 84, TY + 6]], null, al('#8fd0e8', 0.8), 15, true));
  // kaca: kilau + bibir
  M(c, jar, null, al('#6f9aa8', 0.75), 5); M(c, [[X - 138, TY + 120], [X - 146, TY + 220], [X - 142, BY - 60]], null, al('#ffffff', 0.85), 13, true); M(c, [[X + 142, TY + 150], [X + 147, TY + 230]], null, al('#ffffff', 0.7), 8, true); [0, 14, 28].forEach((d) => { c.beginPath(); c.ellipse(X, TY + 4 + d, 111, 15, 0, 0, PI); pt(c, null, al('#6f9aa8', 0.6), 3); });
  // pasu jaring + daun
  wash(c, [[X - 88, TY - 8], [X + 88, TY - 8], [X + 66, TY + 76], [X - 66, TY + 76]], '#4f5f66', 0.5, 11, 2, 4); N(5, (i) => L(c, X - 62 + i * 31, TY + 6, X - 50 + i * 25, TY + 68, al('#f4fbf6', 0.8), 7)); E(c, X, TY - 8, 118, 17, '#e6ece6', al('#6f9aa8', 0.8), 4); E(c, X, TY - 11, 70, 10, '#b5764a');
  const gl = 0.94 + 0.1 * g; LV.map((l, i) => [l, i]).sort((p, r) => abs(r[1] - 8) - abs(p[1] - 8)).forEach(([l, i]) => at(c, X + (i - 8) * 4, TY - 12, l.a + 0.03 * wave(t, 1, i * 0.1) + 0.014 * wave(t, 3, i * 0.2), gl, () => { const pts = [[0, -7]], n = 9; for (let m = 1; m <= n; m++) { const u = m / n; pts.push([l.l * u, -l.w * pow(sin(PI * min(0.93, u * 0.86 + 0.07)), 0.8) * (0.3 + u * 0.8) + 9 * sin(m * 2.6 + i)]); } for (let m = n; m > 0; m--) { const u = m / n; pts.push([l.l * u + 8, l.w * pow(sin(PI * min(0.93, u * 0.86 + 0.07)), 0.8) * (0.3 + u * 0.8) + 9 * sin(m * 2.1 + i * 2)]); } pts.push([0, 7]); M(c, pts, l.k); M(c, pts, al('#ffffff', 0.1), al(sh(l.k, -0.35), 0.65), 2.5); M(c, pts.map(([x, y]) => [x * 0.66, y * 0.6]), al(sh(l.k, -0.3), 0.22)); M(c, [[0, 0], [l.l * 0.5, 4], [l.l * 0.93, 0]], null, al('#f6fbe0', 0.85), 6, true); N(5, (m) => { const x = l.l * (0.25 + m * 0.14); [-1, 1].forEach((s) => M(c, [[x, 2], [x + 20, s * l.w * 0.28], [x + 32, s * l.w * 0.52]], null, al('#f6fbe0', 0.6), 2.5, true)); }); }));
};
export const G0555KratkyJar = () => <Scene bg={BG} d={DRAW} fg={FG} />;
