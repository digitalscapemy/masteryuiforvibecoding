// @ts-nocheck
import React, {useLayoutEffect, useRef} from 'react';
import {H, TAU, useT, W} from '../lib';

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
const re = (c, x, y, w, h, f) => { c.fillStyle = f; c.fillRect(x, y, w, h); };
const ln = (c, x0, y0, x1, y1, s, w) => { c.strokeStyle = s; c.lineWidth = w; c.beginPath(); c.moveTo(x0, y0); c.lineTo(x1, y1); c.stroke(); };



const draw = (c, t) => {
re(c, 0, 0, W, H, lg(c, 0, 0, W, H, '#8a0f1b', '#6b0a15', '#3f040b')); const g = 30, PX = 2840, cl1 = (x, y, X, Y, s) => { let d = 0; for (const [a, b, r] of [[-142, 2, 74], [-12, -62, 108], [132, -12, 84]]) d = Math.max(d, 1 - Math.hypot(x - X - a * s, y - Y - b * s) / (r * s)); if (Math.abs(x - X) < 225 * s && Math.abs(y - Y - 48 * s) < 28 * s) d = Math.max(d, 0.45); return d; }, C = [[0.3, 290, 1.75], [0.72, 250, 1.35], [0.52, 720, 1.9], [0.98, 760, 1.6]]; for (let j = -1; j < 43; j++) for (let i = 67; i >= -1; i--) { const x = i * g + (j % 2 ? g / 2 : 0) - 20, y = j * g * 0.87; let h = 0.1 + 0.05 * Math.sin(TAU * (x / W - t) + y / 200); for (const [p, Y, s] of C) { const X = fr(p + t) * PX - 460; for (const o of [0]) { const d = cl1(x, y, X + o, Y, s); if (d > 0) h = Math.max(h, 0.16 + 0.84 * sm(0, 0.5, d)); } } const fx = 15 * h, fy = -21 * h, r = 10.5; ln(c, x + 5, y + 12 + 4 * h, x + 9 + 14 * h, y + 16 + 22 * h, 'rgba(25,0,6,.38)', r * 1.7); ln(c, x, y, x + fx, y + fy, mc('#4a2606', '#a86a18', h), r * 1.75); ln(c, x - 3, y - 2, x + fx - 3, y + fy - 2, mc('#8d5a14', '#f0c460', h), r * 0.5); ci(c, x + fx, y + fy, r, mc('#b0711c', '#ffe594', h), mc('#6b420c', '#c98a24', h), 2); ci(c, x + fx - 3, y + fy - 4, r * 0.42, `rgba(255,255,240,${0.3 + 0.55 * h})`); }
re(c, 0, 0, W, H, rg(c, 800, 400, 1350, 'rgba(255,240,200,.1)', 'rgba(0,0,0,0)', 'rgba(40,0,6,.45)'));
};

/** Dinding pin emas menolak keluar membentuk awan bergerak. */
export const X0978PinArtCloudWall: React.FC = () => {
  const t = useT(), ref = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => {
    const c = ref.current!.getContext('2d', {willReadFrequently: true})!;
    c.setTransform(2, 0, 0, 2, 0, 0); c.globalAlpha = 1; c.lineCap = 'round'; c.lineJoin = 'round';
    draw(c, t);
  }, [t]);
  return <canvas ref={ref} width={W * 2} height={H * 2} style={{width: W, height: H, display: 'block'}} />;
};
