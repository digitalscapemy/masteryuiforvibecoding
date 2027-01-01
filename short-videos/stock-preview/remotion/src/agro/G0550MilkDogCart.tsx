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
const IK = '#4a3426';
const BG = (c) => { c.fillStyle = LG(c, 0, 0, 0, 620, '#cfe0d6', '#f2ecd2', '#f7e2bc'); c.fillRect(0, 0, W, H); C(c, 1500, 190, 70, '#fbeec2'); };
const FG = (c) => { grain(c, 0.45); const g = RG(c, 960, 520, 1150, al('#f7ecd2', 0), al('#f7ecd2', 0), al('#e9d2a4', 0.55)); c.fillStyle = g; c.fillRect(0, 0, W, H); };
const DRAW = (c, t) => {
  const PW = 1920; const lay = (n, f) => { const o = fr(t * n) * PW; [-1, 0, 1].forEach((k) => at(c, k * PW + o * 1, 0, 0, 1, f)); }; // dunia bergerak ke kanan; anjing menghadap kiri
  // awan
  lay(1, () => N(3, (i) => at(c, 200 + i * 640, 120 + (i % 2) * 90, 0, 0.8 + i * 0.15, () => M(c, [[-120, 20], [-90, -14], [-40, -16], [0, -46], [56, -32], [84, -6], [136, 2], [120, 24]], '#fffaf0'))));
  // jauh: kincir, rumah bata, pokok
  lay(1, () => { M(c, N(25, (i) => [i * 80, 566 + 9 * sin(i * TAU / 24 * 3)]).concat([[1920, 720], [0, 720]]), '#b9cba0'); P(c, [[0, 590], [PW, 590], [PW, 720], [0, 720]], '#b9cba0'); [[420, 1], [1330, 0]].forEach(([x, m]) => { if (m) { P(c, [[x - 44, 580], [x - 30, 430], [x + 30, 430], [x + 44, 580]], '#e6d2b0', IK, 4); M(c, [[x - 36, 432], [x, 386], [x + 36, 432]], '#8a4a3a', IK, 4); N(4, (i) => at(c, x, 430, TAU * t + i * PI / 2, 1, () => { L(c, 0, 0, 0, -130, IK, 5); R(c, 2, -128, 26, 100, '#f7efdc', 2, IK, 3); L(c, 15, -128, 15, -28, IK, 2); N(4, (q) => L(c, 2, -108 + q * 22, 28, -108 + q * 22, IK, 2)); })); } else { P(c, [[x - 110, 585], [x - 110, 500], [x + 110, 500], [x + 110, 585]], '#c27a5a', IK, 4); P(c, [[x - 124, 504], [x - 86, 436], [x + 86, 436], [x + 124, 504]], '#8a4a3a', IK, 4); N(4, (i) => R(c, x - 88 + i * 50, 522, 26, 30, '#f7ecc9', 3, IK, 3)); R(c, x + 44, 408, 24, 40, '#c27a5a', 2, IK, 3); N(3, (i) => { const k = fr(t * 2 + i / 3); C(c, x + 56 + 40 * k, 396 - 76 * k, 9 + 17 * k, al('#fffaf0', 0.7 * (1 - k))); }); } }); N(10, (i) => E(c, 90 + i * 192, 572, 54, 26, ['#a3ba86', '#94ad7a'][i % 2])); });
  // terusan
  c.fillStyle = LG(c, 0, 650, 0, 800, '#a9cbc4', '#86aFa9', '#9fc4bb'); c.fillRect(0, 650, W, 150); N(26, (i) => { const x = fr(i * 0.618 + t * 2) * 2100 - 90, y = 664 + (i * 37) % 126; L(c, x, y, x + 60 + (i % 4) * 26, y, al('#f7fbf2', 0.5), 4); });
  // poplar + pantulan
  lay(2, () => N(8, (i) => { const x = 120 + i * 240, b = 7 * wave(t, 2, i / 8 * 2), h = 430 + (i % 3) * 34; ga(c, 0.3, () => M(c, [[x - 30, 660], [x - 40, 720], [x, 800], [x + 40, 720], [x + 30, 660]], '#5f7f5a')); R(c, x - 7, 560, 14, 96, '#7a5a3e', 3, IK, 3); M(c, [[x - 20, 622], [x - 44, 500], [x - 36 + b * 0.5, 620 - h * 0.7], [x + b, 640 - h], [x + 36 + b * 0.5, 620 - h * 0.66], [x + 46, 510], [x + 22, 624]], ['#7f9f68', '#6f9160', '#8fae72'][i % 3], IK, 4); N(12, (m) => { const u = m / 12; M(c, [[x - 24 + (m * 17) % 40 + b * u, 604 - u * (h - 90)], [x - 17 + (m * 17) % 40 + b * u, 590 - u * (h - 90)], [x - 10 + (m * 17) % 40 + b * u, 604 - u * (h - 90)]], null, al(IK, 0.4), 3, true); }); }));
  P(c, [[0, 640], [W, 640], [W, 662], [0, 662]], '#9fbd7c', IK, 3);
  // laluan
  P(c, [[-10, 790], [1930, 790], [1930, 1090], [-10, 1090]], '#a5c082'); L(c, 0, 790, W, 790, IK, 4); P(c, [[-10, 850], [1930, 850], [1930, 990], [-10, 990]], '#e6d0a4'); L(c, 0, 850, W, 850, al(IK, 0.5), 3); L(c, 0, 990, W, 990, al(IK, 0.5), 3);
  lay(4, () => { N(30, (i) => { const x = i * 64 + (i * 29) % 40, y = 868 + (i * 47) % 108; E(c, x, y, 12 + (i % 3) * 5, 5, '#cfb384', al(IK, 0.3), 2); }); N(26, (i) => { const x = i * 74 + (i * 23) % 40, y = i % 2 ? 838 : 1030 + (i * 13) % 30; N(3, (q) => L(c, x + q * 7, y, x + q * 11 - 5, y - 24, '#6f9160', 4)); if (i % 3 === 0) { N(5, (m) => at(c, x + 30, y - 16, m * TAU / 5, 1, () => E(c, 7, 0, 6, 4, i % 2 ? '#f2f0e0' : '#d9705a', IK, 1.5))); C(c, x + 30, y - 16, 4, '#e9b84a'); } }); });
  // kereta + anjing: kaki 8 kitar segelung
  const w = TAU * 8 * t, by = 4 * sin(2 * w), DX = 640, DY = 770 + by; E(c, 900, 952, 470, 20, al(IK, 0.22));
  // gandar
  L(c, DX + 30, DY + 6, 1020, 818, IK, 17); L(c, DX + 30, DY + 6, 1020, 818, '#a87a4e', 10);
  const leg = (x, y, p, f, near) => { const s = sin(w + p), cs = cos(w + p), ft = [x + 46 * s, 946 - max(0, cs) * 30], kn = [(x + ft[0]) / 2 + (f ? -9 : 15) + 7 * max(0, cs), (y + ft[1]) / 2 + 4]; const k = near ? '#c98d55' : '#9a6638'; M(c, [[x, y], kn, ft], null, IK, 36, true); M(c, [[x, y], kn, ft], null, k, 27, true); E(c, ft[0] - 9, ft[1], 20, 11, near ? '#fbf3e2' : '#d9cbb0', IK, 4); };
  leg(DX - 86, DY + 60, PI, 1, 0); leg(DX + 118, DY + 56, 0.5, 0, 0);
  M(c, [[DX + 150, DY - 20], [DX + 200, DY - 66], [DX + 226, DY - 128 + 15 * sin(2 * w)], [DX + 206, DY - 158 + 15 * sin(2 * w)], [DX + 190, DY - 120], [DX + 160, DY - 66]], '#c98d55', IK, 5);
  M(c, [[DX - 130, DY - 50], [DX - 60, DY - 72], [DX + 50, DY - 60], [DX + 140, DY - 58], [DX + 166, DY - 4], [DX + 140, DY + 66], [DX + 66, DY + 58], [DX - 20, DY + 80], [DX - 110, DY + 80], [DX - 146, DY + 20]], '#c98d55', IK, 6); M(c, [[DX - 142, DY + 10], [DX - 110, DY + 30], [DX - 40, DY + 66], [DX - 110, DY + 77], [DX - 140, DY + 44]], '#fbf3e2');
  leg(DX - 104, DY + 62, 0, 1, 1); leg(DX + 102, DY + 58, PI + 0.5, 0, 1);
  // kepala
  at(c, DX - 176, DY - 104 + 5 * sin(2 * w + 1), 0.05 * sin(2 * w), 1, () => { M(c, [[30, 12], [70, 60], [40, 100], [-4, 80], [-10, 40]], '#c98d55', IK, 5); M(c, [[-34, -52], [16, -58], [52, -26], [46, 24], [6, 42], [-40, 34], [-98, 26], [-116, 2], [-96, -14], [-54, -20]], '#c98d55', IK, 6); M(c, [[-50, -14], [-98, -10], [-112, 4], [-96, 22], [-44, 30], [-12, 32], [-26, 6]], '#fbf3e2'); E(c, -110, -6, 14, 11, IK); M(c, [[-88, 24], [-70, 27], [-44, 24]], null, IK, 4, true); M(c, [[-84, 26], [-88, 44 + 4 * sin(2 * w)], [-72, 50 + 4 * sin(2 * w)], [-64, 27]], '#e98a84', IK, 3); E(c, -38, -20, 7, 9, IK); C(c, -41, -23, 2.5, '#fff'); M(c, [[16, -52], [50, -56], [74, -8 + 7 * sin(2 * w + 2)], [56, 24 + 9 * sin(2 * w + 2)], [32, -4]], '#8a5630', IK, 5); });
  M(c, [[DX - 110, DY - 76], [DX - 84, DY - 20], [DX - 96, DY + 66]], null, IK, 30, true); M(c, [[DX - 110, DY - 76], [DX - 84, DY - 20], [DX - 96, DY + 66]], null, '#a8402f', 20, true); L(c, DX - 84, DY - 14, DX + 60, DY + 4, '#7a3a2a', 11); C(c, DX - 86, DY - 18, 9, '#e9b84a', IK, 3);
  // badan kereta dan tin
  N(3, (i) => { const x = 1030 + i * 112, y = 786 + 2.5 * sin(2 * w + i * 1.9), a = 0.014 * sin(2 * w + i * 2); at(c, x, y, a, 1, () => { M(c, [[-46, 0], [-50, -70], [-44, -108], [-22, -128], [-22, -152], [22, -152], [22, -128], [44, -108], [50, -70], [46, 0]], LG(c, -50, 0, 50, 0, '#b9822a', '#ffe08a', '#e0ab45', '#8a5a1f'), IK, 5); R(c, -30, -168, 60, 18, '#e9b84a', 7, IK, 4.5); L(c, -48, -74, 48, -74, al(IK, 0.6), 3.5); L(c, -49, -22, 49, -22, al(IK, 0.6), 3.5); M(c, [[-46, -96], [-66, -84], [-62, -56], [-50, -54]], null, IK, 6, true); }); });
  P(c, [[960, 782], [1330, 782], [1312, 846], [978, 846]], '#3f6f5f', IK, 6); P(c, [[980, 796], [1312, 796], [1308, 808], [982, 808]], '#e9c46a'); N(4, (i) => L(c, 1040 + i * 72, 812, 1038 + i * 70, 844, al(IK, 0.55), 3.5));
  const wh = (x, y, r) => { C(c, x, y, r, null, IK, 23); C(c, x, y, r, null, '#a8402f', 13); N(10, (i) => at(c, x, y, -TAU * 3 * t + i * TAU / 10, 1, () => { L(c, 10, 0, r - 7, 0, IK, 11); L(c, 10, 0, r - 7, 0, '#e9c48a', 5.5); })); C(c, x, y, 19, '#e9b84a', IK, 5); C(c, x, y, 6, IK); }; wh(1145, 858, 88);
};
export const G0550MilkDogCart = () => <Scene bg={BG} d={DRAW} fg={FG} />;
