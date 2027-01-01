// @ts-nocheck
import React, {useLayoutEffect, useRef} from 'react';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

const mx = (a, b, k) => a + (b - a) * k;
const fr = (x) => ((x % 1) + 1) % 1;
const rg = (c, x, y, r, ...s) => { const g = c.createRadialGradient(x, y, 0, x, y, r); s.forEach((v, i) => (Array.isArray(v) ? g.addColorStop(v[0], v[1]) : g.addColorStop(i / (s.length - 1), v))); return g; };
const fs = (c, f, s, w) => { if (f) { c.fillStyle = f; c.fill(); } if (s) { c.strokeStyle = s; c.lineWidth = w ?? 2; c.stroke(); } };
const ci = (c, x, y, r, f, s, w) => { c.beginPath(); c.arc(x, y, Math.max(0, r), 0, TAU); fs(c, f, s, w); };
const pl = (c, p, f, s, w, open) => { c.beginPath(); p.forEach((q, i) => (i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1]))); if (!open) c.closePath(); fs(c, f, s, w); };
const re = (c, x, y, w, h, f) => { c.fillStyle = f; c.fillRect(x, y, w, h); };
const op = (c, a, fn) => { if (a <= 0.003) return; c.save(); c.globalAlpha *= Math.min(1, a); fn(); c.restore(); };
const memo = {};
/** Lapisan pegun: dilukis sekali, diguna semula setiap frame. */
const st = (c, key, fn) => { if (!memo[key]) { const o = document.createElement('canvas'); o.width = W * 2; o.height = H * 2; const g = o.getContext('2d', {willReadFrequently: true}); g.scale(2, 2); g.lineJoin = 'round'; g.lineCap = 'round'; fn(g); memo[key] = o; } c.drawImage(memo[key], 0, 0, W, H); };
const spk = (c, n, seed, col, a = 0.06, r = 1.6) => { const q = mulberry32(seed); c.save(); c.fillStyle = col; for (let i = 0; i < n; i++) { c.globalAlpha = a * q(); const s = r * (0.4 + q()); c.fillRect(q() * W, q() * H, s, s); } c.restore(); };
const hs = (x, y) => { const s = Math.sin(x * 127.1 + y * 311.7) * 43758.5453; return s - Math.floor(s); };

const FR = (() => { const u = 30, o = []; for (const [y0, d] of [[56, 1], [1024, -1]]) { const p = [[-240, y0 + d * 5 * u]]; for (let i = 0; i < 14; i++) { const x = -240 + i * 6 * u * 1; for (const [a, b] of [[0, 5], [0, 0], [5, 0], [5, 4], [2, 4], [2, 2], [3, 2], [3, 3], [4, 3], [4, 1], [1, 1], [1, 5], [6, 5]]) p.push([x + a * u * 1, y0 + d * b * u]); } o.push(p); } return o; })();

const draw = (c, t) => {
st(c, 'bg', (g) => { re(g, 0, 0, W, H, rg(g, 960, 540, 1150, '#c4202a', '#92101d', '#4f0711')); for (let j = 0; j < 19; j++) for (let i = 0; i < 33; i++) { const x = i * 60 + (j % 2) * 30, y = j * 60; pl(g, [[x, y - 26], [x + 26, y], [x, y + 26], [x - 26, y]], null, 'rgba(255,190,120,.045)', 2); } spk(g, 7000, 3, '#300', 0.16, 2); });
for (const [k, p] of FR.entries()) { const q = p.map(([x, y]) => [x * 1 + 0, y]), L = []; let T = 0; q.forEach((a, i) => { if (i) T += Math.hypot(a[0] - q[i - 1][0], a[1] - q[i - 1][1]); L.push(T); }); const ext = [...q]; const per = 6 * 30, seg = (T / 14); for (let r = 0; r < 1; r++) { } const PP = []; for (let i = 0; i < 1; i++) PP.push(...ext); const X = PP.map(([x, y]) => [x, y]); const more = X.map(([x, y]) => [x, y]); const W2 = [...more]; c.lineCap = 'butt'; c.lineJoin = 'miter'; for (const [f, w, dy] of [['rgba(40,0,6,.5)', 15, 7], ['#7d4a10', 14, 0], ['#d9a038', 10, 0], ['#f6d27a', 4, -2]]) pl(c, W2.map(([x, y]) => [x, y + dy]), null, f, w, true); c.lineJoin = 'round'; c.lineCap = 'round';
  const at = (s) => { let i = 1; while (i < L.length - 1 && L[i] < s) i++; const u = (s - L[i - 1]) / (L[i] - L[i - 1] || 1); return [mx(q[i - 1][0], q[i][0], u), mx(q[i - 1][1], q[i][1], u)]; }; for (let e = 0; e < 5; e++) { const h = fr(e / 5 + t * (k ? -1 : 1) + k * 0.1) * T; for (let i = 0; i < 46; i++) { const s = h - (k ? -1 : 1) * i * 11; if (s < 0 || s > T) continue; const [x, y] = at(s), a = (1 - i / 46) ** 1.6; if (i % 3 === 0) ci(c, x, y, 34 * a + 6, rg(c, x, y, 34 * a + 6, `rgba(255,214,120,${0.3 * a})`, 'rgba(255,190,80,0)')); ci(c, x, y, 6.5 * a + 1, `rgba(255,250,225,${a})`); } } }
for (let i = 0; i < 50; i++) { const q = fr(hs(i, 1) + t), x = hs(i, 2) * W, y = 860 - q * 640; op(c, 0.5 * Math.sin(q * Math.PI), () => ci(c, x + 20 * wave(t, 1, hs(i, 3)), y, 1.3 + 2.6 * hs(i, 4), '#ffdc8a')); }
};

/** Cahaya emas berlari sepanjang jalur meander bersambung pada latar merah. */
export const X0951MeanderGoldTrace: React.FC = () => {
  const t = useT(), ref = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => {
    const c = ref.current!.getContext('2d', {willReadFrequently: true})!;
    c.setTransform(2, 0, 0, 2, 0, 0); c.globalAlpha = 1; c.lineCap = 'round'; c.lineJoin = 'round';
    draw(c, t);
  }, [t]);
  return <canvas ref={ref} width={W * 2} height={H * 2} style={{width: W, height: H, display: 'block'}} />;
};
