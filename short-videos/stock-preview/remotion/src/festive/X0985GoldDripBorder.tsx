// @ts-nocheck
import React, {useLayoutEffect, useRef} from 'react';
import {H, TAU, useT, W, wave} from '../lib';

const cl = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const sm = (a, b, x) => { const k = cl((x - a) / (b - a)); return k * k * (3 - 2 * k); };
const fr = (x) => ((x % 1) + 1) % 1;
const lg = (c, x0, y0, x1, y1, ...s) => { const g = c.createLinearGradient(x0, y0, x1, y1); s.forEach((v, i) => (Array.isArray(v) ? g.addColorStop(v[0], v[1]) : g.addColorStop(i / (s.length - 1), v))); return g; };
const rg = (c, x, y, r, ...s) => { const g = c.createRadialGradient(x, y, 0, x, y, r); s.forEach((v, i) => (Array.isArray(v) ? g.addColorStop(v[0], v[1]) : g.addColorStop(i / (s.length - 1), v))); return g; };
const fs = (c, f, s, w) => { if (f) { c.fillStyle = f; c.fill(); } if (s) { c.strokeStyle = s; c.lineWidth = w ?? 2; c.stroke(); } };
const ci = (c, x, y, r, f, s, w) => { c.beginPath(); c.arc(x, y, Math.max(0, r), 0, TAU); fs(c, f, s, w); };
const re = (c, x, y, w, h, f) => { c.fillStyle = f; c.fillRect(x, y, w, h); };
const ln = (c, x0, y0, x1, y1, s, w) => { c.strokeStyle = s; c.lineWidth = w; c.beginPath(); c.moveTo(x0, y0); c.lineTo(x1, y1); c.stroke(); };
const hs = (x, y) => { const s = Math.sin(x * 127.1 + y * 311.7) * 43758.5453; return s - Math.floor(s); };



const draw = (c, t) => {
re(c, 0, 0, W, H, lg(c, 0, 0, 0, H, '#c4222b', '#b01a25', '#8c111d')); const n = 15, D = Array.from({length: n}, (_, i) => ({x: 60 + i * 130 + 50 * (hs(i, 1) - 0.5), w: 26 + 24 * hs(i, 2), l: 300 + 200 * hs(i, 3) * (1 + 0.5 * Math.cos((i / n) * TAU)) + (70 + 50 * hs(i, 6)) * wave(t, 1, hs(i, 4)) + 16 * wave(t, 2, hs(i, 5))})), sh0 = (e) => { c.beginPath(); c.moveTo(-60, -60); c.lineTo(W + 60, -60); c.lineTo(W + 60, 120); for (let i = n - 1; i >= 0; i--) { const d = D[i], w = d.w + e, nx = i < n - 1 ? D[i + 1].x - D[i + 1].w - e : W + 60, by = 92 + 20 * wave(t, 1, i * 0.37) + e, l = d.l + e, g = (nx - d.x - w) / 2; if (g > 0) c.bezierCurveTo(nx - g * 0.3, by - 10, d.x + w + g * 0.9, by - 14, d.x + w, by + 52); c.lineTo(d.x + w * 0.86, l - w); c.bezierCurveTo(d.x + w * 1.35, l + w * 0.1, d.x + w * 0.8, l + w * 0.95, d.x, l + w * 0.95); c.bezierCurveTo(d.x - w * 0.8, l + w * 0.95, d.x - w * 1.35, l + w * 0.1, d.x - w * 0.86, l - w); c.lineTo(d.x - w, by + 52); } c.lineTo(-60, 110); c.closePath(); }; c.save(); c.translate(14, 26); sh0(2); c.fillStyle = 'rgba(60,0,8,.35)'; c.fill(); c.restore(); c.save(); c.translate(7, 13); sh0(1); c.fillStyle = 'rgba(60,0,8,.4)'; c.fill(); c.restore(); sh0(0); c.fillStyle = lg(c, 0, 0, 0, 560, '#b0711c', '#f6cf6a', '#dc9c30', '#f9d878', '#c07e20'); c.fill(); c.save(); sh0(0); c.clip(); sh0(0); c.strokeStyle = 'rgba(110,60,6,.75)'; c.lineWidth = 16; c.stroke(); sh0(0); c.strokeStyle = 'rgba(190,112,20,.7)'; c.lineWidth = 30; c.stroke(); for (let k = 0; k < 2; k++) { c.beginPath(); for (let x = -20; x <= W + 20; x += 24) { const y = 34 + k * 26 + 10 * Math.sin(x / 190 + TAU * t * (k ? -1 : 1)) + 6 * Math.sin(x / 83 + TAU * t); x < -10 ? c.moveTo(x, y) : c.lineTo(x, y); } c.strokeStyle = k ? 'rgba(255,255,240,.9)' : 'rgba(255,240,190,.55)'; c.lineWidth = k ? 9 : 14; c.stroke(); } for (const d of D) { const top = 150, b = d.l - d.w * 0.5; if (b > top + 10) { ln(c, d.x - d.w * 0.36, top, d.x - d.w * 0.36, b, 'rgba(255,253,235,.92)', d.w * 0.2); } c.beginPath(); c.ellipse(d.x - d.w * 0.42, d.l + d.w * 0.1, d.w * 0.16, d.w * 0.3, 0.3, 0, TAU); c.fillStyle = '#fffef2'; c.fill(); c.beginPath(); c.arc(d.x, d.l, d.w * 0.66, 0.15, 1.5); c.strokeStyle = 'rgba(255,236,170,.85)'; c.lineWidth = d.w * 0.12; c.stroke(); } c.restore();
for (const i of [2, 8, 12]) { const d = D[i], q = fr(t * 2 + hs(i, 9)), y = d.l + d.w + 20 + q * q * 1100, r = d.w * 0.34 * sm(0, 0.12, q); if (y < H + 60) { ci(c, d.x + 8, y + 12, r, 'rgba(60,0,8,.35)'); ci(c, d.x, y, r, rg(c, d.x - r * 0.3, y - r * 0.4, r * 1.5, '#fffbe0', '#f2c65a', '#a86a18')); } }
};

/** Lelehan emas cair di bahagian atas menitis dan ditarik balik. */
export const X0985GoldDripBorder: React.FC = () => {
  const t = useT(), ref = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => {
    const c = ref.current!.getContext('2d', {willReadFrequently: true})!;
    c.setTransform(2, 0, 0, 2, 0, 0); c.globalAlpha = 1; c.lineCap = 'round'; c.lineJoin = 'round';
    draw(c, t);
  }, [t]);
  return <canvas ref={ref} width={W * 2} height={H * 2} style={{width: W, height: H, display: 'block'}} />;
};
