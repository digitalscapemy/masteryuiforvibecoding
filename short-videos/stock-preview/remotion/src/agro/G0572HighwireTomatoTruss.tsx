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
const IN = '#2f4a36';
const BG = (c) => { c.fillStyle = '#fbfaf3'; c.fillRect(0, 0, W, H); const r = mulberry32(5); N(26, () => glow(c, r() * W, r() * H, 130 + r() * 240, ['#e6f0d9', '#f7ead9', '#e9f2ea'][floor(r() * 3)], 0.4)); };
const FG = (c) => { L(c, 0, 46, W, 46, IN, 7); L(c, 0, 46, W, 46, '#c9d2cc', 3); grain(c, 0.2); };
const off = (i) => 5 * sin(i * 2.3);
const DRAW = (c, t) => {
  // setiap pokok: corak menegak berulang setiap SP, turun satu SP segelung
  const SP = 400, V = [[250, 0.9, 0.0, -1], [690, 1, 0.5, 1], [1230, 1, 0.22, -1], [1670, 0.9, 0.72, 1]];
  V.forEach(([x, s, p, d0], v) => { const sh2 = fr(t + p) * SP, vx = (y) => x + 15 * sin(TAU * (y - sh2) / SP) + 5 * wave(t, 1, p + y * 0.0004); L(c, x + 26, 46, x + 22, H, '#8fa096', 3);
    const st = N(30, (i) => [vx(-30 + i * 40), -30 + i * 40]); M(c, st, null, IN, 19 * s, true); M(c, st, null, '#8fbf6a', 13 * s, true); M(c, st.map(([a, b]) => [a - 3, b]), null, '#c9e6a0', 3.5, true);
    for (let j = -1; j < 4; j++) { const y = j * SP + sh2 - 40; // klip
      R(c, vx(y + 170) - 15, y + 166, 44, 13, '#f7f9f4', 6, IN, 3);
      // daun (hanya bahagian atas; gugur bawah ikut pudar)
      N(2, (m) => { const ly = y + 60 + m * 200, d = (m ? 1 : -1) * d0, lx = vx(ly), fo = 1 - ss(560, 800, ly); if (fo < 0.02 || ly < -240) return; ga(c, fo, () => at(c, lx, ly, (d > 0 ? 0.26 : PI - 0.26) + 0.045 * wave(t, 2, m * 0.3 + p), [s, d > 0 ? s : -s], () => { M(c, [[0, 0], [90, -24], [200, 16]], null, IN, 7, true); M(c, [[0, 0], [90, -24], [200, 16]], null, '#8fbf6a', 4, true); N(3, (q) => { const px = 54 + q * 52, py = -18 + q * 9; [-1, 1].forEach((e) => at(c, px, py, e * 1.05 + 0.1, 1, () => { M(c, [[0, 0], [20, -17], [38, -12], [50, -20], [66, -9], [84, 0], [64, 9], [50, 18], [36, 11], [18, 15]], ['#a9d482', '#bfe09a', '#98c874'][q], IN, 2.6); M(c, [[4, 0], [40, 0], [78, 0]], null, IN, 1.8, true); N(3, (w) => { L(c, 18 + w * 17, 0, 28 + w * 17, -8, IN, 1.3); L(c, 18 + w * 17, 0, 28 + w * 17, 8, IN, 1.3); }); })); }); at(c, 200, 16, 0.2, 1, () => { M(c, [[0, 0], [24, -19], [48, -12], [66, -17], [98, 0], [64, 16], [44, 11], [22, 18]], '#bfe09a', IN, 2.6); L(c, 4, 0, 90, 0, IN, 1.8); }); })); });
      // tandan: lebih rendah = lebih masak, kawalan oleh y skrin
      const ty = y + 210, d = d0, tx = vx(ty); if (ty < -330 || ty > H + 20) continue; const rip = cl((ty + 120) / 900), ln = 330, tp = (u) => [tx + d * (78 * sin(min(1, u * 2.2) * PI / 2) + 16 * u) + 9 * u * wave(t, 2, p + 0.1), ty - 24 * sin(min(1, u * 3) * PI) * (u < 0.34 ? 1 : 0) + ln * u * u * 0.35 + ln * u * 0.65]; const tt = N(12, (q) => tp(q / 11)); M(c, tt, null, IN, 9, true); M(c, tt, null, '#8fbf6a', 5, true); const NF = 9; for (let q = NF - 1; q >= 0; q--) { const u = 0.24 + q * 0.088, [a, b] = tp(u), e = q % 2 ? 1 : -1, r = (27 - q * 1.15) * s, fx = a + e * r * 0.98, fy = b + 15, rp = cl(rip * 2.1 - q * 0.1 - 0.12), k = pal(['#c4dd8a', '#d9dc7a', '#f2b04a', '#ec6a38', '#d8342a'], rp); M(c, [[a, b], [a + e * r * 0.5, b - 9], [fx, fy - r + 3]], null, IN, 4.5, true); C(c, fx, fy, r, RG(c, fx - r * 0.35, fy - r * 0.4, r * 1.7, sh(k, 0.42), k, sh(k, -0.2)), IN, 3.2); M(c, [[fx - r * 0.52, fy - r * 0.1], [fx - r * 0.38, fy - r * 0.48], [fx - r * 0.06, fy - r * 0.62]], null, al('#fff', 0.9), 4, true); N(5, (w) => leaf(c, fx, fy - r + 3, PI / 2 + (w - 2) * 0.72, 17, 3.6, '#7fb05a', null)); N(3, (w) => { c.beginPath(); c.arc(fx, fy, r * (0.72 - w * 0.13), 0.35, 1.25); pt(c, null, al(IN, 0.3), 1.6); }); } } });
};
export const G0572HighwireTomatoTruss = () => <Scene bg={BG} d={DRAW} fg={FG} />;
