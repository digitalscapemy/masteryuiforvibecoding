// @ts-nocheck
import React, {useLayoutEffect, useRef} from 'react';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

const cl = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const mx = (a, b, k) => a + (b - a) * k;
const fr = (x) => ((x % 1) + 1) % 1;
const hx = (s) => s[0] === 'r' ? s.match(/[\d.]+/g).slice(0, 3).map(Number) : [1, 3, 5].map((i) => parseInt(s.slice(i, i + 2), 16));
const mc = (a, b, k, o = 1) => { const p = hx(a), q = hx(b); return `rgba(${p.map((v, i) => Math.round(mx(v, q[i], cl(k)))).join()},${o})`; };
const lg = (c, x0, y0, x1, y1, ...s) => { const g = c.createLinearGradient(x0, y0, x1, y1); s.forEach((v, i) => (Array.isArray(v) ? g.addColorStop(v[0], v[1]) : g.addColorStop(i / (s.length - 1), v))); return g; };
const rg = (c, x, y, r, ...s) => { const g = c.createRadialGradient(x, y, 0, x, y, r); s.forEach((v, i) => (Array.isArray(v) ? g.addColorStop(v[0], v[1]) : g.addColorStop(i / (s.length - 1), v))); return g; };
const fs = (c, f, s, w) => { if (f) { c.fillStyle = f; c.fill(); } if (s) { c.strokeStyle = s; c.lineWidth = w ?? 2; c.stroke(); } };
const ci = (c, x, y, r, f, s, w) => { c.beginPath(); c.arc(x, y, Math.max(0, r), 0, TAU); fs(c, f, s, w); };
const pl = (c, p, f, s, w, open) => { c.beginPath(); p.forEach((q, i) => (i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1]))); if (!open) c.closePath(); fs(c, f, s, w); };
const re = (c, x, y, w, h, f) => { c.fillStyle = f; c.fillRect(x, y, w, h); };
const op = (c, a, fn) => { if (a <= 0.003) return; c.save(); c.globalAlpha *= Math.min(1, a); fn(); c.restore(); };
const rn = (s, n, fn) => { const r = mulberry32(s); return Array.from({length: n}, (_, i) => fn(r, i)); };
const memo = {};
/** Lapisan pegun: dilukis sekali, diguna semula setiap frame. */
const st = (c, key, fn) => { if (!memo[key]) { const o = document.createElement('canvas'); o.width = W * 2; o.height = H * 2; const g = o.getContext('2d', {willReadFrequently: true}); g.scale(2, 2); g.lineJoin = 'round'; g.lineCap = 'round'; fn(g); memo[key] = o; } c.drawImage(memo[key], 0, 0, W, H); };
const hs = (x, y) => { const s = Math.sin(x * 127.1 + y * 311.7) * 43758.5453; return s - Math.floor(s); };

const FI = rn(5, 1500, (r) => [r(), (r() + r() + r()) / 1.5 - 1, r(), r(), r() * 2 - 1]);

const draw = (c, t) => {
st(c, 'bg', (g) => { re(g, 0, 0, W, H, lg(g, 0, 0, 0, H, '#1c5f96', '#0e3566', '#061733')); ci(g, 900, -100, 1100, rg(g, 900, -100, 1100, 'rgba(150,215,240,.45)', 'rgba(60,140,190,0)')); }); for (let i = 0; i < 5; i++) op(c, 0.3 + 0.16 * wave(t, 1, i * 0.23), () => pl(c, [[420 + i * 240, -20], [500 + i * 240, -20], [300 + i * 360, 1080], [60 + i * 340, 1080]], lg(c, 0, 0, 0, 900, 'rgba(190,235,250,.32)', 'rgba(190,235,250,0)')));
const P = (s) => { const x = -260 + s * 2440, y = 590 + 205 * Math.sin(s * 7.6 - 0.6 + 0.35 * wave(t, 1)) * (0.65 + 0.35 * s) + 26 * Math.sin(s * 19 - TAU * t), w = 96 * (0.5 + 0.5 * Math.sin(s * 11.3 + 1 - TAU * t) * 0.55) + 30; return [x, y, w, s * 9 - TAU * t]; };
const q0 = FI.map((f) => { const s = fr(f[0] + t * (f[4] > 0.9 ? 2 : 1)), p = P(s), q = P(s + 0.004), a = Math.atan2(q[1] - p[1], q[0] - p[0]), tw = Math.cos(p[3] + f[1] * 2), z = f[4] * 0.6 + tw * 0.4, o = f[1] * p[2] * 1.25; return {x: p[0] - Math.sin(a) * o + 8 * wave(t, 3, f[2]), y: p[1] + Math.cos(a) * o + 5 * wave(t, 4, f[3]), a: a + 0.18 * wave(t, 5, f[2]), z, s: 0.55 + 0.4 * f[3] + 0.3 * z, l: cl(0.42 + 0.5 * Math.sin(p[3] * 2 + f[1] * 2.4) + 0.24 * (f[2] - 0.5)), w: wave(t, 12, f[2])}; }).sort((a, b) => a.z - b.z);
for (const f of q0) { const ca = Math.cos(f.a) * f.s, sa = Math.sin(f.a) * f.s, T = (x, y) => [f.x + x * ca - y * sa, f.y + x * sa + y * ca], k = f.l, col = k < 0.5 ? mc('#8a4f14', '#f2a93a', k * 2) : mc('#f2a93a', '#fff3c4', k * 2 - 1); c.fillStyle = col; c.beginPath(); c.moveTo(...T(19, 0)); c.quadraticCurveTo(...T(4, -9), ...T(-14, -1)); c.lineTo(...T(-25, -8 + 4 * f.w)); c.lineTo(...T(-22, 0 + 2 * f.w)); c.lineTo(...T(-25, 7 + 4 * f.w)); c.lineTo(...T(-14, 1)); c.quadraticCurveTo(...T(4, 9), ...T(19, 0)); c.fill(); }
for (let i = 0; i < 46; i++) { const q = fr(hs(i, 1) + t), x = hs(i, 2) * W + 20 * wave(t, 2, hs(i, 3)), r = 2 + 6 * hs(i, 4); op(c, 0.6 * Math.sin(q * Math.PI), () => ci(c, x, 1100 - q * 1140, r, 'rgba(200,240,255,.14)', 'rgba(210,242,255,.7)', 1.6)); }
re(c, 0, 0, W, H, rg(c, 960, 520, 1200, 'rgba(0,0,0,0)', [0.6, 'rgba(0,0,0,0)'], 'rgba(2,8,24,.55)'));
};

/** Beribu ikan emas kecil membentuk arus berliku seperti reben. */
export const X0910FishStreamRibbon: React.FC = () => {
  const t = useT(), ref = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => {
    const c = ref.current!.getContext('2d', {willReadFrequently: true})!;
    c.setTransform(2, 0, 0, 2, 0, 0); c.globalAlpha = 1; c.lineCap = 'round'; c.lineJoin = 'round';
    draw(c, t);
  }, [t]);
  return <canvas ref={ref} width={W * 2} height={H * 2} style={{width: W, height: H, display: 'block'}} />;
};
