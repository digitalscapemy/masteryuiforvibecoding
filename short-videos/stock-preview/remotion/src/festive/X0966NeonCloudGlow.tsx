// @ts-nocheck
import React, {useLayoutEffect, useRef} from 'react';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

const cl = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const mx = (a, b, k) => a + (b - a) * k;
const sm = (a, b, x) => { const k = cl((x - a) / (b - a)); return k * k * (3 - 2 * k); };
const fr = (x) => ((x % 1) + 1) % 1;
const hx = (s) => s[0] === 'r' ? s.match(/[\d.]+/g).slice(0, 3).map(Number) : s.length === 4 ? [1, 2, 3].map((i) => parseInt(s[i] + s[i], 16)) : [1, 3, 5].map((i) => parseInt(s.slice(i, i + 2), 16));
const mc = (a, b, k, o = 1) => { const p = hx(a), q = hx(b); return `rgba(${p.map((v, i) => Math.round(mx(v, q[i], cl(k)))).join()},${o})`; };
const lg = (c, x0, y0, x1, y1, ...s) => { const g = c.createLinearGradient(x0, y0, x1, y1); s.forEach((v, i) => (Array.isArray(v) ? g.addColorStop(v[0], v[1]) : g.addColorStop(i / (s.length - 1), v))); return g; };
const rg = (c, x, y, r, ...s) => { const g = c.createRadialGradient(x, y, 0, x, y, r); s.forEach((v, i) => (Array.isArray(v) ? g.addColorStop(v[0], v[1]) : g.addColorStop(i / (s.length - 1), v))); return g; };
const fs = (c, f, s, w) => { if (f) { c.fillStyle = f; c.fill(); } if (s) { c.strokeStyle = s; c.lineWidth = w ?? 2; c.stroke(); } };
const ci = (c, x, y, r, f, s, w) => { c.beginPath(); c.arc(x, y, Math.max(0, r), 0, TAU); fs(c, f, s, w); };
const pl = (c, p, f, s, w, open) => { c.beginPath(); p.forEach((q, i) => (i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1]))); if (!open) c.closePath(); fs(c, f, s, w); };
const rr = (c, x, y, w, h, r, f, s, lw) => { c.beginPath(); c.roundRect(x, y, w, h, r); fs(c, f, s, lw); };
const re = (c, x, y, w, h, f) => { c.fillStyle = f; c.fillRect(x, y, w, h); };
const op = (c, a, fn) => { if (a <= 0.003) return; c.save(); c.globalAlpha *= Math.min(1, a); fn(); c.restore(); };
const memo = {};
/** Lapisan pegun: dilukis sekali, diguna semula setiap frame. */
const st = (c, key, fn) => { if (!memo[key]) { const o = document.createElement('canvas'); o.width = W * 2; o.height = H * 2; const g = o.getContext('2d', {willReadFrequently: true}); g.scale(2, 2); g.lineJoin = 'round'; g.lineCap = 'round'; fn(g); memo[key] = o; } c.drawImage(memo[key], 0, 0, W, H); };
const spk = (c, n, seed, col, a = 0.06, r = 1.6) => { const q = mulberry32(seed); c.save(); c.fillStyle = col; for (let i = 0; i < n; i++) { c.globalAlpha = a * q(); const s = r * (0.4 + q()); c.fillRect(q() * W, q() * H, s, s); } c.restore(); };
const hs = (x, y) => { const s = Math.sin(x * 127.1 + y * 311.7) * 43758.5453; return s - Math.floor(s); };

const sp = (x, y, r, n, d, a0) => { const o = []; for (let i = 0; i <= 50; i++) { const v = i / 50, a = a0 + d * v * n * TAU, q = r * (1 - 0.8 * v); o.push([x + q * Math.cos(a), y + q * Math.sin(a)]); } return o; }, T = [[0, [...sp(700, 430, 92, 1.35, -1, -0.75)].reverse().concat(Array.from({length: 12}, (_, i) => { const a = Math.PI * (0.98 + (i / 11) * 0.9); return [955 + 168 * Math.cos(a), 345 + 158 * Math.sin(a)]; })).concat(sp(1210, 415, 104, 1.4, 1, 3.9))], [1, [[560, 560], [1060, 560], ...Array.from({length: 9}, (_, i) => [1060 + 46 * Math.sin((i / 8) * Math.PI), 606 - 46 * Math.cos((i / 8) * Math.PI)]), [800, 652]]], [2, [[1190, 560], [1390, 560]]], [1, sp(955, 360, 92, 1.5, 1, 2.6)], [2, [[640, 606], [940, 606]]], [0, [[880, 700], [1180, 700], ...Array.from({length: 7}, (_, i) => [1180 + 24 * Math.sin((i / 6) * Math.PI), 676 + 24 * Math.cos((i / 6) * Math.PI)])]]];

const draw = (c, t) => {
st(c, 'bg', (g) => { re(g, 0, 0, W, H, '#150a14'); for (let j = 0; j < 23; j++) for (let i = -1; i < 17; i++) { const x = i * 122 + (j % 2) * 61, y = j * 48, v = hs(i, j); rr(g, x + 2, y + 2, 117, 43, 4, mc('#2c1626', '#452236', v)); re(g, x + 4, y + 3, 113, 3, 'rgba(255,190,210,.07)'); re(g, x + 4, y + 40, 113, 4, 'rgba(0,0,0,.3)'); } spk(g, 9000, 5, '#000', 0.25, 2.2); }); const COL = ['#ff4f8a', '#ffc24a', '#ff6a5a'], on = T.map((_, i) => { const u = fr(t + 0.55 - i * 0.035), b = sm(0.03, 0.05, u) * (1 - sm(0.9, 0.93, u)), fk = u < 0.13 && u > 0.05 ? (Math.sin(u * 420) > -0.2 ? 1 : 0.25) : 1; return b * fk * (0.94 + 0.06 * wave(t, 8, i / 6)); }); const tot = on.reduce((a, b) => a + b, 0) / 6; for (const [x, y, r, f] of [[760, 460, 760, '255,70,130'], [1180, 520, 760, '255,120,80'], [950, 620, 800, '255,180,70']]) ci(c, x, y, r, rg(c, x, y, r, `rgba(${f},${0.34 * tot})`, `rgba(${f},${0.1 * tot})`, `rgba(${f},0)`)); c.lineJoin = 'round';
T.forEach(([k, P], i) => { const o = on[i], f = COL[k], Q = P.map(([x, y]) => [x + 12, y + 20]); pl(c, Q, null, 'rgba(0,0,0,.5)', 16, true); for (const [w, a] of [[74, 0.07], [50, 0.11], [32, 0.2]]) pl(c, P, null, mc(f, '#000', 0, a * o), w, true); pl(c, P, null, mc('#4a3340', f, o), 15, true); pl(c, P, null, mc('#6b5260', '#fff4ec', o), 6, true); for (const e of [P[0], P[P.length - 1]]) { ci(c, e[0], e[1], 11, '#2a1a22', '#120a0e', 3); } });
re(c, 0, 880, W, 200, lg(c, 0, 880, 0, H, 'rgba(10,4,10,0)', `rgba(10,4,10,.75)`)); for (let i = 0; i < 26; i++) { const q = fr(hs(i, 1) + t), x = 240 + 1440 * hs(i, 2); op(c, 0.35 * tot * Math.sin(q * Math.PI), () => ci(c, x + 20 * wave(t, 1, hs(i, 3)), 960 - q * 820, 2 + 3 * hs(i, 4), '#ffb6c4')); }
};

/** Awan berlingkar tiub neon menyala berperingkat di dinding bata gelap. */
export const X0966NeonCloudGlow: React.FC = () => {
  const t = useT(), ref = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => {
    const c = ref.current!.getContext('2d', {willReadFrequently: true})!;
    c.setTransform(2, 0, 0, 2, 0, 0); c.globalAlpha = 1; c.lineCap = 'round'; c.lineJoin = 'round';
    draw(c, t);
  }, [t]);
  return <canvas ref={ref} width={W * 2} height={H * 2} style={{width: W, height: H, display: 'block'}} />;
};
