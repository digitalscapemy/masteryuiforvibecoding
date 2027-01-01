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
const el = (c, x, y, a, b, rot, f, s, w) => { c.beginPath(); c.ellipse(x, y, Math.abs(a), Math.abs(b), rot, 0, TAU); fs(c, f, s, w); };
const pl = (c, p, f, s, w, open) => { c.beginPath(); p.forEach((q, i) => (i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1]))); if (!open) c.closePath(); fs(c, f, s, w); };
const cu = (c, p, f, s, w, closed) => { c.beginPath(); const n = p.length; if (closed) { c.moveTo((p[n - 1][0] + p[0][0]) / 2, (p[n - 1][1] + p[0][1]) / 2); for (let i = 0; i < n; i++) { const q = p[(i + 1) % n]; c.quadraticCurveTo(p[i][0], p[i][1], (p[i][0] + q[0]) / 2, (p[i][1] + q[1]) / 2); } } else { c.moveTo(p[0][0], p[0][1]); for (let i = 1; i < n - 1; i++) c.quadraticCurveTo(p[i][0], p[i][1], (p[i][0] + p[i + 1][0]) / 2, (p[i][1] + p[i + 1][1]) / 2); c.lineTo(p[n - 1][0], p[n - 1][1]); } fs(c, f, s, w); };
const rr = (c, x, y, w, h, r, f, s, lw) => { c.beginPath(); c.roundRect(x, y, w, h, r); fs(c, f, s, lw); };
const re = (c, x, y, w, h, f) => { c.fillStyle = f; c.fillRect(x, y, w, h); };
const memo = {};
/** Lapisan pegun: dilukis sekali, diguna semula setiap frame. */
const st = (c, key, fn) => { if (!memo[key]) { const o = document.createElement('canvas'); o.width = W * 2; o.height = H * 2; const g = o.getContext('2d', {willReadFrequently: true}); g.scale(2, 2); g.lineJoin = 'round'; g.lineCap = 'round'; fn(g); memo[key] = o; } c.drawImage(memo[key], 0, 0, W, H); };
const hs = (x, y) => { const s = Math.sin(x * 127.1 + y * 311.7) * 43758.5453; return s - Math.floor(s); };
const vn = (x, y) => { const i = Math.floor(x), j = Math.floor(y), u = sm(0, 1, x - i), v = sm(0, 1, y - j); return mx(mx(hs(i, j), hs(i + 1, j), u), mx(hs(i, j + 1), hs(i + 1, j + 1), u), v); };
const spi = (c, x, y, r, turns, dir, s, w, a0 = 0) => { c.beginPath(); const n = Math.ceil(turns * 22); for (let i = 0; i <= n; i++) { const k = i / n, a = a0 + dir * k * turns * TAU, q = r * (1 - k * 0.92); c.lineTo(x + Math.cos(a) * q, y + Math.sin(a) * q); } c.strokeStyle = s; c.lineWidth = w; c.stroke(); };
const shad = (c, x, y, a, b, f = '60,30,20', o = 0.45) => { c.save(); c.translate(x, y); c.scale(1, b / a); ci(c, 0, 0, a, rg(c, 0, 0, a, `rgba(${f},${o})`, [0.5, `rgba(${f},${o * 0.5})`], `rgba(${f},0)`)); c.restore(); };

const CL = (g) => { g.beginPath(); g.moveTo(470, 800); g.bezierCurveTo(330, 800, 300, 620, 440, 590); g.bezierCurveTo(430, 450, 610, 400, 690, 490); g.bezierCurveTo(740, 340, 1010, 330, 1070, 480); g.bezierCurveTo(1170, 390, 1350, 450, 1330, 590); g.bezierCurveTo(1490, 600, 1480, 800, 1330, 800); g.closePath(); };

const draw = (c, t) => {
st(c, 'bg', (g) => { re(g, 0, 0, W, H, lg(g, 0, 0, 0, H, '#f3e4d8', '#f8efe4', '#e6cfbd')); re(g, 0, 860, W, 220, lg(g, 0, 860, 0, 1080, '#e3c7b2', '#cda68d')); rr(g, 260, 800, 1280, 90, 16, lg(g, 260, 0, 1540, 0, '#fff', '#f0e2d6', '#c9ab97')); rr(g, 260, 800, 1280, 18, 9, '#fffaf4'); }); shad(c, 900, 806, 600, 26, '90,55,40', 0.55);
CL(c); c.fillStyle = lg(c, 400, 380, 1300, 820, '#fffdf8', '#f6eee4', '#d3c1b2'); c.fill(); t = fr(t + 0.55); const q = sm(0.03, 0.6, t), e = sm(0.74, 0.98, t);
c.save(); CL(c); c.clip(); const P = [], n = 64; for (let i = 0; i <= n; i++) { const x = 300 + (i / n) * 1200, h = vn(i * 0.42, 3) ** 1.4, dl = 0.34 * hs(Math.round(i / 3), 5), k = cl((q * 1.35 - dl) / 1), top = 360; P.push([x, top - 40 + k * (190 + 330 * h + 90 * Math.max(0, Math.sin(i * 0.78)) ** 4)]); } const T = Array.from({length: n + 1}, (_, i) => { const x = 300 + ((n - i) / n) * 1200; return [x, 320 + e * 560 + 24 * Math.sin(x * 0.014 + 2)]; }); if (q > 0.01) { const sp = [...P, ...T]; c.save(); c.translate(0, 12); cu(c, sp, 'rgba(70,90,70,.3)', null, 0, true); c.restore(); cu(c, sp, lg(c, 0, 380, 0, 800, '#bfe6cf', '#86c8a6', '#4f9f82'), null, 0, true); cu(c, P, null, 'rgba(40,110,85,.5)', 12); cu(c, P.map(([x, y]) => [x, y - 9]), null, 'rgba(225,255,238,.75)', 5); for (let i = 3; i < n; i += 5) { const [x, y] = P[i]; el(c, x - 7, y - 40, 5, 20, 0, 'rgba(255,255,255,.5)'); } } for (const [x, y, r, d, w] of [[560, 600, 84, 1, 2.2], [885, 560, 112, -1, 2], [1210, 610, 84, -1, 0.8]]) { c.save(); c.translate(2, 4); spi(c, x, y, r, 2, d, 'rgba(255,255,255,.55)', 9, w); c.restore(); spi(c, x, y, r, 2, d, 'rgba(50,95,80,.45)', 9, w); } c.restore();
CL(c); c.save(); c.clip(); CL(c); c.lineWidth = 46; c.strokeStyle = 'rgba(70,45,35,.13)'; c.stroke(); el(c, 560, 470, 74, 22, -0.5, 'rgba(255,255,255,.8)'); el(c, 850, 408, 92, 20, -0.16, 'rgba(255,255,255,.8)'); el(c, 1200, 474, 62, 18, 0.3, 'rgba(255,255,255,.7)'); c.restore();
if (q > 0 && q < 1) { const w = 30 * Math.sin(q * Math.PI) ** 0.5; for (const x of [690, 1010, 850]) { const g0 = Math.max(0, Math.sin(q * Math.PI * 1.06)); const ww = w * (x === 850 ? 1.3 : 0.8); if (g0 > 0.1) { pl(c, [[x - ww, -10], [x + ww, -10], [x + ww * 0.62 + 4 * wave(t, 9), 430], [x - ww * 0.62 + 4 * wave(t, 9, 0.2), 430]], lg(c, x - ww, 0, x + ww, 0, '#6fb695', [0.35, '#d8f7e6'], '#86c8a6', '#4f9f82')); el(c, x, 436, ww * 2.1, 17, 0, '#a9dcc0'); } } }
};

/** Sepuh seladon mengalir menutup bantal seramik berbentuk awan. */
export const X0893CeramicPillowCloud: React.FC = () => {
  const t = useT(), ref = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => {
    const c = ref.current!.getContext('2d', {willReadFrequently: true})!;
    c.setTransform(2, 0, 0, 2, 0, 0); c.globalAlpha = 1; c.lineCap = 'round'; c.lineJoin = 'round';
    draw(c, t);
  }, [t]);
  return <canvas ref={ref} width={W * 2} height={H * 2} style={{width: W, height: H, display: 'block'}} />;
};
