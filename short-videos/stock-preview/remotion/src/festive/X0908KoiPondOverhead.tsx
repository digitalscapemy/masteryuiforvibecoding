// @ts-nocheck
import React, {useLayoutEffect, useRef} from 'react';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

const cl = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const mx = (a, b, k) => a + (b - a) * k;
const sm = (a, b, x) => { const k = cl((x - a) / (b - a)); return k * k * (3 - 2 * k); };
const fr = (x) => ((x % 1) + 1) % 1;
const hx = (s) => s[0] === 'r' ? s.match(/[\d.]+/g).slice(0, 3).map(Number) : [1, 3, 5].map((i) => parseInt(s.slice(i, i + 2), 16));
const mc = (a, b, k, o = 1) => { const p = hx(a), q = hx(b); return `rgba(${p.map((v, i) => Math.round(mx(v, q[i], cl(k)))).join()},${o})`; };
const rg = (c, x, y, r, ...s) => { const g = c.createRadialGradient(x, y, 0, x, y, r); s.forEach((v, i) => (Array.isArray(v) ? g.addColorStop(v[0], v[1]) : g.addColorStop(i / (s.length - 1), v))); return g; };
const fs = (c, f, s, w) => { if (f) { c.fillStyle = f; c.fill(); } if (s) { c.strokeStyle = s; c.lineWidth = w ?? 2; c.stroke(); } };
const ci = (c, x, y, r, f, s, w) => { c.beginPath(); c.arc(x, y, Math.max(0, r), 0, TAU); fs(c, f, s, w); };
const el = (c, x, y, a, b, rot, f, s, w) => { c.beginPath(); c.ellipse(x, y, Math.abs(a), Math.abs(b), rot, 0, TAU); fs(c, f, s, w); };
const cu = (c, p, f, s, w, closed) => { c.beginPath(); const n = p.length; if (closed) { c.moveTo((p[n - 1][0] + p[0][0]) / 2, (p[n - 1][1] + p[0][1]) / 2); for (let i = 0; i < n; i++) { const q = p[(i + 1) % n]; c.quadraticCurveTo(p[i][0], p[i][1], (p[i][0] + q[0]) / 2, (p[i][1] + q[1]) / 2); } } else { c.moveTo(p[0][0], p[0][1]); for (let i = 1; i < n - 1; i++) c.quadraticCurveTo(p[i][0], p[i][1], (p[i][0] + p[i + 1][0]) / 2, (p[i][1] + p[i + 1][1]) / 2); c.lineTo(p[n - 1][0], p[n - 1][1]); } fs(c, f, s, w); };
const pa = (c, d, f, s, w) => { const p = new Path2D(d); if (f) { c.fillStyle = f; c.fill(p); } if (s) { c.strokeStyle = s; c.lineWidth = w ?? 2; c.stroke(p); } };
const ln = (c, x0, y0, x1, y1, s, w) => { c.strokeStyle = s; c.lineWidth = w; c.beginPath(); c.moveTo(x0, y0); c.lineTo(x1, y1); c.stroke(); };
const op = (c, a, fn) => { if (a <= 0.003) return; c.save(); c.globalAlpha *= Math.min(1, a); fn(); c.restore(); };
const rn = (s, n, fn) => { const r = mulberry32(s); return Array.from({length: n}, (_, i) => fn(r, i)); };
const memo = {};
/** Lapisan pegun: dilukis sekali, diguna semula setiap frame. */
const st = (c, key, fn) => { if (!memo[key]) { const o = document.createElement('canvas'); o.width = W * 2; o.height = H * 2; const g = o.getContext('2d', {willReadFrequently: true}); g.scale(2, 2); g.lineJoin = 'round'; g.lineCap = 'round'; fn(g); memo[key] = o; } c.drawImage(memo[key], 0, 0, W, H); };
const hs = (x, y) => { const s = Math.sin(x * 127.1 + y * 311.7) * 43758.5453; return s - Math.floor(s); };
const vn = (x, y) => { const i = Math.floor(x), j = Math.floor(y), u = sm(0, 1, x - i), v = sm(0, 1, y - j); return mx(mx(hs(i, j), hs(i + 1, j), u), mx(hs(i, j + 1), hs(i + 1, j + 1), u), v); };
const fb = (x, y) => 0.53 * vn(x, y) + 0.27 * vn(x * 2.1 + 7, y * 2.1) + 0.2 * vn(x * 4.3, y * 4.3 + 9);
/** Medan warna resolusi rendah, dibesarkan licin. */
const fd = (c, w, h, fn, x = 0, y = 0, ww = W, hh = H, smooth = true) => { const k = `f${w}x${h}`; if (!memo[k]) { const o = document.createElement('canvas'); o.width = w; o.height = h; memo[k] = o; } const o = memo[k], g = o.getContext('2d', {willReadFrequently: true}), im = g.createImageData(w, h), d = im.data; for (let j = 0, i = 0; j < h; j++) for (let q = 0; q < w; q++, i += 4) { const v = fn(q / (w - 1), j / (h - 1)); d[i] = v[0]; d[i + 1] = v[1]; d[i + 2] = v[2]; d[i + 3] = v[3] === undefined ? 255 : v[3]; } g.putImageData(im, 0, 0); c.save(); c.imageSmoothingEnabled = smooth; c.imageSmoothingQuality = 'high'; c.drawImage(o, x, y, ww, hh); c.restore(); };
/** Badan ikan sepanjang laluan f(s)->[x,y]; prof(k) separuh lebar. Pulang {L, R, M, a} untuk hiasan. */
const body = (f, s0, len, wf, n = 26) => { const M = [], A = [], L = [], R = []; for (let i = 0; i <= n; i++) M.push(f(s0 - (len * i) / n)); for (let i = 0; i <= n; i++) { const p = M[Math.max(0, i - 1)], q = M[Math.min(n, i + 1)], a = Math.atan2(p[1] - q[1], p[0] - q[0]), w = wf(i / n); A.push(a); L.push([M[i][0] + Math.sin(a) * w, M[i][1] - Math.cos(a) * w]); R.push([M[i][0] - Math.sin(a) * w, M[i][1] + Math.cos(a) * w]); } return {M, A, L, R, o: [...L, ...[...R].reverse()]}; };

const KO = rn(11, 9, (r, i) => ({cx: 960 + (r() - 0.5) * 900, cy: 540 + (r() - 0.5) * 420, a: 330 + 300 * r(), b: 190 + 170 * r(), p: r(), d: i % 2 ? 1 : -1, s: 0.72 + 0.42 * r(), t: i % 5, q: r() * 9}));

const draw = (c, t) => {
fd(c, 256, 144, (u, v) => { const x = u * 9, y = v * 5.2, w = (a, b, k, p) => Math.sin(x * a + y * b + TAU * k * t + p), n = w(1.9, 0.7, 1, 0) + w(-1.1, 2, 1, 1) + w(0.6, -2.3, -1, 2) + w(2.7, 1.9, 2, 3) * 0.6, k = cl(1 - Math.abs(n) * 0.55) ** 3.2, d = 0.5 + 0.5 * fb(u * 6, v * 4), q = 0.9 - 0.35 * v; return [mx(14, 46, d * q) + 92 * k * 0.5, mx(86, 138, d * q) + 120 * k * 0.5, mx(98, 140, d * q) + 104 * k * 0.5]; });
op(c, 0.3, () => st(c, 'peb', (g) => { for (let i = 0; i < 420; i++) { const x = hs(i, 1) * W, y = hs(i, 2) * H; el(g, x, y, 16 + 34 * hs(i, 3), 12 + 22 * hs(i, 4), hs(i, 5) * 3, ['#0c4a52', '#5f9c94', '#134f58', '#86b3a4'][i % 4]); } }));
const PAL = [['#fdf6ec', ['#e8502c', '#e8502c']], ['#f08a24', []], ['#fdf6ec', ['#e8502c', '#22242c']], ['#f4c04a', []], ['#2b2f3a', ['#e9ded0', '#e8502c']]];
KO.map((k) => ({...k})).forEach((k, n) => { const f = (s) => { const a = k.d * TAU * (s + k.p); return [k.cx + Math.cos(a) * k.a + 60 * Math.cos(2 * a + k.q), k.cy + Math.sin(a) * k.b + 46 * Math.sin(3 * a + k.q)]; }, per = TAU * (k.a + k.b) / 2, L = (250 * k.s) / per, wg = (s) => { const p = f(s), q = f(s + 0.002), a = Math.atan2(q[1] - p[1], q[0] - p[0]), e = (t - s) / L, w = 15 * k.s * e * Math.sin(TAU * 8 * t * 1 - e * 5 + k.q); return [p[0] - Math.sin(a) * w, p[1] + Math.cos(a) * w]; }, b = body(wg, t, L, (e) => 34 * k.s * (Math.sin(Math.PI * (0.16 + 0.82 * e ** 0.85)) ** 0.8) * (1 - 0.42 * e) + 1, 26), [A, sp] = PAL[k.t], pt = (i, w) => [b.M[i][0] + Math.sin(b.A[i]) * w * k.s, b.M[i][1] - Math.cos(b.A[i]) * w * k.s];
  op(c, 0.3, () => { c.save(); c.translate(26, 42); cu(c, b.o, '#04262e', null, 0, true); c.restore(); }); const fin = (i, m, l, o) => { const [x, y] = pt(i, m * 24), a = b.A[i] + Math.PI - m * (0.9 + 0.25 * wave(t, 6, k.q + m * 0.1)); pa(c, `M${x} ${y} Q${x + Math.cos(a - m * 0.5) * l * 0.7} ${y + Math.sin(a - m * 0.5) * l * 0.7} ${x + Math.cos(a) * l} ${y + Math.sin(a) * l} Q${x + Math.cos(a + m * 0.5) * l * 0.5} ${y + Math.sin(a + m * 0.5) * l * 0.5} ${pt(i + 3, m * 22).join(' ')} Z`, mc(A, '#ffffff', 0.35, o)); }; fin(6, 1, 62 * k.s, 0.7); fin(6, -1, 62 * k.s, 0.7); fin(15, 1, 34 * k.s, 0.6); fin(15, -1, 34 * k.s, 0.6); const T = b.M[26], ta = b.A[25] + Math.PI + 0.4 * Math.sin(TAU * 8 * t - 6 + k.q); for (const m of [-1, 1]) { const a = ta + m * 0.36, l = 78 * k.s; pa(c, `M${b.M[24].join(' ')} Q${T[0] + Math.cos(a + m * 0.3) * l * 0.6} ${T[1] + Math.sin(a + m * 0.3) * l * 0.6} ${T[0] + Math.cos(a) * l} ${T[1] + Math.sin(a) * l} Q${T[0] + Math.cos(ta) * l * 0.4} ${T[1] + Math.sin(ta) * l * 0.4} ${b.M[24].join(' ')}`, mc(A, '#ffffff', 0.3, 0.75)); }
  cu(c, b.o, A, null, 0, true); c.save(); c.clip(); sp.forEach((f2, j) => { for (let e = 0; e < 3; e++) { const i = 3 + Math.floor((e + j * 0.5) * 6.4 + 2 * hs(n, e + j)), [x, y] = pt(Math.min(25, i), (hs(e, n + j) - 0.5) * 34); el(c, x, y, (22 + 12 * hs(n, e)) * k.s, (15 + 10 * hs(e, j)) * k.s, b.A[Math.min(25, i)] + hs(n, j), f2); } }); cu(c, b.L, null, 'rgba(255,255,255,.3)', 9 * k.s); cu(c, b.R, null, 'rgba(0,20,40,.3)', 16 * k.s); c.restore(); cu(c, [8, 11, 14, 17].map((i) => pt(i, 0)), null, mc(A, '#000000', 0.2, 0.5), 5 * k.s); for (const m of [-1, 1]) ci(c, ...pt(2, m * 15), 3.4 * k.s, '#15161c'); });
for (let i = 0; i < 9; i++) { const x = 120 + 1700 * hs(i, 21), y = 90 + 900 * hs(i, 22), q = fr(hs(i, 23) + t * (1 + (i % 2))); op(c, (1 - q) * 0.55, () => { ci(c, x, y, 190 * q, null, '#dff6f2', 4 * (1 - q) + 1); ci(c, x, y, 120 * q, null, '#dff6f2', 2.5); }); }
for (const [x, y, r, a] of [[130, 150, 118, 0.4], [270, 60, 84, 2], [60, 330, 78, 3.4], [1800, 950, 128, 1.1], [1660, 1030, 88, 4], [1870, 790, 74, 5.2]]) { const X = x + 7 * wave(t, 1, a), Y = y + 5 * wave(t, 1, a + 0.3), b = a + 0.04 * wave(t, 1, a); c.beginPath(); c.moveTo(X + 22, Y + 34); c.arc(X + 22, Y + 34, r, b + 0.16, b + TAU - 0.16); c.fillStyle = 'rgba(2,30,36,.35)'; c.fill(); c.beginPath(); c.moveTo(X, Y); c.arc(X, Y, r, b + 0.16, b + TAU - 0.16); c.closePath(); c.fillStyle = rg(c, X, Y, r, '#9ccf7a', '#5fa35a', '#3a7d4a'); c.fill(); for (let i = 1; i < 14; i++) ln(c, X, Y, X + Math.cos(b + i * 0.449) * r * 0.92, Y + Math.sin(b + i * 0.449) * r * 0.92, 'rgba(220,245,190,.35)', 2.4); }
};

/** Kawan koi bercorak berenang di bawah riak dan daun terapung. */
export const X0908KoiPondOverhead: React.FC = () => {
  const t = useT(), ref = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => {
    const c = ref.current!.getContext('2d', {willReadFrequently: true})!;
    c.setTransform(2, 0, 0, 2, 0, 0); c.globalAlpha = 1; c.lineCap = 'round'; c.lineJoin = 'round';
    draw(c, t);
  }, [t]);
  return <canvas ref={ref} width={W * 2} height={H * 2} style={{width: W, height: H, display: 'block'}} />;
};
