// @ts-nocheck
import React, {useLayoutEffect, useRef} from 'react';
import {H, TAU, useT, W, wave} from '../lib';

const cl = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const mx = (a, b, k) => a + (b - a) * k;
const sm = (a, b, x) => { const k = cl((x - a) / (b - a)); return k * k * (3 - 2 * k); };
const fr = (x) => ((x % 1) + 1) % 1;
const lg = (c, x0, y0, x1, y1, ...s) => { const g = c.createLinearGradient(x0, y0, x1, y1); s.forEach((v, i) => (Array.isArray(v) ? g.addColorStop(v[0], v[1]) : g.addColorStop(i / (s.length - 1), v))); return g; };
const rg = (c, x, y, r, ...s) => { const g = c.createRadialGradient(x, y, 0, x, y, r); s.forEach((v, i) => (Array.isArray(v) ? g.addColorStop(v[0], v[1]) : g.addColorStop(i / (s.length - 1), v))); return g; };
const fs = (c, f, s, w) => { if (f) { c.fillStyle = f; c.fill(); } if (s) { c.strokeStyle = s; c.lineWidth = w ?? 2; c.stroke(); } };
const ci = (c, x, y, r, f, s, w) => { c.beginPath(); c.arc(x, y, Math.max(0, r), 0, TAU); fs(c, f, s, w); };
const pl = (c, p, f, s, w, open) => { c.beginPath(); p.forEach((q, i) => (i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1]))); if (!open) c.closePath(); fs(c, f, s, w); };
const cu = (c, p, f, s, w, closed) => { c.beginPath(); const n = p.length; if (closed) { c.moveTo((p[n - 1][0] + p[0][0]) / 2, (p[n - 1][1] + p[0][1]) / 2); for (let i = 0; i < n; i++) { const q = p[(i + 1) % n]; c.quadraticCurveTo(p[i][0], p[i][1], (p[i][0] + q[0]) / 2, (p[i][1] + q[1]) / 2); } } else { c.moveTo(p[0][0], p[0][1]); for (let i = 1; i < n - 1; i++) c.quadraticCurveTo(p[i][0], p[i][1], (p[i][0] + p[i + 1][0]) / 2, (p[i][1] + p[i + 1][1]) / 2); c.lineTo(p[n - 1][0], p[n - 1][1]); } fs(c, f, s, w); };
const re = (c, x, y, w, h, f) => { c.fillStyle = f; c.fillRect(x, y, w, h); };
const ln = (c, x0, y0, x1, y1, s, w) => { c.strokeStyle = s; c.lineWidth = w; c.beginPath(); c.moveTo(x0, y0); c.lineTo(x1, y1); c.stroke(); };
const op = (c, a, fn) => { if (a <= 0.003) return; c.save(); c.globalAlpha *= Math.min(1, a); fn(); c.restore(); };
const memo = {};
/** Lapisan pegun: dilukis sekali, diguna semula setiap frame. */
const st = (c, key, fn) => { if (!memo[key]) { const o = document.createElement('canvas'); o.width = W * 2; o.height = H * 2; const g = o.getContext('2d', {willReadFrequently: true}); g.scale(2, 2); g.lineJoin = 'round'; g.lineCap = 'round'; fn(g); memo[key] = o; } c.drawImage(memo[key], 0, 0, W, H); };
const hs = (x, y) => { const s = Math.sin(x * 127.1 + y * 311.7) * 43758.5453; return s - Math.floor(s); };
const vn = (x, y) => { const i = Math.floor(x), j = Math.floor(y), u = sm(0, 1, x - i), v = sm(0, 1, y - j); return mx(mx(hs(i, j), hs(i + 1, j), u), mx(hs(i, j + 1), hs(i + 1, j + 1), u), v); };
const fb = (x, y) => 0.53 * vn(x, y) + 0.27 * vn(x * 2.1 + 7, y * 2.1) + 0.2 * vn(x * 4.3, y * 4.3 + 9);

const DP0 = [[1520, 250, 5], [1455, 215, 3], [1400, 250, 4], [1440, 300, 3], [1350, 330, 3], [1290, 410, 4], [1210, 455, 3], [1120, 445, 5], [1050, 390, 3], [980, 320, 4], [890, 280, 3], [800, 305, 4], [730, 370, 3], [690, 455, 5], [690, 545, 3], [630, 620, 4], [540, 640, 3], [455, 600, 4], [400, 530, 3], [360, 450, 5]], EX = [[1395, 250, 1370, 160, 1320, 120], [1452, 215, 1430, 130, 1390, 84], [1520, 250, 1600, 275, 1660, 240], [1510, 262, 1590, 320, 1650, 330], [1290, 410, 1340, 490, 1400, 520], [1210, 455, 1190, 550, 1240, 610], [800, 305, 760, 210, 700, 180], [690, 545, 760, 620, 740, 700], [360, 450, 300, 400, 250, 420], [360, 450, 320, 380, 300, 320]];

const draw = (c, t) => {
st(c, 'bg', (g) => { re(g, 0, 0, W, H, lg(g, 0, 0, 0, H, '#050b22', '#0c1c46', '#1f3f78', '#4f7aa8')); g.save(); g.translate(960, 420); g.rotate(-0.42); for (let i = 0; i < 90; i++) { const x = (hs(i, 1) - 0.5) * 2400, y = (hs(i, 2) + hs(i, 3) - 1) * 210, r = 60 + 150 * hs(i, 4); ci(g, x, y, r, rg(g, x, y, r, ['rgba(120,160,230,.1)', 'rgba(180,150,220,.08)', 'rgba(110,200,220,.08)'][i % 3], 'rgba(0,0,0,0)')); } for (let i = 0; i < 1500; i++) ci(g, (hs(i, 5) - 0.5) * 2400, (hs(i, 6) + hs(i, 7) - 1) * 230, 0.5 + 1.2 * hs(i, 8) ** 3, `rgba(226,236,255,${0.75 * hs(i, 9)})`); g.restore(); for (let i = 0; i < 480; i++) ci(g, hs(i, 11) * W, hs(i, 12) * 860, 0.6 + 1.4 * hs(i, 13) ** 3, `rgba(230,240,255,${0.8 * hs(i, 14)})`); });
const b = (i) => [DP0[i][0] + 9 * wave(t, 1, i * 0.06), DP0[i][1] + 17 * Math.sin(TAU * (t - i * 0.055))], P = DP0.map((_, i) => b(i)), gl = (i) => 0.55 + 0.45 * Math.max(0, Math.cos(TAU * (2 * t - i / 20))) ** 2; cu(c, P, null, 'rgba(70,150,230,.1)', 130); cu(c, P, null, 'rgba(90,180,240,.13)', 74); for (let i = 1; i < P.length; i++) { const a = P[i - 1], e = P[i], m = Math.atan2(e[1] - a[1], e[0] - a[0]); for (let q = 0; q < 3; q++) { const u = (q + 0.5) / 3, x = mx(a[0], e[0], u), y = mx(a[1], e[1], u), w = 34 * Math.sin(Math.PI * (0.16 + 0.8 * (i / 20))) + 6; c.beginPath(); c.arc(x, y, w, m + Math.PI - 1.2 + Math.PI, m + 1.2); c.strokeStyle = `rgba(130,210,250,${0.1 + 0.26 * gl(i)})`; c.lineWidth = 2; c.stroke(); } }
const star = (x, y, r, a) => { ci(c, x, y, r * 7, rg(c, x, y, r * 7, `rgba(150,215,255,${0.55 * a})`, 'rgba(110,180,255,0)')); ci(c, x, y, r * (0.8 + 0.3 * a), '#fff'); ln(c, x - r * 3.6 * a, y, x + r * 3.6 * a, y, `rgba(230,246,255,${0.8 * a})`, 1.8); ln(c, x, y - r * 3.6 * a, x, y + r * 3.6 * a, `rgba(230,246,255,${0.8 * a})`, 1.8); }; for (let i = 1; i < P.length; i++) { ln(c, ...P[i - 1], ...P[i], `rgba(170,225,255,${0.35 + 0.5 * gl(i)})`, 2.6); } EX.forEach((e, j) => { const s = DP0.reduce((m, q, i) => (Math.hypot(q[0] - e[0], q[1] - e[1]) < Math.hypot(DP0[m][0] - e[0], DP0[m][1] - e[1]) ? i : m), 0), dx = P[s][0] - DP0[s][0], dy = P[s][1] - DP0[s][1], A = [e[0] + dx, e[1] + dy], B = [e[2] + dx * 1.1, e[3] + dy * 1.1 + 5 * wave(t, 2, j * 0.1)], D = [e[4] + dx * 1.2, e[5] + dy * 1.2 + 9 * wave(t, 2, j * 0.1)]; ln(c, ...A, ...B, 'rgba(170,225,255,.5)', 2); ln(c, ...B, ...D, 'rgba(170,225,255,.5)', 2); star(...B, 3, 0.5); star(...D, 3.4, 0.55 + 0.35 * wave(t, 2, j * 0.13)); }); P.forEach((p, i) => star(...p, DP0[i][2] + 0.5, gl(i))); { const u = fr(t * 2) * 19, i = Math.floor(u), x = mx(P[i][0], P[Math.min(19, i + 1)][0], u - i), y = mx(P[i][1], P[Math.min(19, i + 1)][1], u - i); op(c, Math.sin((u / 19) * Math.PI), () => ci(c, x, y, 56, rg(c, x, y, 56, 'rgba(255,255,255,.95)', 'rgba(140,210,255,.4)', 'rgba(120,190,255,0)'))); }
for (let i = 0; i < 2; i++) { const q = fr(t * 2 + i * 0.5 + 0.2) / 0.14; if (q < 1) { const x = 1700 - i * 900 - 360 * q, y = 90 + i * 60 + 170 * q; op(c, Math.sin(q * Math.PI), () => { ln(c, x, y, x + 130, y - 62, 'rgba(220,240,255,.5)', 3); ci(c, x, y, 4, '#fff'); }); } }
st(c, 'mt', (g) => { for (let j = 0; j < 3; j++) { const p = []; for (let x = 0; x <= W; x += 8) p.push([x, 930 + j * 50 - 200 * Math.abs(Math.sin(x * (0.0034 + j * 0.001) + j * 2)) ** 1.6 - 50 * fb(x * 0.014, j * 4)]); pl(g, [...p, [W, H], [0, H]], ['#1b3562', '#10244a', '#081530'][j]); } for (let i = 0; i < 70; i++) { const x = hs(i, 21) * W, h = 46 + 74 * hs(i, 22), y = 1090; for (let q = 0; q < 3; q++) pl(g, [[x, y - h - 20 + q * h * 0.25], [x - h * (0.2 + q * 0.07), y - h * 0.5 + q * h * 0.25], [x + h * (0.2 + q * 0.07), y - h * 0.5 + q * h * 0.25]], '#050e22'); } });
};

/** Buruj naga biru disambung garis bintang dan bernafas di langit gunung. */
export const X0949AzureDragonStars: React.FC = () => {
  const t = useT(), ref = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => {
    const c = ref.current!.getContext('2d', {willReadFrequently: true})!;
    c.setTransform(2, 0, 0, 2, 0, 0); c.globalAlpha = 1; c.lineCap = 'round'; c.lineJoin = 'round';
    draw(c, t);
  }, [t]);
  return <canvas ref={ref} width={W * 2} height={H * 2} style={{width: W, height: H, display: 'block'}} />;
};
