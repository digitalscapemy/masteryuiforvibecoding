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
const V0 = [], F0 = []; { const p = (1 + sqrt(5)) / 2, v = [[-1, p, 0], [1, p, 0], [-1, -p, 0], [1, -p, 0], [0, -1, p], [0, 1, p], [0, -1, -p], [0, 1, -p], [p, 0, -1], [p, 0, 1], [-p, 0, -1], [-p, 0, 1]].map((a) => { const l = hypot(...a); return a.map((q) => q / l); }), f = [[0, 11, 5], [0, 5, 1], [0, 1, 7], [0, 7, 10], [0, 10, 11], [1, 5, 9], [5, 11, 4], [11, 10, 2], [10, 7, 6], [7, 1, 8], [3, 9, 4], [3, 4, 2], [3, 2, 6], [3, 6, 8], [3, 8, 9], [4, 9, 5], [2, 4, 11], [6, 2, 10], [8, 6, 7], [9, 8, 1]], key = {}; const add = (a) => { const l = hypot(...a), q = a.map((z) => z / l), k = q.map((z) => z.toFixed(3)).join(); if (key[k] === undefined) { key[k] = V0.length; V0.push(q); } return key[k]; }; const tl = atan2(1, p); // putar supaya bucu di atas
  const rot = ([x, y, z]) => [x * cos(tl) + y * sin(tl), -x * sin(tl) + y * cos(tl), z]; f.forEach((g) => { const [a, b, d] = g.map((i) => rot(v[i])); const n = 3, pt3 = (i, j) => a.map((q, m) => q + (b[m] - q) * i / n + (d[m] - q) * j / n); for (let i = 0; i < n; i++) for (let j = 0; j < n - i; j++) { F0.push([add(pt3(i, j)), add(pt3(i + 1, j)), add(pt3(i, j + 1))]); if (i + j < n - 1) F0.push([add(pt3(i + 1, j)), add(pt3(i + 1, j + 1)), add(pt3(i, j + 1))]); } }); }
const BG = (c) => { c.fillStyle = LG(c, 0, 0, 0, 700, '#7fc4e8', '#bfe6ee', '#eef7dc'); c.fillRect(0, 0, W, H); const r = mulberry32(5); const ridge = (y, a, k, n) => { const p = N(n + 1, (i) => [i * W / n, y - a * (0.3 + r() * 0.7)]); for (let i = 0; i < n; i++) { const m = [(p[i][0] + p[i + 1][0]) / 2 + 20, y + 60]; P(c, [p[i], p[i + 1], m], sh(k, 0.1 * r()), sh(k, 0.03), 1); P(c, [p[i], m, [p[i][0] - W / n / 2, y + 60]], sh(k, -0.1 * r() - 0.03)); P(c, [p[i + 1], m, [p[i + 1][0] + W / n / 2, y + 60]], sh(k, -0.14 * r())); } }; ridge(640, 190, '#8fb8c4', 12); ridge(700, 120, '#7fae94', 15); for (let j = 0; j < 8; j++) for (let i = -1; i < 17; i++) { const x = i * 120 + (j % 2) * 60, y = 700 + j * 50, k = ['#8cc152', '#7db548', '#9bcc62', '#86bb4e'][floor(r() * 4)]; P(c, [[x, y], [x + 120, y], [x + 60, y + 51]], k, k, 1.5); P(c, [[x + 120, y], [x + 180, y + 51], [x + 60, y + 51]], sh(k, -0.06), sh(k, -0.06), 1.5); } };
const FG = (c) => { const r = mulberry32(2); [[150, 860, 1.5], [330, 940, 1.1], [1740, 850, 1.6], [1590, 960, 1.15], [1880, 980, 1.4]].forEach(([x, y, s], n) => at(c, x, y, 0, s, () => { E(c, 20, 4, 70, 14, al('#2f5a2a', 0.35)); P(c, [[-9, 0], [-6, -50], [7, -50], [10, 0]], '#8a5f3f'); N(3, (i) => { const yy = -40 - i * 50, w = 62 - i * 14, k = ['#3f9a5a', '#4fae66', '#63bf72'][i]; P(c, [[-w, yy], [0, yy - 84], [-4, yy + 14]], sh(k, 0.12)); P(c, [[w, yy], [0, yy - 84], [-4, yy + 14]], sh(k, -0.14)); }); })); };
const DRAW = (c, t) => {
  const X = 960, Y = 800, RR = 440, a = TAU * t / 5 * 1, rx = -0.16; // simetri 5 kali
  N(3, (i) => at(c, fr(i / 3 + 0.1) * 2000 + 70 * wave(t, 1, i * 0.3), 130 + i * 50, 0, 0.9, () => { P(c, [[-90, 10], [-50, -34], [6, -52], [60, -22], [96, 10], [30, 26], [-44, 26]], '#ffffff'); P(c, [[-90, 10], [-44, 26], [30, 26], [96, 10], [10, -2]], '#dcebf2'); }));
  E(c, X + 60, Y + 16, RR * 1.16, 80, al('#2f5a2a', 0.35)); const ca = cos(a), sa = sin(a), cx = cos(rx), sx = sin(rx), pj = ([x, y, z]) => { const X1 = x * ca + z * sa, Z1 = -x * sa + z * ca, Y1 = y * cx + Z1 * sx, Z2 = -y * sx + Z1 * cx, p = 5 / (5 - Z2); return [X + X1 * RR * p, Y - Y1 * RR * p, Z2]; };
  // lantai + katil tanaman
  P(c, N(40, (i) => { const q = i * TAU / 40; const [x, y] = pj([cos(q) * 1.02, 0, sin(q) * 1.02]); return [x, y]; }), '#a98a62'); P(c, N(40, (i) => { const q = i * TAU / 40; const [x, y] = pj([cos(q) * 0.94, 0.02, sin(q) * 0.94]); return [x, y]; }), '#c9ab80');
  const tri = F0.map((f) => f.map((i) => V0[i])).filter((f) => min(...f.map((v) => v[1])) > -0.06 && f.reduce((s, v) => s + v[1], 0) / 3 > 0.06).map((f, i) => { const m = [0, 1, 2].map((k) => (f[0][k] + f[1][k] + f[2][k]) / 3); return {f, m}; });
  const pan = (front) => tri.map(({f, m}) => ({f, m, z: pj(m)[2]})).filter((o) => (o.z > m0(o)) === front).sort((p, q) => p.z - q.z).forEach(({f, m}) => { const az = atan2(m[2], m[0]), band = m[1] > 0.5 && m[1] < 0.9, sect = abs(fr(az / TAU * 5) - 0.5) < 0.2, op = band && sect ? ss(0.2, 0.9, 0.5 + 0.5 * wave(t, 1, 0)) : 0; const hi = f.reduce((p, q) => (q[1] > p[1] ? q : p)); const g = f.map((v) => { if (!op) return v; const k = v === hi ? 0 : 1, l = hypot(...m); return v.map((q, i) => q + m[i] / l * 0.16 * op * k + (i === 1 ? 0.05 * op * k : 0)); }).map(pj); const q = f.map(pj); const nx = m[0] * ca + m[2] * sa, li = cl(0.5 + 0.42 * (m[1] * 0.8 - nx * 0.7)); if (op > 0.02) P(c, q, al('#12352f', front ? 0.25 : 0.1)); P(c, g, al(pal(['#2f8f8a', '#7fd0c8', '#e6fff6'], li), front ? 0.3 : 0.4)); P(c, g, null, front ? '#f7fffb' : '#9fd0c8', front ? 6 : 3.5); });
  const m0 = ({m}) => 0.0; pan(false);
  // tanaman dalam kubah
  const pl = []; N(5, (s) => { N(4, (i) => { const q = s * TAU / 5 + (i - 1.5) * 0.24, d = 0.66; pl.push([cos(q) * d, sin(q) * d, 0.17 + 0.1 * (i % 2), i % 2]); }); const q = (s + 0.5) * TAU / 5; pl.push([cos(q) * 0.42, sin(q) * 0.42, 0.52, 2]); }); pl.push([0, 0, 0.78, 3]); pl.map((p) => [...p, pj([p[0], 0, p[1]])]).sort((p, q) => p[4][2] - q[4][2]).forEach(([x, z, h, k, b]) => { const tp = pj([x, h, z]), hh = b[1] - tp[1]; E(c, b[0], b[1], hh * 0.3, hh * 0.08, al('#4a3a1a', 0.35)); const kol = ['#5fae4a', '#e2703a', '#3f9a5a', '#2f8a50'][k]; if (k < 2) { N(5, (i) => { const q = -PI + 0.3 + i * (PI - 0.6) / 4; P(c, [[b[0], b[1]], [b[0] + cos(q - 0.3) * hh * 0.5, b[1] + sin(q - 0.3) * hh * 0.7], [b[0] + cos(q) * hh * 0.8, b[1] + sin(q) * hh]], sh('#5fae4a', (i - 2) * -0.09)); }); if (k) N(3, (i) => C(c, b[0] + (i - 1) * hh * 0.3, b[1] - hh * (0.3 + (i % 2) * 0.24), hh * 0.12, kol)); } else { P(c, [[b[0] - 7, b[1]], [b[0] - 4, tp[1]], [b[0] + 4, tp[1]], [b[0] + 7, b[1]]], '#8a5f3f'); const w = hh * 0.42; N(3, (i) => { const yy = b[1] - hh * (0.34 + i * 0.22), ww = w * (1 - i * 0.22); P(c, [[b[0] - ww, yy], [b[0], yy - hh * 0.36], [b[0] - 3, yy + 9]], sh(kol, 0.14)); P(c, [[b[0] + ww, yy], [b[0], yy - hh * 0.36], [b[0] - 3, yy + 9]], sh(kol, -0.14)); }); } }); pan(true);
  P(c, N(40, (i) => { const q = i * TAU / 40; const [x, y] = pj([cos(q) * 1.02, 0, sin(q) * 1.02]); return [x, y]; }), null, al('#f7fffb', 0.0), 1);
};
export const G0551GeodesicGreenhouse = () => <Scene bg={BG} d={DRAW} fg={FG} />;
