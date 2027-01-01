// @ts-nocheck
import React, {useLayoutEffect, useRef} from 'react';
import {H, TAU, useT, W, wave} from '../lib';

const cl = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const mx = (a, b, k) => a + (b - a) * k;
const hx = (s) => s[0] === 'r' ? s.match(/[\d.]+/g).slice(0, 3).map(Number) : s.length === 4 ? [1, 2, 3].map((i) => parseInt(s[i] + s[i], 16)) : [1, 3, 5].map((i) => parseInt(s.slice(i, i + 2), 16));
const mc = (a, b, k, o = 1) => { const p = hx(a), q = hx(b); return `rgba(${p.map((v, i) => Math.round(mx(v, q[i], cl(k)))).join()},${o})`; };
const sh = (h, k, o = 1) => (k < 0 ? mc(h, '#000000', -k, o) : mc(h, '#ffffff', k, o));
const lg = (c, x0, y0, x1, y1, ...s) => { const g = c.createLinearGradient(x0, y0, x1, y1); s.forEach((v, i) => (Array.isArray(v) ? g.addColorStop(v[0], v[1]) : g.addColorStop(i / (s.length - 1), v))); return g; };
const rg = (c, x, y, r, ...s) => { const g = c.createRadialGradient(x, y, 0, x, y, r); s.forEach((v, i) => (Array.isArray(v) ? g.addColorStop(v[0], v[1]) : g.addColorStop(i / (s.length - 1), v))); return g; };
const fs = (c, f, s, w) => { if (f) { c.fillStyle = f; c.fill(); } if (s) { c.strokeStyle = s; c.lineWidth = w ?? 2; c.stroke(); } };
const ci = (c, x, y, r, f, s, w) => { c.beginPath(); c.arc(x, y, Math.max(0, r), 0, TAU); fs(c, f, s, w); };
const pl = (c, p, f, s, w, open) => { c.beginPath(); p.forEach((q, i) => (i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1]))); if (!open) c.closePath(); fs(c, f, s, w); };
const re = (c, x, y, w, h, f) => { c.fillStyle = f; c.fillRect(x, y, w, h); };
const tr = (c, x, y, rot, sx, sy, fn) => { c.save(); c.translate(x, y); if (rot) c.rotate(rot); c.scale(sx, sy); fn(); c.restore(); };
const spi = (c, x, y, r, turns, dir, s, w, a0 = 0) => { c.beginPath(); const n = Math.ceil(turns * 22); for (let i = 0; i <= n; i++) { const k = i / n, a = a0 + dir * k * turns * TAU, q = r * (1 - k * 0.92); c.lineTo(x + Math.cos(a) * q, y + Math.sin(a) * q); } c.strokeStyle = s; c.lineWidth = w; c.stroke(); };
/** Awan keberuntungan: tiga cuping berlingkar atas ekor mendatar. */
const ruyi = (c, x, y, s, f, line, w = 3, flip = 1) => tr(c, x, y, 0, s * flip, s, () => { c.beginPath(); c.arc(-62, -12, 34, 0, TAU); c.arc(0, -36, 48, 0, TAU); c.arc(66, -14, 38, 0, TAU); c.roundRect(-150, 0, 330, 24, 12); fs(c, f); if (line) { c.lineCap = 'round'; spi(c, -62, -12, 24, 1.5, 1, line, w / s, 2.6); spi(c, 0, -36, 36, 1.8, -1, line, w / s, 0.9); spi(c, 66, -14, 27, 1.6, -1, line, w / s, 0.6); } });
const shad = (c, x, y, a, b, f = '60,30,20', o = 0.45) => { c.save(); c.translate(x, y); c.scale(1, b / a); ci(c, 0, 0, a, rg(c, 0, 0, a, `rgba(${f},${o})`, [0.5, `rgba(${f},${o * 0.5})`], `rgba(${f},0)`)); c.restore(); };



const draw = (c, t) => {
const wv = (y0, P, ph) => { const q = [[-20, H + 20]]; for (let x = -20; x <= W + 20; x += 16) { let y = y0; for (const [a, k, p] of P) y -= a * Math.sin((x / W) * TAU * k + p + ph); q.push([x, y]); } q.push([W + 20, H + 20]); return q; }, mxx = 46 * wave(t, 1), my = 20 * wave(t, 1, 0.25); re(c, 0, 0, W, H, lg(c, 0, 200, 0, 900, '#ffe9a8', '#ffc65e')); for (let i = 0; i < 24; i++) { const a = (i / 24) * TAU + (TAU / 24) * 2 * t; pl(c, [[960 + mxx * -0.5, 560], [960 + 900 * Math.cos(a), 560 + 900 * Math.sin(a)], [960 + 900 * Math.cos(a + TAU / 48), 560 + 900 * Math.sin(a + TAU / 48)]], 'rgba(255,246,200,.45)'); } ci(c, 960 - mxx * 0.5, 545 + 14 * wave(t, 1, 0.1), 118, '#fff8dc'); ci(c, 960 - mxx * 0.5, 545 + 14 * wave(t, 1, 0.1), 88, '#ff9a3c');
const hill = (y, P, f, s, d, ph) => { c.save(); c.shadowColor = s; c.shadowBlur = 40; c.shadowOffsetY = -14; c.translate(mxx * d, my * d); c.scale(1.08, 1); c.translate(-70, 0); pl(c, wv(y, P, ph), f); c.restore(); }; hill(700, [[46, 2, 0.4], [22, 5, 1]], '#ffb04a', 'rgba(190,70,10,.45)', -0.2, 0.12 * wave(t, 1, 0.3)); hill(770, [[40, 3, 2], [16, 6, 0]], '#f9843a', 'rgba(170,40,10,.5)', 0.1, 0.14 * wave(t, 1, 0.6)); hill(830, [[34, 2, 4], [18, 4, 2]], '#ee5a34', 'rgba(140,20,10,.5)', 0.35, 0.16 * wave(t, 1)); tr(c, 760 + mxx * 0.2, 470, 0, 0.55, 0.55, () => ruyi(c, 0, 0, 1, '#fff0c4', '#f9a04a', 4)); tr(c, 1190 - mxx * 0.3, 400, 0, 0.42, 0.42, () => ruyi(c, 0, 0, 1, '#fff0c4', '#f9a04a', 4));
const L = [['#f8953c', 400, 0.3, 7], ['#f0703a', 448, 0.55, 8], ['#e24a34', 500, 0.85, 9], ['#c92c2e', 556, 1.2, 10], ['#a51826', 618, 1.6, 11]]; L.forEach(([f, r, d, n], i) => { const x = 960 + mxx * d, y = 540 + my * d, P = (g) => { g.beginPath(); g.rect(-300, -300, W + 600, H + 600); for (let k = 0; k <= 260; k++) { const a = -(k / 260) * TAU, R = r + 13 * Math.sin(n * a + i * 1.3 + 0.5 * wave(t, 1, i / 5)) + 7 * Math.sin((n - 4) * a + i); k ? g.lineTo(x + R * Math.cos(a), y + R * Math.sin(a) * 0.86) : g.moveTo(x + R, y); } g.closePath(); }; c.save(); c.shadowColor = 'rgba(70,0,10,.6)'; c.shadowBlur = 50; c.shadowOffsetX = 6; c.shadowOffsetY = 20; P(c); c.fillStyle = lg(c, 0, 0, 0, H, sh(f, 0.06), f, sh(f, -0.1)); c.fill('evenodd'); c.restore(); P(c); c.strokeStyle = 'rgba(255,235,200,.35)'; c.lineWidth = 2.5; c.stroke(); });
for (const [x, y, s, d] of [[210, 250, 0.9, 1.9], [1720, 300, 0.75, 1.9], [250, 860, 0.7, 2.1], [1690, 840, 0.95, 2.1]]) { const X = x + mxx * d * 0.7, Y = y + my * d * 0.7; shad(c, X + 8, Y + 30 * s, 150 * s, 50 * s, '50,0,8', 0.5); tr(c, X, Y, 0, s, s, () => ruyi(c, 0, 0, 1, '#d8383a', '#f4bc62', 5)); }
};

/** Kotak kertas berlapis dengan bukaan bulat mendedahkan bukit, lapisan beralih parallax. */
export const X0963LayeredCircleDepth: React.FC = () => {
  const t = useT(), ref = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => {
    const c = ref.current!.getContext('2d', {willReadFrequently: true})!;
    c.setTransform(2, 0, 0, 2, 0, 0); c.globalAlpha = 1; c.lineCap = 'round'; c.lineJoin = 'round';
    draw(c, t);
  }, [t]);
  return <canvas ref={ref} width={W * 2} height={H * 2} style={{width: W, height: H, display: 'block'}} />;
};
