// @ts-nocheck
import React, {useLayoutEffect, useRef} from 'react';
import {H, mulberry32, TAU, useT, W} from '../lib';

const cl = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const mx = (a, b, k) => a + (b - a) * k;
const fr = (x) => ((x % 1) + 1) % 1;
const lg = (c, x0, y0, x1, y1, ...s) => { const g = c.createLinearGradient(x0, y0, x1, y1); s.forEach((v, i) => (Array.isArray(v) ? g.addColorStop(v[0], v[1]) : g.addColorStop(i / (s.length - 1), v))); return g; };
const fs = (c, f, s, w) => { if (f) { c.fillStyle = f; c.fill(); } if (s) { c.strokeStyle = s; c.lineWidth = w ?? 2; c.stroke(); } };
const ci = (c, x, y, r, f, s, w) => { c.beginPath(); c.arc(x, y, Math.max(0, r), 0, TAU); fs(c, f, s, w); };
const el = (c, x, y, a, b, rot, f, s, w) => { c.beginPath(); c.ellipse(x, y, Math.abs(a), Math.abs(b), rot, 0, TAU); fs(c, f, s, w); };
const pl = (c, p, f, s, w, open) => { c.beginPath(); p.forEach((q, i) => (i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1]))); if (!open) c.closePath(); fs(c, f, s, w); };
const re = (c, x, y, w, h, f) => { c.fillStyle = f; c.fillRect(x, y, w, h); };
const ln = (c, x0, y0, x1, y1, s, w) => { c.strokeStyle = s; c.lineWidth = w; c.beginPath(); c.moveTo(x0, y0); c.lineTo(x1, y1); c.stroke(); };
const tr = (c, x, y, rot, sx, sy, fn) => { c.save(); c.translate(x, y); if (rot) c.rotate(rot); c.scale(sx, sy); fn(); c.restore(); };
const memo = {};
const blos = (c, x, y, r, rot, f, mid = '#ffd35a', n = 5) => tr(c, x, y, rot, r, r, () => { for (let i = 0; i < n; i++) { const a = (i / n) * TAU; el(c, Math.cos(a) * 0.55, Math.sin(a) * 0.55, 0.5, 0.42, a, f); } ci(c, 0, 0, 0.2, mid); });
/** Kanvas luar sekali lukis, saiz w x h (2x). */
const oc = (key, w, h, fn) => { if (!memo[key]) { const o = document.createElement('canvas'); o.width = w * 2; o.height = h * 2; const g = o.getContext('2d', {willReadFrequently: true}); g.scale(2, 2); g.lineCap = 'round'; g.lineJoin = 'round'; fn(g); memo[key] = o; } return memo[key]; };



const draw = (c, t) => {
re(c, 0, 0, W, H, '#1c0206'); const art = oc('art', 1920, 1080, (g) => { re(g, 0, 0, W, H, lg(g, 0, 0, W, H, '#f6cf72', '#e0a53a', '#f2c860')); const r = mulberry32(8); for (let j = 0; j < 6; j++) for (let i = 0; i < 10; i++) { const x = i * 210 + (j % 2) * 105 + 10, y = j * 205 + 20; for (const q of [96, 78, 60]) ci(g, x, y, q, null, 'rgba(150,84,10,.35)', 4); blos(g, x, y, 62 + 12 * r(), r() * 2, '#b5141f', '#ffe2a0', 6); for (let k = 0; k < 6; k++) { const a = (k / 6) * TAU; tr(g, x + 105 + 40 * Math.cos(a), y + 102 + 40 * Math.sin(a), a, 1, 1, () => { g.beginPath(); g.ellipse(0, 0, 24, 9, 0, 0, TAU); g.fillStyle = '#a86a14'; g.fill(); }); } } }), N = 16, w = W / N, dep = 1500; for (let i = 0; i < N; i++) { const x = (i + 0.5) * w, u = fr(t - i / N * 0.42 + 0.3), a = Math.PI * (el(cl(u / 0.3)) + el(cl((u - 0.5) / 0.3))), co = Math.cos(a), si = Math.sin(a); function el(v) { return v * v * (3 - 2 * v); } const gold = co < 0, hw = (w / 2) * Math.abs(co), dz = (w / 2) * si * Math.sign(co || 1), s1 = dep / (dep + dz), s2 = dep / (dep - dz), xl = x - hw, xr = x + hw, col = gold ? null : '#c9202a', lit = gold ? 0.1 * si : -0.16 * si; const h1 = 540 * s1, h2 = 540 * s2, P = [[xl, 540 - h1 * 1.02], [xr, 540 - h2 * 1.02], [xr, 540 + h2 * 1.02], [xl, 540 + h1 * 1.02]]; if (hw > 0.8) { if (gold) { c.save(); pl(c, P, '#e0a53a'); c.beginPath(); P.forEach((p) => c.lineTo(...p)); c.clip(); const n = 6; for (let q = 0; q < n; q++) { const v = (q + 0.5) / n, s = mx(s1, s2, v); c.drawImage(art, (i * w + (q / n) * w) * 2, 0, (w / n) * 2, H * 2, xl + (q / n) * hw * 2, 540 - 540 * s * 1.02, (hw * 2) / n + 0.6, 1080 * s * 1.02); } c.restore(); } else pl(c, P, lg(c, xl, 0, xr, 0, '#a5141f', '#dd2e34', '#b81a24')); pl(c, P, `rgba(${lit > 0 ? '255,240,200' : '30,0,6'},${Math.abs(lit) * 1.3 + 0.12 * Math.abs(si)})`); ln(c, xl, 0, xl, H, 'rgba(255,214,150,.5)', 2.5); ln(c, xr, 0, xr, H, 'rgba(40,0,6,.6)', 3); } const e = Math.abs(si) * 15; if (e > 0.5) { const ex = si * co > 0 ? xr : xl - e; re(c, ex, 0, e, H, lg(c, ex, 0, ex + e, 0, '#7a4a10', '#f6d68a', '#8d5a14')); } }
re(c, 0, 0, W, H, lg(c, 0, 0, 0, H, 'rgba(255,230,190,.14)', 'rgba(0,0,0,0)', 'rgba(20,0,6,.45)'));
};

/** Bilah menegak berputar beriringan menukar muka merah kepada corak emas. */
export const X0964RotatingSlats: React.FC = () => {
  const t = useT(), ref = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => {
    const c = ref.current!.getContext('2d', {willReadFrequently: true})!;
    c.setTransform(2, 0, 0, 2, 0, 0); c.globalAlpha = 1; c.lineCap = 'round'; c.lineJoin = 'round';
    draw(c, t);
  }, [t]);
  return <canvas ref={ref} width={W * 2} height={H * 2} style={{width: W, height: H, display: 'block'}} />;
};
