// @ts-nocheck
import React, {useLayoutEffect, useRef} from 'react';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

const cl = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const mx = (a, b, k) => a + (b - a) * k;
const sm = (a, b, x) => { const k = cl((x - a) / (b - a)); return k * k * (3 - 2 * k); };
const fr = (x) => ((x % 1) + 1) % 1;
const hd = (t, a, b, d, e) => sm(a, b, t) * (1 - sm(d, e, t));
const hx = (s) => s[0] === 'r' ? s.match(/[\d.]+/g).slice(0, 3).map(Number) : [1, 3, 5].map((i) => parseInt(s.slice(i, i + 2), 16));
const mc = (a, b, k, o = 1) => { const p = hx(a), q = hx(b); return `rgba(${p.map((v, i) => Math.round(mx(v, q[i], cl(k)))).join()},${o})`; };
const lg = (c, x0, y0, x1, y1, ...s) => { const g = c.createLinearGradient(x0, y0, x1, y1); s.forEach((v, i) => (Array.isArray(v) ? g.addColorStop(v[0], v[1]) : g.addColorStop(i / (s.length - 1), v))); return g; };
const rg = (c, x, y, r, ...s) => { const g = c.createRadialGradient(x, y, 0, x, y, r); s.forEach((v, i) => (Array.isArray(v) ? g.addColorStop(v[0], v[1]) : g.addColorStop(i / (s.length - 1), v))); return g; };
const fs = (c, f, s, w) => { if (f) { c.fillStyle = f; c.fill(); } if (s) { c.strokeStyle = s; c.lineWidth = w ?? 2; c.stroke(); } };
const ci = (c, x, y, r, f, s, w) => { c.beginPath(); c.arc(x, y, Math.max(0, r), 0, TAU); fs(c, f, s, w); };
const el = (c, x, y, a, b, rot, f, s, w) => { c.beginPath(); c.ellipse(x, y, Math.abs(a), Math.abs(b), rot, 0, TAU); fs(c, f, s, w); };
const pl = (c, p, f, s, w, open) => { c.beginPath(); p.forEach((q, i) => (i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1]))); if (!open) c.closePath(); fs(c, f, s, w); };
const re = (c, x, y, w, h, f) => { c.fillStyle = f; c.fillRect(x, y, w, h); };
const tr = (c, x, y, rot, sx, sy, fn) => { c.save(); c.translate(x, y); if (rot) c.rotate(rot); c.scale(sx, sy); fn(); c.restore(); };
const op = (c, a, fn) => { if (a <= 0.003) return; c.save(); c.globalAlpha *= Math.min(1, a); fn(); c.restore(); };
const cp = (c, shape, fn) => { c.save(); c.beginPath(); shape(); c.clip(); fn(); c.restore(); };
const memo = {};
/** Lapisan pegun: dilukis sekali, diguna semula setiap frame. */
const st = (c, key, fn) => { if (!memo[key]) { const o = document.createElement('canvas'); o.width = W * 2; o.height = H * 2; const g = o.getContext('2d', {willReadFrequently: true}); g.scale(2, 2); g.lineJoin = 'round'; g.lineCap = 'round'; fn(g); memo[key] = o; } c.drawImage(memo[key], 0, 0, W, H); };
const spk = (c, n, seed, col, a = 0.06, r = 1.6) => { const q = mulberry32(seed); c.save(); c.fillStyle = col; for (let i = 0; i < n; i++) { c.globalAlpha = a * q(); const s = r * (0.4 + q()); c.fillRect(q() * W, q() * H, s, s); } c.restore(); };
const hs = (x, y) => { const s = Math.sin(x * 127.1 + y * 311.7) * 43758.5453; return s - Math.floor(s); };
/** Kamera 3D: [x,y,z] y ke atas -> [sx, sy, kedalaman]. */
const cam = (yaw, pitch, dist, f = 1500, cx = 960, cy = 540) => { const a = Math.cos(yaw), b = Math.sin(yaw), p = Math.cos(pitch), q = Math.sin(pitch); return (v) => { const x = v[0] * a - v[2] * b, z0 = v[0] * b + v[2] * a, y = v[1] * p - z0 * q, z = v[1] * q + z0 * p, d = Math.max(1, dist - z); return [cx + (x * f) / d, cy - (y * f) / d, d, x, y, z]; }; };
const blos = (c, x, y, r, rot, f, mid = '#ffd35a', n = 5) => tr(c, x, y, rot, r, r, () => { for (let i = 0; i < n; i++) { const a = (i / n) * TAU; el(c, Math.cos(a) * 0.55, Math.sin(a) * 0.55, 0.5, 0.42, a, f); } ci(c, 0, 0, 0.2, mid); });

const K = cam(0, 0.0, 22, 1750, 960, 600);

const draw = (c, t) => {
const o = 0.06 + 0.94 * hd(t, 0.05, 0.42, 0.62, 0.97), A = o * 1.08;
re(c, 0, 0, W, H, '#3b0708');
cp(c, () => c.rect(440, 110, 1040, 880), () => { re(c, 400, 60, 1120, 980, rg(c, 960, 560, 780, '#fffdf0', '#ffe9a6', '#ffb946', '#c9621a')); tr(c, 960, 560, TAU * t / 12, 1, 1, () => { for (let i = 0; i < 12; i++) { c.rotate(TAU / 12); pl(c, [[0, 0], [1100, -70], [1100, 90]], 'rgba(255,255,225,.28)'); } }); for (let i = 0; i < 70; i++) { const q = fr(hs(i, 1) + t * (1 + (i % 2))); op(c, Math.sin(q * Math.PI), () => ci(c, 440 + hs(i, 2) * 1040 + 30 * wave(t, 1, hs(i, 3)), 1000 - q * 880, 2 + 4 * hs(i, 4), '#fff6cf')); } });
pl(c, [[440, 985], [1480, 985], [1800, 1080], [120, 1080]], lg(c, 0, 985, 0, 1080, mc('#5a1410', '#ffd774', o), mc('#3a0a0a', '#a5531c', o)));
for (const s of [-1, 1]) {
  const hx0 = s * 6.5, L = (u, v, e = 0) => { const a = A, d = u * 6.48; return K([hx0 - s * (d * Math.cos(a)) + s * 0 + Math.sin(a) * 0 * e, v, d * Math.sin(a) + e]); };
  const q = [L(0, -4.85), L(1, -4.85), L(1, 6.2), L(0, 6.2)]; pl(c, q, lg(c, q[0][0], 0, q[1][0], 0, mc('#8c1512', '#5d0b0c', o), mc('#c22a1e', '#8e1b14', o)));
  const e2 = [L(1, -4.85), L(1, -4.85, 0.35), L(1, 6.2, 0.35), L(1, 6.2)]; pl(c, e2, mc('#e0563a', '#ffd98a', o));
  for (let j = 0; j < 9; j++) for (let i = 0; i < 5; i++) { const p = L(0.12 + i * 0.185, -4 + j * 1.13), r = 19 * 22 / p[2], sq = Math.max(0.28, Math.cos(A)); el(c, p[0] + 5, p[1] + 8, r * sq, r, 0, 'rgba(40,0,0,.45)'); el(c, p[0], p[1], r * sq, r, 0, '#9a5d12'); el(c, p[0], p[1], r * 0.86 * sq, r * 0.86, 0, '#e5a935'); el(c, p[0] - r * 0.25 * sq, p[1] - r * 0.3, r * 0.4 * sq, r * 0.34, 0, '#fff0b8'); }
  const m = L(0.86, 0.35), sq = Math.max(0.3, Math.cos(A)); el(c, m[0], m[1] + 62, 46 * sq, 50, 0, null, '#d79a2c', 13);
}
st(c, 'fr', (g) => {
  const f = (x, y, w, h) => { re(g, x, y, w, h, lg(g, x, y, x + w, y + h, '#c9301f', '#8c1413', '#5d0a0d')); };
  f(0, 0, W, 110); f(0, 110, 440, 970); f(1480, 110, 440, 970); g.lineWidth = 10; g.strokeStyle = '#e3aa3c'; g.strokeRect(440, 110, 1040, 880); g.lineWidth = 3; g.strokeRect(422, 92, 1076, 930);
  for (let i = 0; i < 4; i++) { const x = 640 + i * 213; g.save(); g.translate(x, 54); g.scale(1, 0.82); ci(g, 0, 0, 40, '#e8b23f'); ci(g, 0, 0, 30, '#1f6a5b'); blos(g, 0, 0, 24, 0.3, '#f3cf6a', '#c9301f', 6); g.restore(); }
  for (const x of [30, 1510]) for (const y of [150, 590]) { g.lineWidth = 5; g.strokeStyle = '#d99b30'; g.strokeRect(x, y, 380, 390); g.lineWidth = 2; g.strokeRect(x + 16, y + 16, 348, 358); }
  spk(g, 6000, 7, '#200', 0.16, 2.2);
});
pl(c, [[0, 1080], [0, 1010], [300, 1010], [440, 990], [1480, 990], [1620, 1010], [1920, 1010], [1920, 1080]], 'rgba(0,0,0,0)');
op(c, o * 0.75, () => re(c, 0, 0, W, H, rg(c, 960, 560, 1100, 'rgba(255,225,140,.5)', 'rgba(255,170,70,.16)', 'rgba(255,140,50,0)')));
};

/** Dua daun pintu merah berpaku emas terbuka, cahaya melimpah. */
export const X0809StuddedGateOpen: React.FC = () => {
  const t = useT(), ref = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => {
    const c = ref.current!.getContext('2d', {willReadFrequently: true})!;
    c.setTransform(2, 0, 0, 2, 0, 0); c.globalAlpha = 1; c.lineCap = 'round'; c.lineJoin = 'round';
    draw(c, t);
  }, [t]);
  return <canvas ref={ref} width={W * 2} height={H * 2} style={{width: W, height: H, display: 'block'}} />;
};
