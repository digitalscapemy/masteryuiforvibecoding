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
const IK = '#4a3b34', I = iso(900, 330, 84);
const hatch = (c, pts, k, g, a, sd) => clip(c, (q) => { pts.forEach((p, i) => (i ? q.lineTo(...p) : q.moveTo(...p))); q.closePath(); }, () => { const xs = pts.map((p) => p[0]), ys = pts.map((p) => p[1]), cx = (min(...xs) + max(...xs)) / 2, cy = (min(...ys) + max(...ys)) / 2, r = hypot(max(...xs) - min(...xs), max(...ys) - min(...ys)) / 2; at(c, cx, cy, a, 1, () => { for (let y = -r, i = 0; y < r; y += g, i++) L(c, -r, y + 3 * sin(i * 2.1 + sd), r, y + 3 * sin(i * 1.3 + sd), k, 1.8); }); });
const q4 = (a) => a.map((p) => I(...p));
const BG = (c) => { c.fillStyle = '#f1f4f4'; c.fillRect(0, 0, W, H); const r = mulberry32(5); N(36, () => glow(c, r() * W, r() * H, 120 + r() * 240, ['#dfe9ee', '#ffffff', '#e6ecf3'][floor(r() * 3)], 0.5)); N(160, () => { const x = r() * W, y = r() * H; L(c, x, y, x + 26 + r() * 40, y + 12 + r() * 9, al('#a9b9c4', 0.25), 2); });
  // dua dinding bata belakang
  const wall = (ax) => { const n = 15, hh = 3; const a = ax ? [[-3.4, -2.6, 0], [9.6, -2.6, 0], [9.6, -2.6, hh], [-3.4, -2.6, hh]] : [[-3.4, -2.6, 0], [-3.4, 8.6, 0], [-3.4, 8.6, hh], [-3.4, -2.6, hh]]; P(c, q4(a), ax ? '#d9967a' : '#c98468', IK, 4); for (let j = 0; j < 11; j++) for (let i = 0; i < 30; i++) { const u = i * 0.46 + (j % 2) * 0.23, L1 = ax ? 13 : 11.2; if (u > L1 - 0.4) continue; const z = j * 0.27 + 0.03, p = (v, w) => (ax ? [-3.4 + v, -2.6, w] : [-3.4, -2.6 + v, w]); P(c, q4([p(u, z), p(u + 0.42, z), p(u + 0.42, z + 0.22), p(u, z + 0.22)]), ['#d58e70', '#e2a68a', '#c87f62', '#dc9a7e'][(i * 7 + j * 3) % 4], al(IK, 0.55), 1.8); } const top = ax ? [[-3.6, -2.9, hh], [9.6, -2.9, hh], [9.6, -2.3, hh], [-3.6, -2.3, hh]] : [[-3.7, -2.9, hh], [-3.1, -2.9, hh], [-3.1, 8.6, hh], [-3.7, 8.6, hh]]; P(c, q4(top), '#ffffff', IK, 3.5); N(12, (i) => { const [x, y] = ax ? I(-3.2 + i * 1.1, -2.3, hh) : I(-3.1, -2.3 + i * 0.98, hh); E(c, x, y + 4, 34, 13, '#ffffff'); }); }; wall(false); wall(true);
  // jejak bata / laluan
  for (let i = 0; i < 9; i++) P(c, q4([[-2 + i * 1.3, 2.35, 0], [-0.95 + i * 1.3, 2.35, 0], [-0.95 + i * 1.3, 3.05, 0], [-2 + i * 1.3, 3.05, 0]]), ['#c9cfd2', '#d6dadb', '#bcc4c8'][i % 3], al(IK, 0.5), 2.4); };
const FG = (c) => grain(c, 0.4);
const DRAW = (c, t) => {
  const FRM = [[-1.9, -1.2], [2.0, -1.2], [5.9, -1.2], [-1.9, 3.7], [2.0, 3.7], [5.9, 3.7]];
  FRM.forEach(([x, y], n) => { const q = fr(t + 0.5 - n * 0.06), op = ss(0.1, 0.34, q) * (1 - ss(0.68, 0.88, q)), sn = 1 - ss(0.1, 0.27, q) + ss(0.9, 1, q) * 1, ww = 3.1, dd = 2.5, hb = 1.15, hf = 0.72; P(c, q4([[x + 0.2, y + dd, 0], [x + ww + 0.5, y + dd, 0], [x + ww + 0.5, y + 0.3, 0], [x + ww, y, 0], [x, y + dd, 0]]).map(([a, b]) => [a + 8, b + 14]), al('#7f93a4', 0.35));
    // dalam + sayur
    P(c, q4([[x, y, hb], [x + ww, y, hb], [x + ww, y + dd, hf], [x, y + dd, hf]]), '#6a4a38', IK, 3); P(c, q4([[x + 0.18, y + 0.18, hb - 0.1], [x + ww - 0.18, y + 0.18, hb - 0.1], [x + ww - 0.18, y + dd - 0.16, hf - 0.1], [x + 0.18, y + dd - 0.16, hf - 0.1]]), '#55392a'); N(3, (r) => N(4, (m) => { const [a, b] = I(x + 0.5 + m * 0.7, y + 0.55 + r * 0.7, lp(hb, hf, (0.55 + r * 0.7) / dd) - 0.08), kd = (r + n) % 3, sw = 0.05 * wave(t, 2, m * 0.13 + n * 0.1); N(7, (w) => { const k = w < 4 ? w * 2 : (w - 4) * 2 + 1, an = -PI - 0.1 + k * (PI + 0.2) / 6 + sw, l = [34, 42, 37][kd] * (k % 2 ? 0.8 : 1); at(c, a, b, an, 1, () => { if (kd === 1) { M(c, [[0, -3], [l * 0.3, -11], [l * 0.5, -8], [l * 0.7, -14], [l, 0], [l * 0.7, 14], [l * 0.5, 8], [l * 0.3, 11], [0, 3]], ['#4f7f6a', '#6a9a80'][w % 2], IK, 2); } else M(c, [[0, -3], [l * 0.5, -12], [l, 0], [l * 0.5, 12], [0, 3]], kd ? ['#a8546a', '#8a3f5a'][w % 2] : ['#8fbf5f', '#aed47a', '#77a94f'][w % 3], IK, 2); L(c, 3, 0, l * 0.85, 0, al('#fff', 0.6), 1.6); }); }); }));
    // badan bata hadapan & kanan
    const fb = [[x, y + dd, 0], [x + ww, y + dd, 0], [x + ww, y + dd, hf], [x, y + dd, hf]], rb = [[x + ww, y + dd, 0], [x + ww, y, 0], [x + ww, y, hb], [x + ww, y + dd, hf]]; P(c, q4(fb), '#cf8a6c', IK, 3.5); for (let j = 0; j < 3; j++) for (let i = 0; i < 7; i++) { const u = i * 0.46 + (j % 2) * 0.2 + 0.03; if (u > ww - 0.38) continue; P(c, q4([[x + u, y + dd, j * 0.235 + 0.03], [x + u + 0.41, y + dd, j * 0.235 + 0.03], [x + u + 0.41, y + dd, j * 0.235 + 0.21], [x + u, y + dd, j * 0.235 + 0.21]]), ['#dd9c7e', '#c87f62', '#d58e70'][(i + j * 2 + n) % 3], al(IK, 0.6), 1.7); } P(c, q4(rb), '#b06f55', IK, 3.5); hatch(c, q4(rb), al(IK, 0.45), 14, 1.0, n);
    // penutup kaca: engsel belakang
    const a0 = atan2(hb - hf, dd), an = op * 1.05 - a0, ey = y + cos(an) * dd * 1.04, ez = hb + sin(an) * dd * 1.04, g = (u, v, e = 0) => I(x - 0.08 + u * (ww + 0.16), lp(y, ey, v), lp(hb, ez, v) + 0.06 + e); L(c, ...I(x + ww * 0.5, y + dd * 0.55, hf + 0.2), ...lpP(I(x + ww * 0.5, y + dd * 0.55, hf + 0.2), g(0.5, 0.62), op > 0.05 ? 1 : 0), IK, 6); P(c, [g(0, 0), g(1, 0), g(1, 1), g(0, 1)], al('#cfe6ee', 0.42), IK, 4); hatch(c, [g(0, 0), g(1, 0), g(1, 1), g(0, 1)], al('#ffffff', 0.7), 40, -0.7, n); const br = (p, q2, w) => { L(c, ...p, ...q2, IK, w + 5); L(c, ...p, ...q2, '#f4efe2', w); }; [0, 1 / 3, 2 / 3, 1].forEach((u) => br(g(u, 0), g(u, 1), u % 1 ? 5 : 9)); [0, 0.5, 1].forEach((v) => br(g(0, v), g(1, v), v === 0.5 ? 5 : 9));
    // salji atas kaca menggelongsor
    const sl = 1 - sn; const off = ss(0.1, 0.27, q) * (q < 0.9 ? 1 : 0), re = ss(0.89, 0.99, q); if (q < 0.27 || q > 0.89) { const o = q > 0.89 ? re : 1, v0 = lp(0.03, 1.1, off), v1 = lp(0.97, 1.16, off); const e = N(9, (i) => g(0.03 + i * 0.1175, v1 + 0.035 * sin(i * 2.3 + n), 0.05)); ga(c, o, () => { M9(c, [g(0.02, v0, 0.16), g(0.5, v0 - 0.01, 0.2), g(0.98, v0, 0.16), ...e.reverse()], '#ffffff', al(IK, 0.6), 2.8); N(6, (i) => { const p = g(0.15 + i * 0.14, lp(v0, v1, 0.3 + (i % 3) * 0.2), 0.14); L(c, p[0], p[1], p[0] + 15, p[1] + 8, al('#a9bcc9', 0.8), 2.4); }); }); } if (q > 0.16 && q < 0.44) { N(18, (i) => { const k = (q - 0.16 - (i % 5) * 0.012) / 0.22; if (k < 0 || k > 1) return; const p = I(x + 0.2 + fr(i * 0.618) * ww, y + dd + 0.1 + k * 0.5, 0.75); C(c, p[0], p[1] + 75 * k * k - 20 * k, (11 - (i % 4) * 2) * (1 - k * 0.5), '#ffffff', al(IK, 0.5), 2); }); } const mo = ss(0.24, 0.34, q) * (1 - ss(0.7, 0.95, q)); if (mo > 0.02) N(8, (i) => { const p = I(x + 0.2 + i * 0.4, y + dd + 0.3 + (i % 2) * 0.12, 0); E(c, p[0], p[1], 26 * mo, 12 * mo, '#ffffff', al(IK, 0.4), 2); }); });
  // salji gugur
  N(110, (i) => { const v = 2 + (i % 2), k = fr(v * t + i * 0.7548), x = fr(i * 0.5698) * 2000 - 40 + 26 * sin(TAU * (2 * t + i * 0.37)); C(c, x, -20 + 1120 * k, 3.5 + (i % 4) * 1.6, '#ffffff', al('#8fa4b4', 0.55), 1.5); });
};
const lpP = (a, b, k) => [lp(a[0], b[0], k), lp(a[1], b[1], k)];
const M9 = (c, p, f, s, w) => P(c, p, f, s, w);
export const G0587ColdFrameLids = () => <Scene bg={BG} d={DRAW} fg={FG} />;
