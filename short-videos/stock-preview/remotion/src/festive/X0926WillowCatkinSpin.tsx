// @ts-nocheck
import React, {useLayoutEffect, useRef} from 'react';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

const fr = (x) => ((x % 1) + 1) % 1;
const lg = (c, x0, y0, x1, y1, ...s) => { const g = c.createLinearGradient(x0, y0, x1, y1); s.forEach((v, i) => (Array.isArray(v) ? g.addColorStop(v[0], v[1]) : g.addColorStop(i / (s.length - 1), v))); return g; };
const rg = (c, x, y, r, ...s) => { const g = c.createRadialGradient(x, y, 0, x, y, r); s.forEach((v, i) => (Array.isArray(v) ? g.addColorStop(v[0], v[1]) : g.addColorStop(i / (s.length - 1), v))); return g; };
const fs = (c, f, s, w) => { if (f) { c.fillStyle = f; c.fill(); } if (s) { c.strokeStyle = s; c.lineWidth = w ?? 2; c.stroke(); } };
const ci = (c, x, y, r, f, s, w) => { c.beginPath(); c.arc(x, y, Math.max(0, r), 0, TAU); fs(c, f, s, w); };
const el = (c, x, y, a, b, rot, f, s, w) => { c.beginPath(); c.ellipse(x, y, Math.abs(a), Math.abs(b), rot, 0, TAU); fs(c, f, s, w); };
const pl = (c, p, f, s, w, open) => { c.beginPath(); p.forEach((q, i) => (i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1]))); if (!open) c.closePath(); fs(c, f, s, w); };
const cu = (c, p, f, s, w, closed) => { c.beginPath(); const n = p.length; if (closed) { c.moveTo((p[n - 1][0] + p[0][0]) / 2, (p[n - 1][1] + p[0][1]) / 2); for (let i = 0; i < n; i++) { const q = p[(i + 1) % n]; c.quadraticCurveTo(p[i][0], p[i][1], (p[i][0] + q[0]) / 2, (p[i][1] + q[1]) / 2); } } else { c.moveTo(p[0][0], p[0][1]); for (let i = 1; i < n - 1; i++) c.quadraticCurveTo(p[i][0], p[i][1], (p[i][0] + p[i + 1][0]) / 2, (p[i][1] + p[i + 1][1]) / 2); c.lineTo(p[n - 1][0], p[n - 1][1]); } fs(c, f, s, w); };
const re = (c, x, y, w, h, f) => { c.fillStyle = f; c.fillRect(x, y, w, h); };
const op = (c, a, fn) => { if (a <= 0.003) return; c.save(); c.globalAlpha *= Math.min(1, a); fn(); c.restore(); };
const rn = (s, n, fn) => { const r = mulberry32(s); return Array.from({length: n}, (_, i) => fn(r, i)); };
const memo = {};
/** Lapisan pegun: dilukis sekali, diguna semula setiap frame. */
const st = (c, key, fn) => { if (!memo[key]) { const o = document.createElement('canvas'); o.width = W * 2; o.height = H * 2; const g = o.getContext('2d', {willReadFrequently: true}); g.scale(2, 2); g.lineJoin = 'round'; g.lineCap = 'round'; fn(g); memo[key] = o; } c.drawImage(memo[key], 0, 0, W, H); };
const hs = (x, y) => { const s = Math.sin(x * 127.1 + y * 311.7) * 43758.5453; return s - Math.floor(s); };

const FF = rn(9, 46, (r, i) => ({x: r(), y: r(), z: r() ** 1.5, p: r(), k: r() > 0.5 ? 1 : 2, d: r() > 0.5 ? 1 : -1, n: 26 + Math.floor(20 * r()), s: r() * 9})).sort((a, b) => a.z - b.z);

const draw = (c, t) => {
st(c, 'bg', (g) => { re(g, 0, 0, W, H, lg(g, 0, 0, W, H, '#f6f3bd', '#bfdc92', '#6fae72')); for (let i = 0; i < 90; i++) { const x = hs(i, 1) * W, y = hs(i, 2) * H, r = 40 + 150 * hs(i, 3); ci(g, x, y, r, rg(g, x, y, r, ['rgba(255,252,210,', 'rgba(150,204,120,', 'rgba(90,160,104,'][i % 3] + `${0.34 * hs(i, 4)})`, [0.88, ['rgba(255,252,210,', 'rgba(150,204,120,', 'rgba(90,160,104,'][i % 3] + `${0.27 * hs(i, 4)})`], 'rgba(255,255,255,0)')); } });
for (let i = 0; i < 26; i++) { const x = hs(i, 11) * W + 30 * wave(t, 1, hs(i, 12)), y = hs(i, 13) * H + 24 * wave(t, 1, hs(i, 14)), r = 30 + 70 * hs(i, 15); op(c, 0.3 + 0.3 * wave(t, 1 + (i % 2), hs(i, 16)), () => ci(c, x, y, r, rg(c, x, y, r, 'rgba(255,255,230,.5)', [0.86, 'rgba(255,255,230,.45)'], 'rgba(255,255,230,0)'))); } for (let i = 0; i < 5; i++) op(c, 0.3 + 0.16 * wave(t, 1, i * 0.2), () => pl(c, [[-100 + i * 180, -20], [40 + i * 200, -20], [900 + i * 330, 1100], [500 + i * 300, 1100]], lg(c, 0, 0, 900, 1000, 'rgba(255,253,220,.55)', 'rgba(255,253,220,0)')));
for (const f of FF) { const q = fr(f.x + t * 1), x = -140 + q * (W + 280) + 50 * Math.sin(TAU * (f.k * t + f.p)), y = f.y * H + 80 * Math.sin(TAU * (t + f.p)) + 26 * Math.sin(TAU * (2 * t + f.s)), R = 16 + 66 * f.z, a = TAU * (f.d * t * (f.z > 0.5 ? 1 : 2) + f.p), bl = f.z < 0.25; if (bl) { ci(c, x, y, R * 1.3, rg(c, x, y, R * 1.3, 'rgba(255,255,248,.85)', 'rgba(255,255,248,0)')); continue; } ci(c, x, y, R * 1.15, rg(c, x, y, R * 1.15, 'rgba(255,255,250,.6)', 'rgba(255,255,250,.18)', 'rgba(255,255,250,0)')); for (let i = 0; i < f.n * 2; i++) { const b = a + (i / (f.n * 2)) * TAU + 0.5 * hs(i, f.s), l = R * (0.55 + 0.6 * hs(f.s, i)), m = 0.5 * (hs(i, f.s + 3) - 0.5) + 0.12 * wave(t, 3, f.p); cu(c, [[x, y], [x + Math.cos(b) * l * 0.5, y + Math.sin(b) * l * 0.5], [x + Math.cos(b + m) * l, y + Math.sin(b + m) * l]], null, `rgba(255,255,252,${0.5 + 0.4 * hs(i, 8)})`, 1 + 1.1 * f.z); } el(c, x, y, R * 0.1, R * 0.17, a, '#b59a5a'); el(c, x - R * 0.02, y, R * 0.04, R * 0.12, a, '#efe0ae'); }
};

/** Kapas dedalu terapung berpusar dalam cahaya musim bunga. */
export const X0926WillowCatkinSpin: React.FC = () => {
  const t = useT(), ref = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => {
    const c = ref.current!.getContext('2d', {willReadFrequently: true})!;
    c.setTransform(2, 0, 0, 2, 0, 0); c.globalAlpha = 1; c.lineCap = 'round'; c.lineJoin = 'round';
    draw(c, t);
  }, [t]);
  return <canvas ref={ref} width={W * 2} height={H * 2} style={{width: W, height: H, display: 'block'}} />;
};
