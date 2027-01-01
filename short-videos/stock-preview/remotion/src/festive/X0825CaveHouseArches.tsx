// @ts-nocheck
import React, {useLayoutEffect, useRef} from 'react';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

const cl = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const mx = (a, b, k) => a + (b - a) * k;
const sm = (a, b, x) => { const k = cl((x - a) / (b - a)); return k * k * (3 - 2 * k); };
const hx = (s) => s[0] === 'r' ? s.match(/[\d.]+/g).slice(0, 3).map(Number) : [1, 3, 5].map((i) => parseInt(s.slice(i, i + 2), 16));
const mc = (a, b, k, o = 1) => { const p = hx(a), q = hx(b); return `rgba(${p.map((v, i) => Math.round(mx(v, q[i], cl(k)))).join()},${o})`; };
const sh = (h, k, o = 1) => (k < 0 ? mc(h, '#000000', -k, o) : mc(h, '#ffffff', k, o));
const lg = (c, x0, y0, x1, y1, ...s) => { const g = c.createLinearGradient(x0, y0, x1, y1); s.forEach((v, i) => (Array.isArray(v) ? g.addColorStop(v[0], v[1]) : g.addColorStop(i / (s.length - 1), v))); return g; };
const rg = (c, x, y, r, ...s) => { const g = c.createRadialGradient(x, y, 0, x, y, r); s.forEach((v, i) => (Array.isArray(v) ? g.addColorStop(v[0], v[1]) : g.addColorStop(i / (s.length - 1), v))); return g; };
const fs = (c, f, s, w) => { if (f) { c.fillStyle = f; c.fill(); } if (s) { c.strokeStyle = s; c.lineWidth = w ?? 2; c.stroke(); } };
const ci = (c, x, y, r, f, s, w) => { c.beginPath(); c.arc(x, y, Math.max(0, r), 0, TAU); fs(c, f, s, w); };
const el = (c, x, y, a, b, rot, f, s, w) => { c.beginPath(); c.ellipse(x, y, Math.abs(a), Math.abs(b), rot, 0, TAU); fs(c, f, s, w); };
const pl = (c, p, f, s, w, open) => { c.beginPath(); p.forEach((q, i) => (i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1]))); if (!open) c.closePath(); fs(c, f, s, w); };
const rr = (c, x, y, w, h, r, f, s, lw) => { c.beginPath(); c.roundRect(x, y, w, h, r); fs(c, f, s, lw); };
const re = (c, x, y, w, h, f) => { c.fillStyle = f; c.fillRect(x, y, w, h); };
const ln = (c, x0, y0, x1, y1, s, w) => { c.strokeStyle = s; c.lineWidth = w; c.beginPath(); c.moveTo(x0, y0); c.lineTo(x1, y1); c.stroke(); };
const tr = (c, x, y, rot, sx, sy, fn) => { c.save(); c.translate(x, y); if (rot) c.rotate(rot); c.scale(sx, sy); fn(); c.restore(); };
const memo = {};
/** Lapisan pegun: dilukis sekali, diguna semula setiap frame. */
const st = (c, key, fn) => { if (!memo[key]) { const o = document.createElement('canvas'); o.width = W * 2; o.height = H * 2; const g = o.getContext('2d', {willReadFrequently: true}); g.scale(2, 2); g.lineJoin = 'round'; g.lineCap = 'round'; fn(g); memo[key] = o; } c.drawImage(memo[key], 0, 0, W, H); };

const clay = (c, shape, f, x0, y0, x1, y1) => { c.save(); c.shadowColor = 'rgba(90,40,10,.4)'; c.shadowBlur = 22; c.shadowOffsetX = 9; c.shadowOffsetY = 16; c.beginPath(); shape(); c.fillStyle = f; c.fill(); c.restore(); c.save(); c.beginPath(); shape(); c.fillStyle = lg(c, x0, y0, x1, y1, sh(f, 0.3), [0.35, f], sh(f, -0.22)); c.fill(); c.clip(); const q = mulberry32(Math.round(x0 + y1)); for (let i = 0; i < 130; i++) { const x = mx(x0, x1, q()), y = mx(y0, y1, q()); el(c, x, y, 12 + 26 * q(), 4 + 7 * q(), q() * 0.8 - 0.4, q() > 0.5 ? 'rgba(255,240,205,.1)' : 'rgba(90,40,10,.07)'); } c.restore(); };
const HS = [[330, 830, 1.1], [690, 830, 1.1], [1050, 830, 1.1], [1410, 830, 1.1], [1700, 560, 0.72], [1440, 540, 0.72], [500, 520, 0.72], [240, 530, 0.72]];

const draw = (c, t) => {
st(c, 'bg', (g) => {
  re(g, 0, 0, W, H, lg(g, 0, 0, 0, 620, '#a7d3dd', '#e5efdf')); clay(g, () => { g.moveTo(-40, 620); g.bezierCurveTo(200, 330, 420, 380, 640, 470); g.bezierCurveTo(900, 560, 1040, 470, 1250, 380); g.bezierCurveTo(1480, 300, 1760, 340, 1980, 420); g.lineTo(1980, 1100); g.lineTo(-40, 1100); }, '#e2b063', 0, 330, 1500, 1000);
  for (let j = 0; j < 4; j++) { g.beginPath(); for (let x = -20; x <= W + 20; x += 20) g.lineTo(x, 625 + j * 13 + 12 * Math.sin(x * 0.006 + j * 0.3) - 40 * Math.exp(-(((x - 950) / 260) ** 2))); g.strokeStyle = j % 2 ? 'rgba(255,226,160,.5)' : 'rgba(150,90,35,.32)'; g.lineWidth = 7; g.stroke(); }
  clay(g, () => { g.moveTo(-40, 650); g.bezierCurveTo(300, 600, 700, 640, 960, 600); g.bezierCurveTo(1300, 590, 1700, 640, 1980, 620); g.lineTo(1980, 1000); g.lineTo(-40, 1000); }, '#d79a4b', 0, 600, 1100, 1100); clay(g, () => { g.moveTo(-40, 945); g.bezierCurveTo(500, 925, 1300, 935, 1980, 950); g.lineTo(1980, 1120); g.lineTo(-40, 1120); }, '#eac27e', 0, 930, 900, 1150);
  for (const [x, y, s] of HS) { clay(g, () => { g.moveTo(x - 128 * s, y + 100 * s); g.lineTo(x - 128 * s, y - 40 * s); g.arc(x, y - 40 * s, 128 * s, Math.PI, 0); g.lineTo(x + 128 * s, y + 100 * s); g.closePath(); }, '#f3dfb4', x - 130 * s, y - 170 * s, x + 130 * s, y + 110 * s); }
  for (const [x, y, s] of [[1150, 400, 1], [850, 510, 0.8], [90, 450, 0.9]]) { clay(g, () => g.roundRect(x - 8 * s, y - 40 * s, 17 * s, 80 * s, 8), '#8a5a35', x - 10, y - 50, x + 20, y + 30); for (const [dx, dy, r] of [[-28, -60, 34], [26, -66, 36], [0, -98, 38]]) clay(g, () => g.arc(x + dx * s, y + dy * s, r * s, 0, TAU), '#7faa5c', x - 60 * s, y - 130 * s, x + 60 * s, y - 20 * s); }
});
HS.forEach(([x, y, s], i) => { const g0 = 0.25 + 0.75 * sm(0.2, 0.8, 0.5 + 0.5 * wave(t, 1, i * 0.125)); c.save(); c.beginPath(); c.moveTo(x - 102 * s, y + 100 * s); c.lineTo(x - 102 * s, y - 40 * s); c.arc(x, y - 40 * s, 102 * s, Math.PI, 0); c.lineTo(x + 102 * s, y + 100 * s); c.closePath(); c.fillStyle = mc('#7a4a3c', '#ffc65a', g0); c.fill(); c.clip(); c.lineWidth = 9 * s; c.strokeStyle = '#8e3f2a'; for (const r of [34, 68, 102]) { c.beginPath(); c.arc(x, y - 40 * s, r * s, Math.PI, 0); c.stroke(); } for (let q = 0; q < 7; q++) { const a = Math.PI + (q / 6) * Math.PI; ln(c, x, y - 40 * s, x + Math.cos(a) * 104 * s, y - 40 * s + Math.sin(a) * 104 * s, '#8e3f2a', 8 * s); } ln(c, x - 102 * s, y - 38 * s, x + 102 * s, y - 38 * s, '#8e3f2a', 13 * s); rr(c, x - 36 * s, y - 32 * s, 72 * s, 140 * s, 6, '#b5452e'); rr(c, x - 27 * s, y - 20 * s, 54 * s, 46 * s, 6, mc('#8a3a2a', '#ffe09a', g0)); ci(c, x + 20 * s, y + 46 * s, 5 * s, '#f3cf6a'); for (const e of [-1, 1]) rr(c, x + e * 70 * s - 22 * s, y - 20 * s, 44 * s, 56 * s, 5, mc('#8a3a2a', '#ffe9b0', g0), '#8e3f2a', 6 * s); c.restore(); ci(c, x, y + 20 * s, 210 * s, rg(c, x, y + 20 * s, 210 * s, `rgba(255,190,80,${0.28 * g0})`, 'rgba(255,190,80,0)')); });
for (let i = 0; i < 5; i++) { const x = 150 + i * 360; tr(c, x, 690, 0.13 * wave(t, 2, i * 0.17), 1, 1, () => { ln(c, 0, -14, 0, 20, '#7a4a2a', 5); for (let q = 0; q < 9; q++) for (const s of [-1, 1]) { const y = 22 + q * 16; c.save(); c.translate(s * 11, y); c.rotate(s * 0.5); rr(c, -9, -6, 18, 34, 9, lg(c, -9, 0, 9, 0, '#ffe07a', '#f2b02e', '#c97a14')); c.restore(); } ci(c, 0, 14, 10, '#d8412a'); }); ci(c, x, 674, 8, '#6b3f22'); }
for (let i = 0; i < 3; i++) { const x = 760 + i * 36 + 180 * wave(t, 1, 0.1 * i), d = Math.cos(TAU * (t + 0.1 * i)) > 0 ? 1 : -1, y = 1018 + i * 14 - Math.abs(wave(t, 8, i * 0.3)) * 7; tr(c, x, y, 0, d, 1, () => { el(c, 0, 24, 30, 7, 0, 'rgba(110,60,20,.3)'); ln(c, -5, 10, -5, 24, '#e58a2c', 4); ln(c, 6, 10, 6, 24, '#e58a2c', 4); el(c, 0, 0, 27, 19, -0.15, '#fff6e4'); el(c, -22, -12, 13, 9, -0.9, '#8b4a30'); ci(c, 22, -17, 12, '#fff6e4'); ci(c, 22, -30, 6, '#d8412a'); pl(c, [[32, -19], [44, -15], [32, -12]], '#f2a52e'); ci(c, 26, -19, 2.4, '#2a1a14'); }); }
};

/** Rumah gua tanah liat, pintu lengkung menyala dan jagung berayun. */
export const X0825CaveHouseArches: React.FC = () => {
  const t = useT(), ref = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => {
    const c = ref.current!.getContext('2d', {willReadFrequently: true})!;
    c.setTransform(2, 0, 0, 2, 0, 0); c.globalAlpha = 1; c.lineCap = 'round'; c.lineJoin = 'round';
    draw(c, t);
  }, [t]);
  return <canvas ref={ref} width={W * 2} height={H * 2} style={{width: W, height: H, display: 'block'}} />;
};
