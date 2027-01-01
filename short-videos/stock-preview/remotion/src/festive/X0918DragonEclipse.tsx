// @ts-nocheck
import React, {useLayoutEffect, useRef} from 'react';
import {H, pulse, TAU, useT, W, wave} from '../lib';

const cl = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const sm = (a, b, x) => { const k = cl((x - a) / (b - a)); return k * k * (3 - 2 * k); };
const fr = (x) => ((x % 1) + 1) % 1;
const lg = (c, x0, y0, x1, y1, ...s) => { const g = c.createLinearGradient(x0, y0, x1, y1); s.forEach((v, i) => (Array.isArray(v) ? g.addColorStop(v[0], v[1]) : g.addColorStop(i / (s.length - 1), v))); return g; };
const rg = (c, x, y, r, ...s) => { const g = c.createRadialGradient(x, y, 0, x, y, r); s.forEach((v, i) => (Array.isArray(v) ? g.addColorStop(v[0], v[1]) : g.addColorStop(i / (s.length - 1), v))); return g; };
const fs = (c, f, s, w) => { if (f) { c.fillStyle = f; c.fill(); } if (s) { c.strokeStyle = s; c.lineWidth = w ?? 2; c.stroke(); } };
const ci = (c, x, y, r, f, s, w) => { c.beginPath(); c.arc(x, y, Math.max(0, r), 0, TAU); fs(c, f, s, w); };
const pl = (c, p, f, s, w, open) => { c.beginPath(); p.forEach((q, i) => (i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1]))); if (!open) c.closePath(); fs(c, f, s, w); };
const cu = (c, p, f, s, w, closed) => { c.beginPath(); const n = p.length; if (closed) { c.moveTo((p[n - 1][0] + p[0][0]) / 2, (p[n - 1][1] + p[0][1]) / 2); for (let i = 0; i < n; i++) { const q = p[(i + 1) % n]; c.quadraticCurveTo(p[i][0], p[i][1], (p[i][0] + q[0]) / 2, (p[i][1] + q[1]) / 2); } } else { c.moveTo(p[0][0], p[0][1]); for (let i = 1; i < n - 1; i++) c.quadraticCurveTo(p[i][0], p[i][1], (p[i][0] + p[i + 1][0]) / 2, (p[i][1] + p[i + 1][1]) / 2); c.lineTo(p[n - 1][0], p[n - 1][1]); } fs(c, f, s, w); };
const pa = (c, d, f, s, w) => { const p = new Path2D(d); if (f) { c.fillStyle = f; c.fill(p); } if (s) { c.strokeStyle = s; c.lineWidth = w ?? 2; c.stroke(p); } };
const re = (c, x, y, w, h, f) => { c.fillStyle = f; c.fillRect(x, y, w, h); };
const ln = (c, x0, y0, x1, y1, s, w) => { c.strokeStyle = s; c.lineWidth = w; c.beginPath(); c.moveTo(x0, y0); c.lineTo(x1, y1); c.stroke(); };
const tr = (c, x, y, rot, sx, sy, fn) => { c.save(); c.translate(x, y); if (rot) c.rotate(rot); c.scale(sx, sy); fn(); c.restore(); };
const op = (c, a, fn) => { if (a <= 0.003) return; c.save(); c.globalAlpha *= Math.min(1, a); fn(); c.restore(); };
const cp = (c, shape, fn) => { c.save(); c.beginPath(); shape(); c.clip(); fn(); c.restore(); };
const memo = {};
/** Lapisan pegun: dilukis sekali, diguna semula setiap frame. */
const st = (c, key, fn) => { if (!memo[key]) { const o = document.createElement('canvas'); o.width = W * 2; o.height = H * 2; const g = o.getContext('2d', {willReadFrequently: true}); g.scale(2, 2); g.lineJoin = 'round'; g.lineCap = 'round'; fn(g); memo[key] = o; } c.drawImage(memo[key], 0, 0, W, H); };
const hs = (x, y) => { const s = Math.sin(x * 127.1 + y * 311.7) * 43758.5453; return s - Math.floor(s); };
const spi = (c, x, y, r, turns, dir, s, w, a0 = 0) => { c.beginPath(); const n = Math.ceil(turns * 22); for (let i = 0; i <= n; i++) { const k = i / n, a = a0 + dir * k * turns * TAU, q = r * (1 - k * 0.92); c.lineTo(x + Math.cos(a) * q, y + Math.sin(a) * q); } c.strokeStyle = s; c.lineWidth = w; c.stroke(); };
/** Awan keberuntungan: tiga cuping berlingkar atas ekor mendatar. */
const ruyi = (c, x, y, s, f, line, w = 3, flip = 1) => tr(c, x, y, 0, s * flip, s, () => { c.beginPath(); c.arc(-62, -12, 34, 0, TAU); c.arc(0, -36, 48, 0, TAU); c.arc(66, -14, 38, 0, TAU); c.roundRect(-150, 0, 330, 24, 12); fs(c, f); if (line) { c.lineCap = 'round'; spi(c, -62, -12, 24, 1.5, 1, line, w / s, 2.6); spi(c, 0, -36, 36, 1.8, -1, line, w / s, 0.9); spi(c, 66, -14, 27, 1.6, -1, line, w / s, 0.6); } });
/** Badan ikan sepanjang laluan f(s)->[x,y]; prof(k) separuh lebar. Pulang {L, R, M, a} untuk hiasan. */
const body = (f, s0, len, wf, n = 26) => { const M = [], A = [], L = [], R = []; for (let i = 0; i <= n; i++) M.push(f(s0 - (len * i) / n)); for (let i = 0; i <= n; i++) { const p = M[Math.max(0, i - 1)], q = M[Math.min(n, i + 1)], a = Math.atan2(p[1] - q[1], p[0] - q[0]), w = wf(i / n); A.push(a); L.push([M[i][0] + Math.sin(a) * w, M[i][1] - Math.cos(a) * w]); R.push([M[i][0] - Math.sin(a) * w, M[i][1] + Math.cos(a) * w]); } return {M, A, L, R, o: [...L, ...[...R].reverse()]}; };



const draw = (c, t) => {
st(c, 'bg', (g) => { re(g, 0, 0, W, H, rg(g, 960, 540, 1200, '#241a10', '#100c0a', '#050404')); for (let i = 0; i < 260; i++) ci(g, hs(i, 1) * W, hs(i, 2) * H, 0.7 + 1.6 * hs(i, 3) ** 2, `rgba(255,232,180,${0.7 * hs(i, 4)})`); });
const ph = fr(t + 0.5) , mxx = 960 + (ph - 0.5) * 1500, my = 540 - (ph - 0.5) * 300, ov = cl(1 - Math.hypot(mxx - 960, my - 540) / 340), tot = sm(0.86, 1, ov), G = '#f2c45a';
tr(c, 960, 540, TAU * t / 36 * 1, 1, 1, () => { for (let i = 0; i < 36; i++) { c.rotate(TAU / 36); const l = (i % 2 ? 230 : 320) + 90 * tot * (0.6 + 0.4 * hs(i % 2, 3)); pl(c, [[176, -6], [176 + l, 0], [176, 6]], lg(c, 176, 0, 176 + l, 0, `rgba(255,214,120,${0.55 + 0.35 * tot})`, 'rgba(255,190,80,0)')); } }); ci(c, 960, 540, 560, rg(c, 960, 540, 560, `rgba(255,200,100,${0.34 + 0.4 * tot})`, [0.35, `rgba(255,160,60,${0.16 + 0.26 * tot})`], 'rgba(255,140,50,0)')); ci(c, 960, 540, 170, rg(c, 920, 490, 240, '#fff6d4', '#ffd06a', '#e88c2c'));
cp(c, () => c.arc(960, 540, 700, 0, TAU), () => { op(c, sm(-0.01, 0.1, ov), () => ci(c, mxx, my, 168, '#0b0809')); ci(c, mxx, my, 168, null, `rgba(255,225,160,${0.3 * sm(0, 0.3, ov) + 0.64 * tot})`, 3 + 5 * tot); }); if (tot > 0.05) { const a = -0.7; op(c, tot * pulse(ph, 0.515, 0.02), () => { const x = 960 + Math.cos(a) * 168, y = 540 + Math.sin(a) * 168; ci(c, x, y, 120, rg(c, x, y, 120, '#ffffff', 'rgba(255,235,180,.5)', 'rgba(255,210,120,0)')); }); }
const A0 = TAU * t, N = 130, LEN = 5.35, f = (s) => { const a = A0 - s, r = 352 + 13 * Math.sin(s * 5 - TAU * 2 * t) + 12 * Math.sin(s * 2); return [960 + Math.cos(a) * r, 540 + Math.sin(a) * r * 1]; }, wf = (k) => 43 * Math.sin(Math.PI * (0.14 + 0.84 * k ** 0.9)) ** 0.6 * (1 - 0.5 * k) + 2, g2 = (s) => f(-s), b = body(g2, 0, LEN, wf, N); const pt = (i, w) => [b.M[i][0] + Math.sin(b.A[i]) * w, b.M[i][1] - Math.cos(b.A[i]) * w];
for (let i = 3; i < N - 2; i += 2) { const w = wf(i / N), m = pt(i, w), e = [pt(Math.min(N, i + 2), w + 20 * (1 - i / N) + 7)[0], pt(Math.min(N, i + 2), w + 20 * (1 - i / N) + 7)[1]], n = pt(Math.min(N, i + 2), w); pl(c, [m, e, n], '#a8721c', G, 2); } cu(c, b.o, '#1c130b', G, 4, true); for (let i = 4; i < N; i++) { const w = wf(i / N), n = w > 24 ? 3 : w > 12 ? 2 : 1; for (let q = 0; q < n; q++) { const u = ((q + 0.5) / n * 2 - 1) * w * 0.62 + (i % 2 ? w / n * 0.5 : 0) + w * 0.1, p = pt(i, u); if (Math.abs(u) > w) continue; c.beginPath(); c.arc(p[0], p[1], w / n * 0.72, b.A[i] + Math.PI - 1.25, b.A[i] + Math.PI + 1.25); c.strokeStyle = `rgba(242,196,90,${0.85 - 0.3 * hs(i, q)})`; c.lineWidth = 2.6; c.stroke(); } const p0 = pt(i, -w), p1 = pt(i, -w * 0.62); ln(c, ...p0, ...p1, '#d9a23c', 2.4); }
for (const [i, m] of [[22, 1], [36, -1], [78, 1], [92, -1]]) { const w = wf(i / N), p = pt(i, m * w * 0.6), a = b.A[i] + Math.PI + m * (-0.9 + 0.24 * wave(t, 2, i * 0.1)), k = [p[0] + Math.cos(a) * 62, p[1] + Math.sin(a) * 62], e = [k[0] + Math.cos(a + m * 1.1) * 46, k[1] + Math.sin(a + m * 1.1) * 46]; cu(c, [p, k, e], null, '#6b4710', 22); cu(c, [p, k, e], null, G, 15); for (let q = -1; q < 3; q++) { const d = a + m * 1.1 + q * 0.5; ln(c, ...e, e[0] + Math.cos(d) * 30, e[1] + Math.sin(d) * 30, '#fff0bc', 5); } }
const T = b.M[N], ta = b.A[N] + Math.PI; for (let q = -3; q < 4; q++) cu(c, [T, [T[0] + Math.cos(ta + q * 0.24) * 40, T[1] + Math.sin(ta + q * 0.24) * 40], [T[0] + Math.cos(ta + q * 0.34) * (88 - Math.abs(q) * 9), T[1] + Math.sin(ta + q * 0.34) * (88 - Math.abs(q) * 9)]], null, q % 2 ? '#b57a22' : G, 7); tr(c, b.M[2][0], b.M[2][1], b.A[2], 0.96, 0.96, () => { for (let i = 0; i < 11; i++) { const a = 2.2 + (i / 10) * 1.9; cu(c, [[-8, 0], [Math.cos(a) * 62, Math.sin(a) * 56], [Math.cos(a + 0.18) * (96 + 14 * hs(i, 1)), Math.sin(a + 0.18) * 86 + 7 * wave(t, 3, i * 0.1)]], null, i % 2 ? G : '#a8721c', 8); } for (const s of [0, 1]) cu(c, [[10, -36], [-30 - s * 16, -76], [-86 - s * 10, -84 - s * 22], [-104, -116]], null, s ? '#fff0bc' : '#d9a23c', 8); pa(c, 'M-46 -34 C-8 -62 40 -56 72 -32 C94 -38 126 -34 138 -14 C142 2 120 8 102 6 L60 12 C42 24 70 32 108 28 C100 48 50 54 10 42 C-28 40 -56 10 -46 -34 Z', '#2a1c0c', G, 4); pl(c, [[66, 12], [74, 25], [82, 10]], '#fff6dc'); pl(c, [[98, 7], [105, 21], [112, 5]], '#fff6dc'); ci(c, 44, -26, 12, '#fff6dc', G, 3); ci(c, 47, -25, 5, '#c22a1c'); ci(c, 122, -18, 4.5, G); cu(c, [[22, -44], [46, -50], [68, -38]], null, G, 6); for (const s of [0, 1]) { const q = []; for (let i = 0; i <= 10; i++) q.push([126 + i * 13, -2 + s * 14 + 15 * Math.sin(i * 0.5 - TAU * 2 * t + s) * (i / 10)]); cu(c, q, null, G, 4); } });
st(c, 'fr', (g) => { for (const s of [-1, 1]) for (let i = 0; i < 3; i++) ruyi(g, 960 + s * (700 + i * 60), 200 + i * 320, 0.6, '#14100c', '#a8721c', 4, s); });
};

/** Naga emas melingkari matahari ketika cakera gelap melintas. */
export const X0918DragonEclipse: React.FC = () => {
  const t = useT(), ref = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => {
    const c = ref.current!.getContext('2d', {willReadFrequently: true})!;
    c.setTransform(2, 0, 0, 2, 0, 0); c.globalAlpha = 1; c.lineCap = 'round'; c.lineJoin = 'round';
    draw(c, t);
  }, [t]);
  return <canvas ref={ref} width={W * 2} height={H * 2} style={{width: W, height: H, display: 'block'}} />;
};
