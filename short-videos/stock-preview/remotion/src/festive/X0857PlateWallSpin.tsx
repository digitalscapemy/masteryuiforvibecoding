// @ts-nocheck
import React, {useLayoutEffect, useRef} from 'react';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

const mx = (a, b, k) => a + (b - a) * k;
const fs = (c, f, s, w) => { if (f) { c.fillStyle = f; c.fill(); } if (s) { c.strokeStyle = s; c.lineWidth = w ?? 2; c.stroke(); } };
const ci = (c, x, y, r, f, s, w) => { c.beginPath(); c.arc(x, y, Math.max(0, r), 0, TAU); fs(c, f, s, w); };
const el = (c, x, y, a, b, rot, f, s, w) => { c.beginPath(); c.ellipse(x, y, Math.abs(a), Math.abs(b), rot, 0, TAU); fs(c, f, s, w); };
const pl = (c, p, f, s, w, open) => { c.beginPath(); p.forEach((q, i) => (i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1]))); if (!open) c.closePath(); fs(c, f, s, w); };
const pa = (c, d, f, s, w) => { const p = new Path2D(d); if (f) { c.fillStyle = f; c.fill(p); } if (s) { c.strokeStyle = s; c.lineWidth = w ?? 2; c.stroke(p); } };
const re = (c, x, y, w, h, f) => { c.fillStyle = f; c.fillRect(x, y, w, h); };
const tr = (c, x, y, rot, sx, sy, fn) => { c.save(); c.translate(x, y); if (rot) c.rotate(rot); c.scale(sx, sy); fn(); c.restore(); };
const memo = {};
/** Lapisan pegun: dilukis sekali, diguna semula setiap frame. */
const st = (c, key, fn) => { if (!memo[key]) { const o = document.createElement('canvas'); o.width = W * 2; o.height = H * 2; const g = o.getContext('2d', {willReadFrequently: true}); g.scale(2, 2); g.lineJoin = 'round'; g.lineCap = 'round'; fn(g); memo[key] = o; } c.drawImage(memo[key], 0, 0, W, H); };
const spk = (c, n, seed, col, a = 0.06, r = 1.6) => { const q = mulberry32(seed); c.save(); c.fillStyle = col; for (let i = 0; i < n; i++) { c.globalAlpha = a * q(); const s = r * (0.4 + q()); c.fillRect(q() * W, q() * H, s, s); } c.restore(); };
const spi = (c, x, y, r, turns, dir, s, w, a0 = 0) => { c.beginPath(); const n = Math.ceil(turns * 22); for (let i = 0; i <= n; i++) { const k = i / n, a = a0 + dir * k * turns * TAU, q = r * (1 - k * 0.92); c.lineTo(x + Math.cos(a) * q, y + Math.sin(a) * q); } c.strokeStyle = s; c.lineWidth = w; c.stroke(); };
const arcP = (x, y, a, b, t0, t1, n = 30) => Array.from({length: n + 1}, (_, i) => { const q = mx(t0, t1, i / n); return [x + Math.cos(q) * a, y + Math.sin(q) * b]; });
/** Kanvas luar sekali lukis, saiz w x h (2x). */
const oc = (key, w, h, fn) => { if (!memo[key]) { const o = document.createElement('canvas'); o.width = w * 2; o.height = h * 2; const g = o.getContext('2d', {willReadFrequently: true}); g.scale(2, 2); g.lineCap = 'round'; g.lineJoin = 'round'; fn(g); memo[key] = o; } return memo[key]; };

const PT = ['#1f4aa8', '#d23a32', '#1e7f72', '#e0982c'];
const plate = (i) => oc('pl' + i, 300, 300, (g) => { g.translate(150, 150); const a = PT[i % 4], b = PT[(i * 2 + 1) % 4], n = [12, 8, 16, 10, 6, 14, 9, 12, 18][i]; ci(g, 0, 0, 138, '#fbf8f0'); ci(g, 0, 0, 134, null, a, 6); ci(g, 0, 0, 92, null, a, 3.5); ci(g, 0, 0, 86, null, b, 2); for (let q = 0; q < n; q++) { g.save(); g.rotate((q / n) * TAU); const w = (TAU * 112) / n; if (i % 3 === 0) { el(g, 112, 0, 15, w * 0.36, 0, a); ci(g, 112, 0, 5, '#fbf8f0'); } else if (i % 3 === 1) { pa(g, `M98 ${-w * 0.38} L126 0 L98 ${w * 0.38} Z`, a); ci(g, 122, w * 0.5, 5, b); } else { spi(g, 112, 0, Math.min(15, w * 0.42), 1.4, 1, a, 4); } g.restore(); } const m = [8, 6, 5, 8, 12, 7, 10, 6, 8][i]; for (const [r, f, o, rx] of [[54, b, 0, 27], [34, a, 0.5, 19]]) for (let q = 0; q < m; q++) { const k = ((q + o) / m) * TAU; if (i % 2) el(g, Math.cos(k) * r, Math.sin(k) * r, rx, 11, k, f); else { pa(g, `M${Math.cos(k) * (r - rx)} ${Math.sin(k) * (r - rx)} Q${Math.cos(k + 0.35) * r} ${Math.sin(k + 0.35) * r} ${Math.cos(k) * (r + rx)} ${Math.sin(k) * (r + rx)} Q${Math.cos(k - 0.35) * r} ${Math.sin(k - 0.35) * r} ${Math.cos(k) * (r - rx)} ${Math.sin(k) * (r - rx)}`, f); } } ci(g, 0, 0, 15, a); ci(g, 0, 0, 7, '#fbf8f0'); });

const draw = (c, t) => {
st(c, 'bg', (g) => { re(g, 0, 0, W, H, '#ef8a6f'); for (let i = 0; i < 20; i++) re(g, i * 96, 0, 48, H, 'rgba(255,255,255,.05)'); spk(g, 9000, 4, '#7a2a1a', 0.12, 2); });
for (let j = 0; j < 3; j++) for (let i = 0; i < 3; i++) { const k = j * 3 + i, x = 905 + i * 335, y = 210 + j * 330, ph = (i + j) / 9, e = TAU * (t + 0.16 * wave(t, 2, ph) * 1) * (k % 2 ? 1 : -1), s = 1.04 + 0.05 * wave(t, 2, ph + 0.2), P = plate(k); ci(c, x + 14, y + 20, 146 * s, 'rgba(120,35,20,.32)'); tr(c, x, y, e, s, s, () => c.drawImage(P, -150, -150, 300, 300)); c.save(); c.translate(x, y); c.scale(s, s); ci(c, 0, 0, 96, null, 'rgba(60,70,110,.16)', 9); pl(c, [...arcP(0, 0, 130, 130, -2.5, -1.5, 14), ...arcP(0, 0, 100, 100, -1.5, -2.5, 14)], 'rgba(255,255,255,.6)'); c.restore(); }
};

/** Sembilan pinggan porselin berbeza corak berpusing bergilir di dinding. */
export const X0857PlateWallSpin: React.FC = () => {
  const t = useT(), ref = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => {
    const c = ref.current!.getContext('2d', {willReadFrequently: true})!;
    c.setTransform(2, 0, 0, 2, 0, 0); c.globalAlpha = 1; c.lineCap = 'round'; c.lineJoin = 'round';
    draw(c, t);
  }, [t]);
  return <canvas ref={ref} width={W * 2} height={H * 2} style={{width: W, height: H, display: 'block'}} />;
};
