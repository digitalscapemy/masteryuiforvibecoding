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
const IK = '#3b2c1e', PA = '#efe2c4', GR = '#8fa56a';
const ln = (c, n, f, k, w) => N(n, (i) => M(c, f(i), null, k, w, true));
const BG = (c) => { c.fillStyle = PA; c.fillRect(0, 0, W, H); const r = mulberry32(5); N(30, () => glow(c, r() * W, r() * H, 130 + r() * 240, ['#e0cb9a', '#f7efd9', '#d9c69a'][floor(r() * 3)], 0.35)); ln(c, 30, (i) => N(13, (m) => [m * 165 - 30, 24 + i * 11 + 4 * sin(m * 1.1 + i * 0.5)]), al(IK, 0.3), 1.4); N(5, (q) => { const x = [180, 620, 1130, 1500, 1800][q], y = [150, 90, 170, 80, 190][q]; M(c, [[x - 110, y + 26], [x - 84, y - 10], [x - 24, y - 20], [x + 20, y - 46], [x + 76, y - 14], [x + 116, y + 26]], PA, al(IK, 0.55), 2.5); ln(c, 5, (i) => [[x - 84 + i * 12, y + 20 - i * 7], [x + 10, y + 17 - i * 8], [x + 96 - i * 12, y + 20 - i * 7]], al(IK, 0.35), 1.5); });
  // tembok bata + pokok espalier
  R(c, -10, 380, W + 20, 250, '#cfa183'); for (let j = 0; j < 9; j++) for (let i = -1; i < 27; i++) { const x = i * 76 + (j % 2) * 38, y = 388 + j * 27; R(c, x, y, 71, 22, ['#c99474', '#d6ab8c', '#bf8a6c', '#cf9d7e'][(i * 3 + j * 5 + 20) % 4], 2, al(IK, 0.65), 1.8); if ((i + j) % 2) N(4, (m) => L(c, x + 6 + m * 16, y + 20, x + 14 + m * 16, y + 4, al(IK, 0.25), 1.3)); } R(c, -10, 364, W + 20, 20, '#dcc0a0', 0, IK, 3); [330, 960, 1590].forEach((x) => { M(c, [[x, 640], [x - 4, 500], [x, 405]], null, IK, 13, true); [430, 490, 550].forEach((y) => { M(c, [[x - 210, y - 4], [x - 90, y + 3], [x, y + 9], [x + 90, y + 3], [x + 210, y - 4]], null, IK, 7, true); N(22, (i) => { const lx = x - 205 + i * 19.5; leaf(c, lx, y, (i % 2 ? -1 : 1) * 1.1, 26, 8, i % 3 ? GR : '#a9bb84', IK); }); N(4, (i) => C(c, x - 150 + i * 100, y + 15, 9, '#c9765a', IK, 2)); }); }); R(c, -10, 626, W + 20, 460, '#b9a076'); ln(c, 40, (i) => N(14, (m) => [m * 152 - 30, 640 + i * 11.4 + 4 * sin(m * 1.7 + i * 1.3)]), al(IK, 0.33), 1.6); N(300, () => { const x = r() * W, y = 640 + r() * 430; L(c, x, y, x + 6 + r() * 12, y - 2 + r() * 4, al(IK, 0.55), 1.8); }); };
const FG = (c) => grain(c, 0.5);
const let2 = (c, x, y, s, b) => at(c, x, y, 0, s, () => { E(c, 0, 4, 128, 20, al(IK, 0.35)); N(13, (i) => { const k = i % 2 ? 12 - i : i, a = -PI + 0.12 + k * (PI - 0.24) / 12, l = 128 - abs(k - 6) * 1.5 + 9 * sin(k * 3), w = 34; at(c, 0, -6, a + 0.012 * b, 1, () => { M(c, [[0, -7], [l * 0.35, -w * 0.7], [l * 0.72, -w], [l * 0.95, -w * 0.5], [l, 4], [l * 0.9, w * 0.6], [l * 0.7, w], [l * 0.35, w * 0.7], [0, 7]], [GR, '#a9bd7f', '#7f9659', '#bccb92'][k % 4], IK, 2.6); M(c, [[6, 0], [l * 0.5, 3], [l * 0.92, 1]], null, IK, 2.4, true); N(5, (m) => [-1, 1].forEach((d) => M(c, [[l * (0.2 + m * 0.14), 2], [l * (0.32 + m * 0.14), d * w * 0.4], [l * (0.38 + m * 0.14), d * w * 0.72]], null, al(IK, 0.6), 1.5, true))); }); }); M(c, [[-40, -20], [-30, -70], [0, -92], [30, -70], [40, -20], [0, -4]], '#c9d6a0', IK, 2.6); N(5, (i) => M(c, [[-22 + i * 11, -12], [-15 + i * 8, -50], [-7 + i * 4, -84]], null, al(IK, 0.55), 1.7, true)); });
const DRAW = (c, t) => {
  const CL = [[330, 800, 0.78, 0], [770, 780, 0.74, 0.3], [1210, 800, 0.78, 0.55], [1630, 785, 0.74, 0.8], [540, 1000, 1.08, 0.15], [1390, 1000, 1.08, 0.65]];
  CL.forEach(([x, y, s, p], n) => { const lf = n === 4 ? win(fr(t + 0.15), 0.1, 0.3, 0.62, 0.84) : 0; E(c, x + 36 * s, y + 6, 206 * s, 30 * s, al(IK, 0.24)); let2(c, x, y, s * 1.02, wave(t, 2, p));
    at(c, x + lf * 120, y - lf * 250, lf * 0.3, s, () => { const bp = (q) => { q.moveTo(-178, 0); q.bezierCurveTo(-182, -150, -138, -272, -34, -290); q.lineTo(34, -290); q.bezierCurveTo(138, -272, 182, -150, 178, 0); q.ellipse(0, 0, 178, 30, 0, 0, PI); q.closePath(); }; c.beginPath(); bp(c); pt(c, LG(c, -178, 0, 178, 0, al('#dfe9d4', 0.72), al('#f7f4e0', 0.16), al('#f7f4e0', 0.1), al('#b9c9b0', 0.6))); clip(c, bp, () => { N(13, (i) => { const u = i / 12; M(c, [[120 + u * 56, 14], [124 + u * 54, -130], [72 + u * 56, -244], [22 + u * 20, -292]], null, al(IK, 0.42), 1.7, true); }); N(7, (i) => { const u = i / 6; M(c, [[-176 + u * 34, 14], [-174 + u * 34, -130], [-122 + u * 30, -240]], null, al(IK, 0.33), 1.6, true); });
      // embun + titis mengalir
      N(44, (i) => { const a = (fr(i * 0.618) - 0.5) * 2, h = fr(i * 0.377), yy = -20 - h * 236, xx = a * 158 * sqrt(1 - h * h * 0.66); E(c, xx, yy, 4.2, 5, al('#ffffff', 0.85), al(IK, 0.7), 1.4); }); N(8, (i) => { const k = fr(2 * t + i * 0.618 + p), a = (i - 3.5) / 3.9, yy = lp(-238, -4, k * k * 0.5 + k * 0.5), h = -yy / 290, xx = a * 168 * sqrt(max(0.05, 1 - h * h * 0.9)); M(c, [[a * 168 * sqrt(max(0.05, 1 - pow(min(1, h + 0.2), 2) * 0.9)), yy - 52], [xx, yy]], null, al('#ffffff', 0.55 * sin(PI * k)), 4, true); ga(c, min(1, sin(PI * k) * 3), () => E(c, xx, yy, 5.5, 9, '#ffffff', IK, 1.8)); }); const gx = lp(-250, 250, fr(t * 2 + p)); P(c, [[gx - 26, 30], [gx + 14, 30], [gx + 84, -300], [gx + 44, -300]], al('#fffdf0', 0.5)); });
      c.beginPath(); bp(c); pt(c, null, IK, 5); E(c, 0, 0, 178, 30, null, al(IK, 0.55), 2.5); M(c, [[-146, -60], [-140, -150], [-104, -226]], null, al('#fff', 0.9), 11, true); R(c, -17, -312, 34, 24, '#dfe6d0', 6, IK, 4); ball(c, 0, -328, 25, '#d3dec4', 0.6); C(c, 0, -328, 25, null, IK, 4); ln(c, 4, (i) => [[9 + i * 4, -312], [16 + i * 2, -328], [9 + i * 3, -344]], al(IK, 0.5), 1.6); }); });
  // burung robin kecil? tidak: rama-rama berukir
  N(2, (i) => { const a = TAU * (t + i * 0.5), x = 960 + cos(a) * 620 + 60 * sin(3 * a), y = 420 + sin(2 * a) * 90 + i * 30, f = abs(wave(t, 24, i * 0.2)); at(c, x, y, 0.3 * sin(a), 1, () => { [-1, 1].forEach((d) => at(c, 0, 0, 0, [d * (0.25 + 0.75 * f), 1], () => { M(c, [[0, 0], [14, -30], [46, -36], [44, -8], [10, 4]], '#d9b36a', IK, 2.6); M(c, [[0, 2], [28, 4], [34, 26], [12, 26]], '#c9765a', IK, 2.6); C(c, 32, -22, 5, PA, IK, 1.8); })); E(c, 0, 2, 3.5, 17, IK); }); });
};
export const G0586BellCloches = () => <Scene bg={BG} d={DRAW} fg={FG} />;
