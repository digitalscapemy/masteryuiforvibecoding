// @ts-nocheck
import React, {useLayoutEffect, useRef} from 'react';
import {H, TAU, useT, W, wave} from '../lib';

const cl = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const mx = (a, b, k) => a + (b - a) * k;
const sm = (a, b, x) => { const k = cl((x - a) / (b - a)); return k * k * (3 - 2 * k); };
const fr = (x) => ((x % 1) + 1) % 1;
const lg = (c, x0, y0, x1, y1, ...s) => { const g = c.createLinearGradient(x0, y0, x1, y1); s.forEach((v, i) => (Array.isArray(v) ? g.addColorStop(v[0], v[1]) : g.addColorStop(i / (s.length - 1), v))); return g; };
const rg = (c, x, y, r, ...s) => { const g = c.createRadialGradient(x, y, 0, x, y, r); s.forEach((v, i) => (Array.isArray(v) ? g.addColorStop(v[0], v[1]) : g.addColorStop(i / (s.length - 1), v))); return g; };
const fs = (c, f, s, w) => { if (f) { c.fillStyle = f; c.fill(); } if (s) { c.strokeStyle = s; c.lineWidth = w ?? 2; c.stroke(); } };
const ci = (c, x, y, r, f, s, w) => { c.beginPath(); c.arc(x, y, Math.max(0, r), 0, TAU); fs(c, f, s, w); };
const pl = (c, p, f, s, w, open) => { c.beginPath(); p.forEach((q, i) => (i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1]))); if (!open) c.closePath(); fs(c, f, s, w); };
const rr = (c, x, y, w, h, r, f, s, lw) => { c.beginPath(); c.roundRect(x, y, w, h, r); fs(c, f, s, lw); };
const re = (c, x, y, w, h, f) => { c.fillStyle = f; c.fillRect(x, y, w, h); };
const ln = (c, x0, y0, x1, y1, s, w) => { c.strokeStyle = s; c.lineWidth = w; c.beginPath(); c.moveTo(x0, y0); c.lineTo(x1, y1); c.stroke(); };
const tr = (c, x, y, rot, sx, sy, fn) => { c.save(); c.translate(x, y); if (rot) c.rotate(rot); c.scale(sx, sy); fn(); c.restore(); };
const op = (c, a, fn) => { if (a <= 0.003) return; c.save(); c.globalAlpha *= Math.min(1, a); fn(); c.restore(); };
const memo = {};
/** Lapisan pegun: dilukis sekali, diguna semula setiap frame. */
const st = (c, key, fn) => { if (!memo[key]) { const o = document.createElement('canvas'); o.width = W * 2; o.height = H * 2; const g = o.getContext('2d', {willReadFrequently: true}); g.scale(2, 2); g.lineJoin = 'round'; g.lineCap = 'round'; fn(g); memo[key] = o; } c.drawImage(memo[key], 0, 0, W, H); };
const hs = (x, y) => { const s = Math.sin(x * 127.1 + y * 311.7) * 43758.5453; return s - Math.floor(s); };
const vn = (x, y) => { const i = Math.floor(x), j = Math.floor(y), u = sm(0, 1, x - i), v = sm(0, 1, y - j); return mx(mx(hs(i, j), hs(i + 1, j), u), mx(hs(i, j + 1), hs(i + 1, j + 1), u), v); };
const fb = (x, y) => 0.53 * vn(x, y) + 0.27 * vn(x * 2.1 + 7, y * 2.1) + 0.2 * vn(x * 4.3, y * 4.3 + 9);
/** Bumbung melengkung dengan hujung cucur naik. */
const roof = (c, x, y, w, h, lift, top, f, s, lw) => { const a = w / 2, b = (w * top) / 2; c.beginPath(); c.moveTo(x - a, y - lift); c.quadraticCurveTo(x - a * 0.62, y - h * 0.12, x - b, y - h); c.lineTo(x + b, y - h); c.quadraticCurveTo(x + a * 0.62, y - h * 0.12, x + a, y - lift); c.quadraticCurveTo(x + a * 0.7, y + h * 0.06, x, y + h * 0.06); c.quadraticCurveTo(x - a * 0.7, y + h * 0.06, x - a, y - lift); c.closePath(); fs(c, f, s, lw); };
/** Pantulan air: lapisan st() dibalikkan pada garis y0, dihiris dan digoyang. */
const refl = (c, key, y0, h, t, amp, alpha = 0.6, k = 2, sq = 1) => { const o = memo[key], s = 5; c.save(); for (let y = 0; y < h; y += s) { const src = y0 - y / sq - s / sq; if (src < 0) break; c.globalAlpha = alpha * (1 - (0.55 * y) / h); const q = y / h, dx = amp * (0.25 + q) * (Math.sin(y * 0.16 + TAU * k * t) + 0.5 * Math.sin(y * 0.067 - TAU * t)); c.drawImage(o, 0, src * 2, W * 2, (s / sq) * 2, dx, y0 + y, W, s + 0.5); } c.restore(); };



const draw = (c, t) => {
st(c, 'sky', (g) => { re(g, 0, 0, W, 690, lg(g, 0, 0, 0, 690, '#0a1433', '#1b2f63', '#45568f', '#8a74a0')); for (let i = 0; i < 240; i++) { const y = 600 * hs(i, 2) ** 1.5; ci(g, hs(i, 1) * W, y, 0.6 + 1.5 * hs(i, 3) ** 3, `rgba(235,240,255,${0.8 - y / 900})`); } for (let j = 0; j < 2; j++) { const p = []; for (let x = 0; x <= W; x += 16) p.push([x, 640 - j * -20 - (120 - j * 60) * fb(x * 0.0035 + j * 9, 2)]); pl(g, [...p, [W, 700], [0, 700]], ['#33437a', '#1c2a58'][j]); } });
re(c, 0, 690, W, 390, lg(c, 0, 690, 0, 1080, '#5b5a8e', '#1d2c60', '#070d26'));
const lit = (n, i) => 0.72 + 0.16 * wave(t, 3 + (i % 3), hs(i, n)) + 0.12 * wave(t, 7, hs(n, i));
st(c, 'tea', (g) => {
  const D = '#0b1024', wn = (x, y, w, h, n) => { re(g, x, y, w, h, D); for (let i = 0; i < n; i++) { const a = x + 10 + (i * (w - 10)) / n, b = (w - 10) / n - 10; re(g, a, y + 14, b, h - 28, lg(g, 0, y, 0, y + h, '#ffe39a', '#ffb04a')); for (let q = 1; q < 3; q++) ln(g, a + (b * q) / 3, y + 14, a + (b * q) / 3, y + h - 14, D, 4); ln(g, a, y + h * 0.36, a + b, y + h * 0.36, D, 4); } };
  for (let i = 0; i < 9; i++) re(g, 640 + i * 78, 590, 13, 102, D); re(g, 560, 582, 790, 16, D); for (let i = 0; i < 27; i++) re(g, 566 + i * 30, 548, 5, 36, D); re(g, 560, 544, 790, 6, D);
  wn(660, 440, 600, 142, 7); roof(g, 960, 446, 860, 104, 52, 0.58, D); wn(760, 268, 400, 88, 5); roof(g, 960, 274, 610, 112, 50, 0.42, D); rr(g, 830, 156, 260, 14, 6, D); ci(g, 960, 146, 13, D); pl(g, [[953, 140], [967, 140], [960, 96]], D);
  for (let i = 0; i < 20; i++) re(g, 1350 + i * 30, 606, 6, 86, D); re(g, 1340, 598, 620, 12, D); re(g, 1340, 566, 620, 5, D); for (let i = 0; i < 20; i++) re(g, 1352 + i * 30, 566, 4, 34, D);
});
refl(c, 'tea', 690, 390, t, 12, 0.85, 3, 0.85);
for (let i = 0; i < 7; i++) { const x = 705 + i * 85, a = lit(1, i); op(c, a * 0.5, () => { ci(c, x, 510, 120, rg(c, x, 510, 120, 'rgba(255,190,90,.5)', 'rgba(255,170,70,0)')); tr(c, x, 850, 0, 1, 2.6, () => ci(c, 0, 0, 62, rg(c, 0, 0, 62, 'rgba(255,190,90,.5)', 'rgba(255,170,70,0)'))); }); }
for (let i = 0; i < 130; i++) { const y = 700 + 370 * hs(i, 2), x = 620 + 680 * hs(i, 1) + 14 * wave(t, 2, hs(i, 3)), a = wave(t, 2 + (i % 3), hs(i, 4)); op(c, a * 0.75, () => rr(c, x, y, 20 + 46 * hs(i, 5), 2.6, 1.3, '#ffd98c')); }
op(c, 0.3, () => { for (let j = 0; j < 7; j++) { const q = fr(j / 7 + t), w = 1500; tr(c, -700 + q * 3300, 690 + 14 * hs(j, 3), 0, 1, 0.09, () => ci(c, 0, 0, w * 0.35, rg(c, 0, 0, w * 0.35, 'rgba(190,190,235,.9)', 'rgba(190,190,235,0)'))); } });
};

/** Rumah teh bertiang di tasik malam, tingkap berkelip dan pantulan bergetar. */
export const X0817LakeTeahouseNight: React.FC = () => {
  const t = useT(), ref = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => {
    const c = ref.current!.getContext('2d', {willReadFrequently: true})!;
    c.setTransform(2, 0, 0, 2, 0, 0); c.globalAlpha = 1; c.lineCap = 'round'; c.lineJoin = 'round';
    draw(c, t);
  }, [t]);
  return <canvas ref={ref} width={W * 2} height={H * 2} style={{width: W, height: H, display: 'block'}} />;
};
