// @ts-nocheck
import React, {useLayoutEffect, useRef} from 'react';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

const cl = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const mx = (a, b, k) => a + (b - a) * k;
const fr = (x) => ((x % 1) + 1) % 1;
const hx = (s) => s[0] === 'r' ? s.match(/[\d.]+/g).slice(0, 3).map(Number) : [1, 3, 5].map((i) => parseInt(s.slice(i, i + 2), 16));
const mc = (a, b, k, o = 1) => { const p = hx(a), q = hx(b); return `rgba(${p.map((v, i) => Math.round(mx(v, q[i], cl(k)))).join()},${o})`; };
const lg = (c, x0, y0, x1, y1, ...s) => { const g = c.createLinearGradient(x0, y0, x1, y1); s.forEach((v, i) => (Array.isArray(v) ? g.addColorStop(v[0], v[1]) : g.addColorStop(i / (s.length - 1), v))); return g; };
const fs = (c, f, s, w) => { if (f) { c.fillStyle = f; c.fill(); } if (s) { c.strokeStyle = s; c.lineWidth = w ?? 2; c.stroke(); } };
const ci = (c, x, y, r, f, s, w) => { c.beginPath(); c.arc(x, y, Math.max(0, r), 0, TAU); fs(c, f, s, w); };
const el = (c, x, y, a, b, rot, f, s, w) => { c.beginPath(); c.ellipse(x, y, Math.abs(a), Math.abs(b), rot, 0, TAU); fs(c, f, s, w); };
const pl = (c, p, f, s, w, open) => { c.beginPath(); p.forEach((q, i) => (i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1]))); if (!open) c.closePath(); fs(c, f, s, w); };
const re = (c, x, y, w, h, f) => { c.fillStyle = f; c.fillRect(x, y, w, h); };
const ln = (c, x0, y0, x1, y1, s, w) => { c.strokeStyle = s; c.lineWidth = w; c.beginPath(); c.moveTo(x0, y0); c.lineTo(x1, y1); c.stroke(); };
const op = (c, a, fn) => { if (a <= 0.003) return; c.save(); c.globalAlpha *= Math.min(1, a); fn(); c.restore(); };
const rn = (s, n, fn) => { const r = mulberry32(s); return Array.from({length: n}, (_, i) => fn(r, i)); };
const memo = {};
/** Lapisan pegun: dilukis sekali, diguna semula setiap frame. */
const st = (c, key, fn) => { if (!memo[key]) { const o = document.createElement('canvas'); o.width = W * 2; o.height = H * 2; const g = o.getContext('2d', {willReadFrequently: true}); g.scale(2, 2); g.lineJoin = 'round'; g.lineCap = 'round'; fn(g); memo[key] = o; } c.drawImage(memo[key], 0, 0, W, H); };
const hs = (x, y) => { const s = Math.sin(x * 127.1 + y * 311.7) * 43758.5453; return s - Math.floor(s); };

const SN = rn(3, 420, (r) => [r(), r(), r(), 1 + Math.floor(r() * 3)]);
const VP = [1010, 560], Q = (s, z, y) => [VP[0] + (s * 1000) / z, VP[1] - y / z];

const draw = (c, t) => {
st(c, 'bg', (g) => {
  re(g, 0, 0, W, H, lg(g, 0, 0, 0, 700, '#b9c6d3', '#dfe6ea', '#f6efe6'));
  for (let i = 0; i < 7; i++) { const x = 800 + i * 62, h = 30 + 46 * hs(i, 2); pl(g, [[x - 50, 560], [x - 50, 540 - h], [x, 505 - h], [x + 50, 540 - h], [x + 50, 560]], mc('#a7b4c0', '#c3cdd5', hs(i, 1))); pl(g, [[x - 54, 541 - h], [x, 503 - h], [x + 54, 541 - h], [x, 513 - h]], '#fff'); }
  pl(g, [Q(-1, 9, -330), Q(1, 9, -330), Q(1, 0.5, -330), Q(-1, 0.5, -330)], lg(g, 0, 600, 0, 1080, '#dbe3ea', '#f7fafc', '#c9d5e0'));
  for (const s of [-1, 1]) {
    pl(g, [Q(s, 9, -330), Q(s, 0.7, -330), Q(s, 0.7, 430), Q(s, 9, 430)], lg(g, VP[0], 0, s > 0 ? W : 0, 0, '#aab3ba', s > 0 ? '#6f7c87' : '#828d96'));
    for (let y = -330; y < 430; y += 34) { const a = Q(s, 9, y), b = Q(s, 0.7, y); ln(g, a[0], a[1], b[0], b[1], 'rgba(60,70,80,.32)', 1.6); }
    for (let i = 0; i < 400; i++) { const z = 9 / (1 + i * 0.03), y = -330 + 34 * Math.floor(hs(i, s) * 22), a = Q(s, z, y), b = Q(s, z, y + 34); ln(g, a[0], a[1], b[0], b[1], 'rgba(60,70,80,.3)', 1.5); }
    pl(g, [Q(s, 9, 430), Q(s, 0.7, 430), Q(s * 0.8, 0.7, 400), Q(s * 0.8, 9, 400)], '#4f5b66'); pl(g, [Q(s, 9, 560), Q(s, 0.7, 560), Q(s * 0.8, 0.7, 430), Q(s * 0.8, 9, 430)], '#fbfdff'); pl(g, [Q(s * 0.8, 9, 430), Q(s * 0.8, 0.7, 430), Q(s * 0.8, 0.7, 404), Q(s * 0.8, 9, 404)], '#d6e0e9');
    for (const [z0, z1] of s < 0 ? [[1.35, 1.02], [3.4, 2.7]] : [[2.1, 1.62], [5, 4]]) { const D = (z, y) => Q(s * 0.985, z, y), m = (z0 + z1) / 2; pl(g, [D(z0 * 1.1, -330), D(z1 * 0.92, -330), D(z1 * 0.92, 330), D(z0 * 1.1, 330)], '#5c646b'); pl(g, [D(z0, -310), D(z1, -310), D(z1, 250), D(z0, 250)], '#b3261f'); const mid = 2 / (1 / z0 + 1 / z1); ln(g, ...D(mid, -310), ...D(mid, 250), '#6b110f', 5 / z1); for (const q of [1.05, 0.95]) { const p = D(mid * q, -30); ci(g, p[0], p[1], 15 / z1, '#e3b04b'); ci(g, p[0], p[1], 7 / z1, '#8d5f1a'); } for (const q of [1.13, 0.9]) { const p = D(mid * q, 110), w = 52 / z1; pl(g, [[p[0], p[1] - w], [p[0] + w * 0.7, p[1]], [p[0], p[1] + w], [p[0] - w * 0.7, p[1]]], '#e8503a'); } pl(g, [D(z0 * 1.16, 300), D(z1 * 0.88, 300), Q(s * 0.78, z1 * 0.88, 290), Q(s * 0.78, z0 * 1.16, 290)], '#434d57'); pl(g, [D(z0 * 1.16, 395), D(z1 * 0.88, 395), Q(s * 0.78, z1 * 0.88, 312), Q(s * 0.78, z0 * 1.16, 312)], '#fff'); }
    for (let i = 0; i < 26; i++) { const p = Q(s * 0.94, 9 / (1 + i * 0.5), -322); el(g, p[0], p[1], 20 + i * 9, 6 + i * 2.2, 0, '#f4f8fb'); }
  }
  g.lineCap = 'round'; const br = (x, y, a, l, w) => { if (l < 14) return; const X = x + Math.cos(a) * l, Y = y + Math.sin(a) * l; ln(g, x, y, X, Y, '#4a4442', w); ln(g, x, y - w * 0.5, X, Y - w * 0.5, 'rgba(255,255,255,.8)', w * 0.35); br(X, Y, a - 0.35 - 0.2 * hs(x, y), l * 0.74, w * 0.66); br(X, Y, a + 0.32 + 0.2 * hs(y, x), l * 0.7, w * 0.6); }; br(1660, 150, -2.3, 130, 15);
});
for (let j = 0; j < 2; j++) for (let i = 0; i < 16; i++) { const q = fr(i / 16 + t * 2), x = [862, 1130][j] + q * 110 + 18 * Math.sin(q * 7 + j), y = 430 - q * 190; op(c, 0.38 * Math.sin(q * Math.PI), () => ci(c, x, y, 10 + q * 46, '#f5f3f1')); }
for (const [x, y, s, k] of SN) { const q = fr(y + k * t), z = 1.5 + s * 5; op(c, 0.92, () => ci(c, fr(x + 0.03 * wave(t, k, y) + 0.06 * q) * W, q * 1120 - 20, z, '#fff')); }
};

/** Salji turun di lorong bata kelabu berpintu merah. */
export const X0808HutongSnow: React.FC = () => {
  const t = useT(), ref = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => {
    const c = ref.current!.getContext('2d', {willReadFrequently: true})!;
    c.setTransform(2, 0, 0, 2, 0, 0); c.globalAlpha = 1; c.lineCap = 'round'; c.lineJoin = 'round';
    draw(c, t);
  }, [t]);
  return <canvas ref={ref} width={W * 2} height={H * 2} style={{width: W, height: H, display: 'block'}} />;
};
