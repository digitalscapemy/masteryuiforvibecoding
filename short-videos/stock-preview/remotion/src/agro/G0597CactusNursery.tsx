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
const IK = '#5a3f4f', MT = '#8fd9b6', PK = '#f79ab8', SA = '#fbe6c4';
const BG = (c) => { c.fillStyle = LG(c, 0, 0, 0, 900, '#ffe3e8', '#fff3e0'); c.fillRect(0, 0, W, H); C(c, 1480, 380, 140, '#ffd98f'); M(c, [[-60, 700], [240, 560], [520, 640], [860, 520], [1240, 630], [1600, 540], [1980, 640], [1980, 900], [-60, 900]], '#f9cfae'); [[260, 600], [1180, 590], [1750, 575]].forEach(([x, y]) => { R(c, x - 14, y - 90, 28, 130, '#b9dcb4', 14); R(c, x - 42, y - 60, 16, 46, '#b9dcb4', 8); R(c, x - 42, y - 26, 38, 15, '#b9dcb4', 7); R(c, x + 26, y - 74, 16, 44, '#b9dcb4', 8); R(c, x + 4, y - 42, 38, 15, '#b9dcb4', 7); }); R(c, -20, 840, W + 40, 50, '#e9b98a', 10, IK, 7); R(c, -20, 888, W + 40, 200, '#f4cfa4'); N(13, (i) => R(c, i * 160 - 30, 896, 146, 190, i % 2 ? '#f7d8b2' : '#f0c798', 8, al(IK, 0.35), 4)); };
const FG = (c) => grain(c, 0.16);
const face = (c, x, y, s, bl) => at(c, x, y, 0, s, () => { [-22, 22].forEach((d) => { E(c, d, 0, 6.5, max(1, 8.5 * bl), IK); if (bl > 0.5) C(c, d - 2, -3, 2.5, '#fff'); E(c, d * 1.75, 11, 9, 5.5, al('#ff8fae', 0.8)); }); M(c, [[-8, 8], [0, 15], [8, 8]], null, IK, 4, true); });
const flo = (c, x, y, r, k, o, a = 0) => { if (o < 0.04) return; at(c, x, y, a, 1, () => { N(8, (i) => at(c, 0, 0, i * TAU / 8 + (1 - o), 1, () => M(c, [[0, 0], [r * 0.55 * o, -r * 0.27], [r * o, 0], [r * 0.55 * o, r * 0.27]], i % 2 ? k : sh(k, 0.25), IK, 3))); C(c, 0, 0, r * 0.28 * (0.5 + 0.5 * o), '#ffd34a', IK, 3); }); };
const DRAW = (c, t) => {
  // awning berjalur beralun
  const sw = (x) => 7 * wave(t, 2, x * 0.0006); N(25, (i) => { const x = i * 80 - 40; P(c, [[x, -10], [x + 80, -10], [x + 80, 112 + sw(x + 80)], [x, 112 + sw(x)]], i % 2 ? '#ffffff' : PK); c.beginPath(); c.arc(x + 40, 112 + (sw(x) + sw(x + 80)) / 2, 40, 0, PI); c.closePath(); pt(c, i % 2 ? '#fff4f4' : sh(PK, -0.06), IK, 5); L(c, x, -10, x, 112 + sw(x), al(IK, 0.4), 3); }); M(c, N(25, (i) => [i * 80 - 0, 112 + sw(i * 80)]), null, IK, 5, true);
  // pasu kaktus
  const CT = [[150, 1, 0], [420, 1.05, 1], [700, 1, 2], [975, 1.12, 3], [1255, 1, 4], [1530, 1.05, 5], [1790, 1, 0]]; CT.forEach(([x, s, k], n) => { const ph = n / 7, w = 0.055 * wave(t, 2, ph), sq = 1 + 0.025 * wave(t, 4, ph), o = ss(0.0, 0.18, fr(t - ph * 0.9 + 0.2)) * (1 - ss(0.72, 0.9, fr(t - ph * 0.9 + 0.2))), bl = 1 - win(fr(3 * t + ph), 0.46, 0.49, 0.51, 0.54), PC = ['#e88a6a', '#8fc9e9', '#f7c95f', '#c9a4e6', PK, '#9fdcb9'][k]; E(c, x + 10, 842, 100 * s, 12, al(IK, 0.18)); at(c, x, 730, w, [s / sq, s * sq], () => { const spk = (pts) => pts.forEach(([a, b]) => N(3, (q) => L(c, a, b, a + (q - 1) * 6, b - 9, IK, 2.6)));
      if (k === 0) { [-1, 1].forEach((d) => { const aw = 0.06 * wave(t, 2, ph + 0.2) * d; at(c, d * 50, -84, aw, 1, () => { M(c, [[0, 14], [d * 42, 12], [d * 48, -50]], null, IK, 47, true); M(c, [[0, 14], [d * 42, 12], [d * 48, -50]], null, MT, 35, true); }); }); R(c, -56, -230, 112, 250, MT, 56, IK, 7); [-26, 0, 26].forEach((d) => L(c, d, -196, d, -14, al('#4fae86', 0.6), 5)); spk([[-40, -176], [40, -160], [-42, -50], [42, -40]]); face(c, 0, -120, 1, bl); flo(c, 0, -232, 48, '#ff8fb0', o); flo(c, 98, -142, 27, '#ffd06a', o); }
      else if (k === 1) { E(c, 0, -74, 102, 98, '#a6e2a0', IK, 7); N(5, (i) => { const d = (i - 2) * 36; M(c, [[d * 0.35, -170], [d * 1.3, -80], [d * 0.9, 8]], null, al('#5fb56f', 0.65), 5, true); }); spk([[-62, -120], [62, -118], [-82, -60], [82, -56], [0, -146]]); face(c, 0, -72, 1.15, bl); N(3, (i) => flo(c, (i - 1) * 46, -164 + abs(i - 1) * 15, 31, ['#ffb24f', '#ff7f9f', '#ffb24f'][i], o, i)); }
      else if (k === 2) { const pad = (a, b, r1, r2, an) => E(c, a, b, r1, r2, '#7fcfa4', IK, 7, an); pad(-52, -196, 44, 58, -0.45); pad(56, -190, 46, 60, 0.5); pad(0, -76, 74, 92, 0); [[-66, -214], [-40, -178], [70, -206], [44, -170], [-44, -126], [44, -122], [-48, -32], [46, -30]].forEach(([a, b]) => spk([[a, b]])); face(c, 0, -84, 1, bl); flo(c, -76, -250, 33, '#ff6f8f', o); flo(c, 84, -246, 33, '#ff9f5f', o, 1); flo(c, 12, -168, 24, '#ffd34a', o); }
      else if (k === 3) { [[-58, -150, 44], [58, -176, 48], [0, -226, 54]].forEach(([a, b, r], i) => R(c, a - r * 0.72, b, r * 1.44, -b + 14, ['#8fd9a8', '#79cb9c', '#a9e6b9'][i], r * 0.7, IK, 7)); [[-58, -110], [58, -140], [-18, -190], [18, -180], [58, -70], [-60, -50]].forEach((p) => spk([p])); face(c, 0, -116, 1, bl); flo(c, 0, -230, 42, '#c07af0', o); flo(c, -58, -154, 28, '#ff8fb0', o); flo(c, 58, -180, 30, '#ff8fb0', o); }
      else if (k === 4) { N(11, (i) => { const a = -PI + 0.1 + i * (PI - 0.2) / 10; M(c, [[0, 0], [cos(a) * 62 - sin(a) * 19, sin(a) * 74 + cos(a) * 19], [cos(a) * 118, sin(a) * 138], [cos(a) * 62 + sin(a) * 19, sin(a) * 74 - cos(a) * 19]], i % 2 ? '#8fdcc0' : '#6fc7ab', IK, 5.5); }); E(c, 0, -26, 64, 52, '#a4ead0', IK, 6); face(c, 0, -32, 0.95, bl); L(c, 0, -80, 0, -80 - 120 * o, IK, 9 * o + 0.1); L(c, 0, -80, 0, -80 - 120 * o, '#6fc7ab', 4.5 * o + 0.1); flo(c, 0, -206 * o - 70 * (1 - o), 38, '#ff9f5f', o); }
      else { M(c, [[-62, 14], [-76, -80], [-56, -180], [0, -232], [56, -180], [76, -80], [62, 14]], '#f4f7ee', IK, 7); N(26, (i) => { const a = (i * 53) % 116 - 58, b = -16 - (i * 37) % 190; M(c, [[a, b], [a + 7, b - 12], [a + 18, b - 10]], null, '#c4d4b9', 4, true); }); face(c, 0, -104, 1.05, bl); N(4, (i) => flo(c, -46 + i * 31, -204 - (i % 3 ? 20 : 0), 25, '#ff6f9f', o, i)); }
    }); at(c, x, 842, 0, s, () => { P(c, [[-78, -112], [78, -112], [60, -4], [-60, -4]], PC, IK, 7); P(c, [[-66, -98], [-40, -98], [-32, -16], [-52, -16]], sh(PC, 0.3)); R(c, -90, -130, 180, 34, sh(PC, 0.12), 12, IK, 7); N(5, (i) => C(c, -48 + i * 24, -50, 6.5, '#ffffff')); }); });
  // kelopak & kilau
  N(18, (i) => { const k = fr(t + i * 0.618), x = fr(i * 0.377) * W + 40 * sin(TAU * (2 * t + i * 0.3)), y = 150 + 700 * k; ga(c, sin(PI * k), () => at(c, x, y, 2 * sin(TAU * (t + i * 0.2)) + i, 1, () => M(c, [[-12, 0], [0, -8], [13, 0], [0, 8]], i % 3 ? '#ffb5c9' : '#ffe19a', al(IK, 0.6), 2.5))); });
};
export const G0597CactusNursery = () => <Scene bg={BG} d={DRAW} fg={FG} />;
