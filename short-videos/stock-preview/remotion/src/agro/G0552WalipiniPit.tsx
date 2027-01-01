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
const SKY = [['#14264f', '#2f4f86'], ['#3a3f86', '#e08a8a'], ['#7f9fd0', '#fbd0a0'], ['#4fa8dc', '#d9f0f4'], ['#4fa8dc', '#e6f3ee'], ['#7f8fd0', '#fbc090'], ['#3a3f86', '#d97f86'], ['#14264f', '#2f4f86']];
const DRAW = (c, t0) => {
  const t = fr(t0 + 0.42), day = ss(0.1, 0.24, t) * (1 - ss(0.76, 0.9, t)), u = cl((t - 0.1) / 0.8), sx = lp(1900, 160, u), sy = 640 - 420 * sin(PI * u); // matahari rendah bergerak kanan -> kiri
  const sk = (i) => pal(SKY.map((s) => s[i]), t); c.fillStyle = LG(c, 0, 0, 0, 640, sk(0), sk(1)); c.fillRect(0, 0, W, H); N(50, (i) => C(c, fr(i * 0.618) * W, fr(i * 0.377) * 420, 1.6 + (i % 3) * 0.8, al('#fff', (1 - day) * (0.5 + 0.4 * wave(t0, 3, i * 0.2)))));
  glow(c, sx, sy, 330, '#ffe08a', 0.75 * day); C(c, sx, sy, 62, mix('#ff9a4a', '#ffdf6a', day));
  // gunung bersalji
  [[200, 300, 330], [560, 250, 380], [1660, 280, 360], [1330, 350, 270]].forEach(([x, y, w], i) => { const k = mix('#2f4560', ['#7f93a8', '#8fa2b4'][i % 2], day); P(c, [[x - w, 660], [x, y], [x + w, 660]], k); P(c, [[x, y], [x + w, 660], [x + w * 0.1, 660]], sh(k, -0.12)); P(c, [[x - w * 0.27, y + (660 - y) * 0.27], [x, y], [x + w * 0.27, y + (660 - y) * 0.27], [x + w * 0.1, y + (660 - y) * 0.2], [x, y + (660 - y) * 0.33], [x - w * 0.12, y + (660 - y) * 0.2]], mix('#8fa4bf', '#ffffff', day)); });
  // tanah berlapis
  const br = lp(0.55, 1, day), K = (k) => mix('#241a1a', k, br); const lay = [[620, '#b98a4f'], [700, '#9a6a3c'], [800, '#7f5232'], [900, '#66402a'], [1000, '#523322']]; lay.forEach(([y, k], i) => { M(c, [...N(13, (m) => [m * 170 - 60, y + 9 * sin(m * 1.3 + i * 2)]), [2000, 1120], [-80, 1120]], K(k)); N(40, (m) => E(c, fr(m * 0.618 + i * 0.3) * W, y + 24 + fr(m * 0.377) * 66, 4 + (m % 4) * 3, 3 + (m % 3) * 2, al(K(sh(k, m % 2 ? 0.25 : -0.25)), 0.8))); });
  // lubang: dinding
  const G = [[560, 1000], [560, 560], [1400, 700], [1400, 1000]]; P(c, G, K('#e6cfa4')); clip(c, (q) => { G.forEach((p, i) => (i ? q.lineTo(...p) : q.moveTo(...p))); }, () => {
    c.fillStyle = LG(c, 0, 560, 0, 1000, al('#fff4cf', 0.5 * day), al('#fff4cf', 0)); c.fillRect(560, 540, 860, 480);
    // sinar masuk selari arah matahari
    const ax = 980, ay = 630, dx = ax - sx, dy = ay - sy, l = hypot(dx, dy) || 1; N(9, (i) => { const g0 = 600 + i * 92, gy = 560 + (g0 - 560) / 840 * 140, L2 = 620, w = 30; if (day > 0.02) P(c, [[g0 - w, gy], [g0 + w, gy + 8], [g0 + w + dx / l * L2, gy + dy / l * L2], [g0 - w + dx / l * L2, gy + dy / l * L2]], al('#ffe27a', 0.34 * day)); });
  });
  // dinding batu + adobe
  const wall = (x, y0, w) => { for (let y = 1000 - 34, j = 0; y > y0 - 20; y -= 36, j++) N(2, (i) => R(c, x + i * w / 2 - (j % 2) * 8 + 3, y, w / 2 - 5 + (j % 2) * 4, 32, K(['#c98f5a', '#b57a48', '#d9a06a'][(i + j) % 3]), 6)); }; wall(500, 548, 62); wall(1398, 690, 62);
  // simpanan haba: dinding menyala malam
  const heat = cl(0.25 + 0.75 * (1 - day)); N(14, (i) => { const k = fr(2 * t0 + i / 14), y = 1000 - 30 - (i % 7) * 52, left = i < 7; if (left ? y < 580 : y < 720) return; const x = left ? 570 + 130 * k : 1390 - 130 * k; M(c, N(5, (m) => [x + (left ? 1 : -1) * m * 9, y + 8 * sin(m * 1.6 + TAU * 2 * t0)]), null, al('#ff7a3a', heat * 0.8 * sin(PI * k)), 5, true); });
  // katil + sayur
  P(c, [[560, 940], [930, 940], [930, 1000], [560, 1000]], K('#5f3d26')); P(c, [[1030, 940], [1400, 940], [1400, 1000], [1030, 1000]], K('#5f3d26')); R(c, 930, 984, 100, 18, K('#b9a07a')); N(10, (i) => { const x = 596 + i * 36 + (i > 4 ? 100 + 158 : 0) + (i % 5) * 36, kd = i % 3, h = [70, 118, 90][kd] * (i > 6 ? 0.85 : 1), sw = 0.05 * wave(t0, 2, i * 0.17); at(c, x, 942, sw, 1, () => { if (kd === 1) { L(c, 0, 0, 0, -h, K('#4f8a3a'), 6); N(6, (m) => leaf(c, 0, -18 - m * 17, m % 2 ? -0.5 : PI + 0.5, 42, 12, K('#5fa845'), null)); N(4, (m) => C(c, (m % 2 ? 1 : -1) * 15, -30 - m * 20, 10, K(m % 3 ? '#e0452f' : '#f2a03a'))); } else N(7, (m) => leaf(c, 0, 0, -PI + 0.3 + m * 0.42, h * (0.7 + 0.3 * sin(m)), 16, K(kd ? '#7cbf4a' : '#4a9a56'), K('#cfe89a'))); }); });
  // wap naik & titis pada kaca
  N(16, (i) => { const k = fr(2 * t0 + i * 0.618), x = 620 + fr(i * 0.377) * 720, yt = 560 + (x - 560) / 840 * 140 + 20, y = lp(930, yt, k); C(c, x + 12 * sin(k * 8 + i), y, 5 + 7 * k, al('#ffffff', 0.5 * sin(PI * k))); });
  // kaca condong
  P(c, [[520, 540], [1440, 694], [1440, 712], [520, 560]], al('#dff6fb', 0.75), K('#8a5a34'), 6); N(8, (i) => { const x = 560 + i * 120, y = 547 + (x - 560) / 840 * 140; L(c, x, y - 6, x - 2, y + 20, K('#8a5a34'), 9); }); const gl = fr(t0 * 2); { const x = 540 + 860 * gl, y = 548 + (x - 560) / 840 * 140; L(c, x, y + 5, x + 60, y + 15, al('#fff', 0.9 * sin(PI * gl) * day), 7); }
  // tebing tanah pelindung + tangga
  M(c, [[120, 628], [300, 586], [500, 540], [512, 640], [300, 660]], K('#b98a4f')); N(14, (i) => { const x = 160 + i * 24; L(c, x, 622 - i * 5, x + 4 + 3 * wave(t0, 2, i * 0.1), 600 - i * 5, K('#c9b25a'), 4); }); N(7, (i) => R(c, 1462 + i * 46, 950 - i * 50, 46, 66, K('#a98a62'), 2)); 
  // anak panah haba bumi (tanpa teks)
  N(6, (i) => { const k = fr(2 * t0 + i / 6), x = 640 + i * 135, y = 1066 - 50 * k; ga(c, sin(PI * k), () => { P(c, [[x - 13, y], [x, y - 17], [x + 13, y]], '#ffb04a'); R(c, x - 5, y, 10, 15, '#ffb04a', 2); }); });
};
export const G0552WalipiniPit = () => <Scene d={DRAW} />;
