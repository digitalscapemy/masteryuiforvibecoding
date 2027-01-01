// @ts-nocheck
import React, {useLayoutEffect, useRef} from 'react';
import {H, mulberry32, TAU, useT, W} from '../lib';

const cl = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const mx = (a, b, k) => a + (b - a) * k;
const sm = (a, b, x) => { const k = cl((x - a) / (b - a)); return k * k * (3 - 2 * k); };
const fr = (x) => ((x % 1) + 1) % 1;
const rg = (c, x, y, r, ...s) => { const g = c.createRadialGradient(x, y, 0, x, y, r); s.forEach((v, i) => (Array.isArray(v) ? g.addColorStop(v[0], v[1]) : g.addColorStop(i / (s.length - 1), v))); return g; };
const fs = (c, f, s, w) => { if (f) { c.fillStyle = f; c.fill(); } if (s) { c.strokeStyle = s; c.lineWidth = w ?? 2; c.stroke(); } };
const ci = (c, x, y, r, f, s, w) => { c.beginPath(); c.arc(x, y, Math.max(0, r), 0, TAU); fs(c, f, s, w); };
const cu = (c, p, f, s, w, closed) => { c.beginPath(); const n = p.length; if (closed) { c.moveTo((p[n - 1][0] + p[0][0]) / 2, (p[n - 1][1] + p[0][1]) / 2); for (let i = 0; i < n; i++) { const q = p[(i + 1) % n]; c.quadraticCurveTo(p[i][0], p[i][1], (p[i][0] + q[0]) / 2, (p[i][1] + q[1]) / 2); } } else { c.moveTo(p[0][0], p[0][1]); for (let i = 1; i < n - 1; i++) c.quadraticCurveTo(p[i][0], p[i][1], (p[i][0] + p[i + 1][0]) / 2, (p[i][1] + p[i + 1][1]) / 2); c.lineTo(p[n - 1][0], p[n - 1][1]); } fs(c, f, s, w); };
const tr = (c, x, y, rot, sx, sy, fn) => { c.save(); c.translate(x, y); if (rot) c.rotate(rot); c.scale(sx, sy); fn(); c.restore(); };
const op = (c, a, fn) => { if (a <= 0.003) return; c.save(); c.globalAlpha *= Math.min(1, a); fn(); c.restore(); };
const memo = {};
/** Lapisan pegun: dilukis sekali, diguna semula setiap frame. */
const st = (c, key, fn) => { if (!memo[key]) { const o = document.createElement('canvas'); o.width = W * 2; o.height = H * 2; const g = o.getContext('2d', {willReadFrequently: true}); g.scale(2, 2); g.lineJoin = 'round'; g.lineCap = 'round'; fn(g); memo[key] = o; } c.drawImage(memo[key], 0, 0, W, H); };
const spk = (c, n, seed, col, a = 0.06, r = 1.6) => { const q = mulberry32(seed); c.save(); c.fillStyle = col; for (let i = 0; i < n; i++) { c.globalAlpha = a * q(); const s = r * (0.4 + q()); c.fillRect(q() * W, q() * H, s, s); } c.restore(); };
const hs = (x, y) => { const s = Math.sin(x * 127.1 + y * 311.7) * 43758.5453; return s - Math.floor(s); };
const vn = (x, y) => { const i = Math.floor(x), j = Math.floor(y), u = sm(0, 1, x - i), v = sm(0, 1, y - j); return mx(mx(hs(i, j), hs(i + 1, j), u), mx(hs(i, j + 1), hs(i + 1, j + 1), u), v); };
const fb = (x, y) => 0.53 * vn(x, y) + 0.27 * vn(x * 2.1 + 7, y * 2.1) + 0.2 * vn(x * 4.3, y * 4.3 + 9);
const spi = (c, x, y, r, turns, dir, s, w, a0 = 0) => { c.beginPath(); const n = Math.ceil(turns * 22); for (let i = 0; i <= n; i++) { const k = i / n, a = a0 + dir * k * turns * TAU, q = r * (1 - k * 0.92); c.lineTo(x + Math.cos(a) * q, y + Math.sin(a) * q); } c.strokeStyle = s; c.lineWidth = w; c.stroke(); };

const PT0 = [[2050, 210], [1700, 300], [1300, 210], [900, 190], [560, 300], [420, 560], [590, 830], [960, 920], [1330, 850], [1650, 760], [2050, 900]], CR = (() => { const o = []; for (let i = 0; i < PT0.length - 1; i++) { const a = PT0[Math.max(0, i - 1)], b = PT0[i], d = PT0[i + 1], e = PT0[Math.min(PT0.length - 1, i + 2)]; for (let q = 0; q < 24; q++) { const u = q / 24; o.push([0, 1].map((m) => 0.5 * (2 * b[m] + (d[m] - a[m]) * u + (2 * a[m] - 5 * b[m] + 4 * d[m] - e[m]) * u * u + (3 * b[m] - a[m] - 3 * d[m] + e[m]) * u ** 3))); } } const L = [0]; for (let i = 1; i < o.length; i++) L.push(L[i - 1] + Math.hypot(o[i][0] - o[i - 1][0], o[i][1] - o[i - 1][1])); const T = L[L.length - 1]; return (s, off) => { const v = Math.max(0, Math.min(0.9999, s)) * T; let i = 1; while (i < L.length - 1 && L[i] < v) i++; const u = (v - L[i - 1]) / (L[i] - L[i - 1]), a = o[i - 1], b = o[i], n = Math.atan2(b[1] - a[1], b[0] - a[0]); return [mx(a[0], b[0], u) - Math.sin(n) * off, mx(a[1], b[1], u) + Math.cos(n) * off, n]; }; })();

const draw = (c, t) => {
st(c, 'bg', (g) => { const Pn = Array.from({length: 120}, (_, i) => CR(i / 119, 0)), D = (x, y) => { let m = 1e9; for (const p of Pn) { const d = (p[0] - x) ** 2 + (p[1] - y) ** 2; if (d < m) m = d; } return Math.sqrt(m); }, w = 480, h = 270, hg = new Float32Array(w * h); for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) { const x = (i / w) * W, y = (j / h) * H, d = D(x, y), n = fb(x * 0.006, y * 0.006) * 0.6 + 0.4 * fb(x * 0.02 + 5, y * 0.02), v = sm(66, 420, d + 110 * (n - 0.5)) * (0.55 + 0.55 * n); hg[j * w + i] = Math.floor(v * 11) / 11 * 0.8 + v * 0.2; } const o = document.createElement('canvas'); o.width = w; o.height = h; const q = o.getContext('2d'), im = q.createImageData(w, h); for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) { const k = j * w + i, v = hg[k], dx = (hg[k + (i < w - 1 ? 1 : 0)] - hg[k - (i ? 1 : 0)]) * 5, dy = (hg[k + (j < h - 1 ? w : 0)] - hg[k - (j ? w : 0)]) * 5, l = cl(0.62 - dx * 0.75 - dy * 0.75, 0.15, 1.25), gr = sm(0.45, 0.8, fb(i * 0.04, j * 0.04 + 3)) * 0.55, C0 = [mx(mx(206, 240, v), 120, gr), mx(mx(140, 202, v), 142, gr), mx(mx(76, 134, v), 74, gr)]; im.data[k * 4] = C0[0] * l; im.data[k * 4 + 1] = C0[1] * l; im.data[k * 4 + 2] = C0[2] * l; im.data[k * 4 + 3] = 255; } q.putImageData(im, 0, 0); g.imageSmoothingQuality = 'high'; g.drawImage(o, 0, 0, W, H); for (let i = 0; i < 1500; i++) { const x = hs(i, 1) * W, y = hs(i, 2) * H; if (D(x, y) < 130 || fb(x * 0.0078, y * 0.0079 + 3) < 0.5) continue; ci(g, x + 3, y + 4, 6, 'rgba(40,30,10,.3)'); ci(g, x, y, 4 + 4 * hs(i, 3), ['#6b8a4a', '#86a05c', '#4f7040'][i % 3]); } spk(g, 14000, 5, '#4a2c10', 0.15, 2.4); });
const ed = (o) => Array.from({length: 120}, (_, i) => CR(i / 119, o + 7 * Math.sin(i * 0.5) + 4 * Math.sin(i * 1.3)).slice(0, 2)); cu(c, ed(0), null, 'rgba(90,50,16,.45)', 166); cu(c, ed(0), null, '#f0d29a', 148); cu(c, ed(0), null, '#c98f3c', 134); cu(c, ed(0), null, '#b87a2c', 74);
for (let i = 0; i < 330; i++) { const sp = 1 + (i % 2), q = fr(hs(i, 11) + t * sp), o = (hs(i, 12) - 0.5) * 122, l = (0.012 + 0.03 * hs(i, 13)), p = []; for (let e = 0; e <= 5; e++) { const s = q + (e / 5) * l, v = CR(s, o + 7 * Math.sin(s * 60 + i)); p.push([v[0], v[1]]); } op(c, sm(0, 0.03, q) * (1 - sm(0.95, 1, q)) * 0.75, () => cu(c, p, null, ['#f6e0ac', '#e9bf72', '#96601f', '#fff6d8', '#d9a552'][i % 5], 2 + 5 * hs(i, 14))); } for (let i = 0; i < 16; i++) { const q = fr(hs(i, 21) + t), v = CR(q, (hs(i, 22) - 0.5) * 88); op(c, Math.sin(q * Math.PI) ** 0.5 * 0.7, () => spi(c, v[0], v[1], 17 + 10 * hs(i, 23), 1.6, i % 2 ? 1 : -1, '#fbe9c0', 3.4, TAU * (4 * t) * (i % 2 ? 1 : -1))); }
for (let i = 0; i < 4; i++) { const q = fr(i / 4 + t); tr(c, -500 + q * 2920, 180 + 760 * hs(i, 31), 0, 1, 0.55, () => ci(c, 0, 0, 330, rg(c, 0, 0, 330, 'rgba(40,20,10,.26)', 'rgba(40,20,10,0)'))); }
};

/** Sungai kuning keruh mengalir mengelilingi tanjung berbentuk ladam. */
export const X0944YellowRiverBend: React.FC = () => {
  const t = useT(), ref = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => {
    const c = ref.current!.getContext('2d', {willReadFrequently: true})!;
    c.setTransform(2, 0, 0, 2, 0, 0); c.globalAlpha = 1; c.lineCap = 'round'; c.lineJoin = 'round';
    draw(c, t);
  }, [t]);
  return <canvas ref={ref} width={W * 2} height={H * 2} style={{width: W, height: H, display: 'block'}} />;
};
