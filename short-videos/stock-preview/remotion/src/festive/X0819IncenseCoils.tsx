// @ts-nocheck
import React, {useLayoutEffect, useRef} from 'react';
import {H, TAU, useT, W, wave} from '../lib';

const cl = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const mx = (a, b, k) => a + (b - a) * k;
const hx = (s) => s[0] === 'r' ? s.match(/[\d.]+/g).slice(0, 3).map(Number) : [1, 3, 5].map((i) => parseInt(s.slice(i, i + 2), 16));
const mc = (a, b, k, o = 1) => { const p = hx(a), q = hx(b); return `rgba(${p.map((v, i) => Math.round(mx(v, q[i], cl(k)))).join()},${o})`; };
const lg = (c, x0, y0, x1, y1, ...s) => { const g = c.createLinearGradient(x0, y0, x1, y1); s.forEach((v, i) => (Array.isArray(v) ? g.addColorStop(v[0], v[1]) : g.addColorStop(i / (s.length - 1), v))); return g; };
const rg = (c, x, y, r, ...s) => { const g = c.createRadialGradient(x, y, 0, x, y, r); s.forEach((v, i) => (Array.isArray(v) ? g.addColorStop(v[0], v[1]) : g.addColorStop(i / (s.length - 1), v))); return g; };
const fs = (c, f, s, w) => { if (f) { c.fillStyle = f; c.fill(); } if (s) { c.strokeStyle = s; c.lineWidth = w ?? 2; c.stroke(); } };
const ci = (c, x, y, r, f, s, w) => { c.beginPath(); c.arc(x, y, Math.max(0, r), 0, TAU); fs(c, f, s, w); };
const pl = (c, p, f, s, w, open) => { c.beginPath(); p.forEach((q, i) => (i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1]))); if (!open) c.closePath(); fs(c, f, s, w); };
const re = (c, x, y, w, h, f) => { c.fillStyle = f; c.fillRect(x, y, w, h); };
const ln = (c, x0, y0, x1, y1, s, w) => { c.strokeStyle = s; c.lineWidth = w; c.beginPath(); c.moveTo(x0, y0); c.lineTo(x1, y1); c.stroke(); };
const op = (c, a, fn) => { if (a <= 0.003) return; c.save(); c.globalAlpha *= Math.min(1, a); fn(); c.restore(); };
const memo = {};
/** Lapisan pegun: dilukis sekali, diguna semula setiap frame. */
const st = (c, key, fn) => { if (!memo[key]) { const o = document.createElement('canvas'); o.width = W * 2; o.height = H * 2; const g = o.getContext('2d', {willReadFrequently: true}); g.scale(2, 2); g.lineJoin = 'round'; g.lineCap = 'round'; fn(g); memo[key] = o; } c.drawImage(memo[key], 0, 0, W, H); };

const CO = [[1380, 560, 1, 0], [1010, 380, 0.66, 0.3], [1700, 300, 0.62, 0.6], [1230, 210, 0.42, 0.15], [1530, 170, 0.36, 0.8]];

const draw = (c, t) => {
st(c, 'bg', (g) => { re(g, 0, 0, W, H, rg(g, 1300, 60, 1500, '#7a2c19', '#3a130f', '#140707')); for (let i = -7; i < 9; i++) pl(g, [[1300 + i * 60, -20], [1300 + i * 60 + 22, -20], [1300 + i * 330 + 90, 480], [1300 + i * 330, 480]], lg(g, 0, 0, 0, 480, 'rgba(150,50,28,.55)', 'rgba(90,25,18,0)')); for (let j = 0; j < 4; j++) re(g, 0, 30 + j * j * 34, W, 12 + j * 7, lg(g, 0, 0, W, 0, 'rgba(70,20,12,0)', 'rgba(170,70,30,.45)', 'rgba(70,20,12,.2)')); });
for (let i = 0; i < 3; i++) op(c, 0.5 + 0.2 * wave(t, 1, i / 3), () => pl(c, [[1500 + i * 130, -20], [1590 + i * 130, -20], [900 + i * 260, 1100], [520 + i * 230, 1100]], lg(c, 0, 0, 0, 1080, 'rgba(255,190,110,.24)', 'rgba(255,170,90,0)')));
const smoke = (x, y, s, ph, n) => { for (let j = 0; j < n; j++) { const p = []; for (let i = 0; i <= 34; i++) { const k = i / 34, a = 90 * s * k ** 1.3; p.push([x + a * Math.sin(k * 7 + TAU * (ph - t) + j * 0.5) + a * 0.5 * Math.sin(k * 15 - TAU * (2 * t + ph) + j) + j * 12 * k * s, y - k * 560 * s]); } for (let i = 2; i < p.length; i++) { const k = i / p.length; c.strokeStyle = `rgba(235,215,195,${0.34 * Math.sin(k * Math.PI) ** 0.8})`; c.lineWidth = (3 + 22 * k) * s; c.lineCap = 'butt'; c.beginPath(); c.moveTo(...p[i - 2]); c.lineTo(...p[i]); c.stroke(); } } };
for (const [x, y, s, ph] of [...CO].reverse()) {
  const sw = 0.035 * wave(t, 1, ph), N = 420, T = 8.5, P = (k) => { const a = k * T * TAU + ph * 9 + 0.25 * wave(t, 1, ph + 0.2), r = (24 + 290 * k) * s, yy = (-250 + 320 * k ** 0.9) * s; return [x + Math.cos(a) * r - yy * sw, y + yy + Math.sin(a) * r * 0.3, Math.sin(a)]; };
  for (let i = 0; i < 4; i++) { const a = P(1 - i * 0.03); ln(c, x + 250 * s * sw, y - 560 * s, a[0], a[1], 'rgba(190,120,70,.28)', 1.5); } ln(c, x + 500 * s * sw, -20, x + 250 * s * sw, y - 250 * s, '#8c5a32', 3 * s);
  for (const back of [1, 0]) for (let i = 0; i < N; i++) { const a = P(i / N), b = P((i + 1.25) / N); if ((a[2] < 0 ? 1 : 0) !== back) continue; const l = 0.5 + 0.5 * a[2]; ln(c, a[0], a[1], b[0], b[1], mc('#3e180e', '#c9803f', l * 0.9 * (0.5 + 0.5 * s)), 12 * s); if (!back) ln(c, a[0], a[1] - 3 * s, b[0], b[1] - 3 * s, `rgba(255,205,130,${0.5 * l})`, 2.6 * s); }
  const e = P(1), g0 = 0.7 + 0.3 * wave(t, 4, ph); ci(c, e[0], e[1], 46 * s, rg(c, e[0], e[1], 46 * s, `rgba(255,130,40,${0.75 * g0})`, 'rgba(255,90,20,0)')); ci(c, e[0], e[1], 8 * s, '#ffd28a'); smoke(e[0], e[1], s, ph, 3);
}
};

/** Lingkaran gaharu kon tergantung di siling kuil, asap berpilin. */
export const X0819IncenseCoils: React.FC = () => {
  const t = useT(), ref = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => {
    const c = ref.current!.getContext('2d', {willReadFrequently: true})!;
    c.setTransform(2, 0, 0, 2, 0, 0); c.globalAlpha = 1; c.lineCap = 'round'; c.lineJoin = 'round';
    draw(c, t);
  }, [t]);
  return <canvas ref={ref} width={W * 2} height={H * 2} style={{width: W, height: H, display: 'block'}} />;
};
