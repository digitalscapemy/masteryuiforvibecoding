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
const BG = (c) => { c.fillStyle = LG(c, 0, 0, W, H, '#0f7f83', '#0b6067', '#094b53'); c.fillRect(0, 0, W, H); glow(c, 800, 500, 800, '#3fc4bd', 0.22); };
const ln = (c, p, w = 6, k = '#ffffff') => M(c, p, null, k, w, true);
const DRAW = (c, t) => {
  L(c, 60, 930, 1860, 930, '#ffffff', 5); N(12, (i) => L(c, 90 + i * 150, 952, 180 + i * 150, 952, al('#fff', 0.3), 4));
  // kandang
  [1440, 250].forEach((x, i) => { L(c, x, 930, x, 260, al('#fff', 0.55), 5); }); L(c, 250, 330, 1440, 330, al('#fff', 0.28), 4); 
  const nod = 7 * wave(t, 1), tail = 40 * wave(t, 2);
  // lembu (kepala ke kiri): kontur tunggal
  const body = [[1180, 420], [1040, 396], [880, 404], [720, 388], [600, 352], [548, 330 + nod * 0.4]];
  c.save(); ln(c, [[1216, 470], [1180, 420], [1040, 398], [880, 406], [720, 388], [610, 350], [540, 300 + nod * 0.5]], 7);
  // kepala
  at(c, 470, 300 + nod, 0.02 * wave(t, 1), 1, () => { ln(c, [[70, 2], [40, -36], [0, -44], [-30, -26], [-62, 50], [-92, 110], [-104, 150], [-84, 178], [-48, 178], [-10, 150], [36, 116], [84, 110]], 7); ln(c, [[36, -38], [70, -66], [112, -62], [104, -30], [70, -16]], 7); ln(c, [[8, -44], [0, -82], [-16, -100]], 7); C(c, -22, 22, 8, '#fff'); c.beginPath(); c.arc(-22, 20, 17, PI * 1.1, PI * 1.9); pt(c, null, '#fff', 4); C(c, -84, 146, 5, '#fff'); const ch = 5 * abs(sin(TAU * 4 * t)); ln(c, [[-92, 168], [-72, 180 + ch], [-44, 172]], 5); R(c, 62, -28, 34, 24, al('#fff', 0.16), 5, '#fff', 4); });
  ln(c, [[552, 412 + nod * 0.4], [566, 520], [590, 590], [630, 640], [700, 668], [820, 676], [960, 668], [1030, 640]], 7);
  // kaki
  ln(c, [[606, 610], [600, 740], [606, 800], [596, 922], [650, 922], [652, 800], [662, 660]], 7); ln(c, [[700, 668], [704, 780], [700, 922], [744, 922], [748, 790], [756, 674]], 5, al('#fff', 0.5)); ln(c, [[1216, 470], [1226, 600], [1196, 700], [1222, 790], [1206, 922], [1152, 922], [1160, 800], [1118, 720], [1096, 640]], 7); ln(c, [[1100, 660], [1090, 760], [1096, 922], [1052, 922], [1048, 770], [1060, 650]], 5, al('#fff', 0.5)); [[596, 650], [1152, 1206]].forEach(([a, b]) => L(c, a, 900, b, 900, '#fff', 4));
  // ambing
  ln(c, [[930, 668], [936, 716], [974, 740], [1020, 736], [1056, 706], [1068, 660]], 7); const TT = [[952, 730], [984, 740], [1016, 738], [1046, 718]]; TT.forEach(([x, y]) => ln(c, [[x - 7, y - 4], [x - 5, y + 22], [x + 5, y + 22], [x + 7, y - 4]], 5));
  ln(c, [[1216, 440], [1262, 470], [1276, 560], [1270 + tail * 0.5, 650], [1262 + tail, 730]], 6); N(4, (i) => ln(c, [[1262 + tail, 730], [1250 + tail * 1.2 + i * 9, 766], [1244 + tail * 1.4 + i * 14, 800]], 4));
  [[820, 470, 92, 58], [1060, 480, 74, 50], [690, 540, 50, 34]].forEach(([x, y, a, b], q) => M(c, N(9, (i) => { const e = (i / 9) * TAU, k = 1 + 0.22 * sin(i * 2.7 + q); return [x + cos(e) * a * k, y + sin(e) * b * k]; }), al('#fff', 0.13), '#fff', 4)); c.restore();
  // lengan robot dari kanan
  const on = win(t, 0.16, 0.34, 0.78, 0.92), jig = (1 - on) * 14 * wave(t, 3), EX = lp(1180, 998, on) + jig, EY = lp(868, 800, on), B = [1640, 900], L1 = 300, L2 = 330, sh0 = [1640, 560]; const dx = EX + 130 - sh0[0], dy = EY + 30 - sh0[1], D = min(hypot(dx, dy), L1 + L2 - 4), a = atan2(dy, dx), q = Math.acos(cl((L1 * L1 + D * D - L2 * L2) / (2 * L1 * D), -1, 1)), el = [sh0[0] + cos(a - q * -1) * L1, sh0[1] + sin(a - q * -1) * L1]; const wr = [EX + 130, EY + 30];
  R(c, 1560, 870, 190, 60, al('#fff', 0.1), 10, '#fff', 6); P(c, [[1600, 870], [1612, 590], [1672, 590], [1690, 870]], al('#fff', 0.1), '#fff', 6); [[sh0, el, 30], [el, wr, 24]].forEach(([p, r, w]) => { const an = atan2(r[1] - p[1], r[0] - p[0]); at(c, p[0], p[1], an, 1, () => { const l = hypot(r[0] - p[0], r[1] - p[1]); R(c, -w, -w, l + w * 2, w * 2, '#0b666c', w, '#fff', 6); L(c, w + 12, 0, l - w - 12, 0, al('#fff', 0.5), 4); }); }); [sh0, el, wr].forEach(([x, y], i) => { C(c, x, y, 20 - i * 3, '#0b666c', '#fff', 6); C(c, x, y, 6, '#ffd56a'); });
  R(c, EX - 62, EY + 12, 200, 30, '#0b666c', 12, '#fff', 6); [-46, -14, 18, 48].forEach((d, i) => { const up = ss(0.02 + i * 0.16, 0.4 + i * 0.16, ss(0.3, 0.46, t) * (1 - ss(0.68, 0.78, t))) * 1, y = EY - 44 - 22 * up * on; R(c, EX + d - 11, y, 22, EY + 14 - y, '#0b666c', 7, '#fff', 5); R(c, EX + d - 11, y, 22, 12, '#ffd56a', 5); if (up > 0.5) { const k = fr(4 * t + i * 0.25); C(c, EX + d, lp(y + 20, EY + 10, k), 5, al('#fff', 1 - abs(k - 0.5))); } }); M(c, [[EX + 120, EY + 40], [EX + 220, EY + 92], [1500, 900], [1570, 900]], null, '#fff', 5, true); N(6, (i) => { const k = fr(t * 2 + i / 6), act = win(t, 0.44, 0.5, 0.7, 0.78); const x = lp(EX + 120, 1560, k); C(c, x, lp(EY + 40, 900, pow(k, 0.55)) + 6, 6, al('#ffd56a', act)); });
  // imbasan
  const sc = win(t, 0.05, 0.12, 0.3, 0.36); if (sc > 0) { const w = 60 * sin(TAU * 6 * t); P(c, [[EX + 90, EY + 10], [940 + w, 716], [1064 + w * 0.3, 716]], al('#ffd56a', 0.18 * sc)); L(c, EX + 90, EY + 10, 1000 + w, 726, al('#ffd56a', sc), 4); C(c, EX + 90, EY + 8, 10, '#ffd56a'); }
  N(3, (i) => { const k = 0.3 + 0.7 * pow(0.5 + 0.5 * sin(TAU * (2 * t - i * 0.2)), 3); C(c, 1624 + i * 22, 640, 6, al('#ffd56a', k)); });
};
export const G0457MilkingRobotArm = () => <Scene bg={BG} d={DRAW} />;
